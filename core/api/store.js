/**
 * Store - Global state manager with localStorage persistence
 * Provides state persistence, cross-tab synchronization, and TTL support
 */
export class Store {
    constructor(config = {}) {
        this.config = {
            prefix: 'beetiny_store_',
            ttl: null,
            exclude: [],
            syncTabs: true,
            ...config
        };
        
        this.listeners = new Map();
        
        // Listen for storage events (cross-tab sync)
        if (this.config.syncTabs && typeof window !== 'undefined') {
            window.addEventListener('storage', (e) => this.handleStorageEvent(e));
        }
    }

    /**
     * Get storage key with prefix
     * @param {string} key - Store key
     * @returns {string} Prefixed key
     */
    getKey(key) {
        return `${this.config.prefix}${key}`;
    }

    /**
     * Check if key should be excluded from persistence
     * @param {string} key - Store key
     * @returns {boolean} True if excluded
     */
    isExcluded(key) {
        return this.config.exclude.some(pattern => {
            if (typeof pattern === 'string') {
                return key === pattern;
            }
            if (pattern instanceof RegExp) {
                return pattern.test(key);
            }
            return false;
        });
    }

    /**
     * Check if store entry is expired
     * @param {Object} item - Store item
     * @returns {boolean} True if expired
     */
    isExpired(item) {
        if (!item.ttl) return false;
        return Date.now() - item.timestamp > item.ttl;
    }

    /**
     * Set store value
     * @param {string} key - Store key
     * @param {*} value - Value to store (string, boolean, or object)
     */
    set(key, value) {
        if (this.isExcluded(key)) {
            console.warn(`Store key "${key}" is excluded from persistence`);
            return;
        }

        const fullKey = this.getKey(key);
        const item = {
            value,
            timestamp: Date.now(),
            ttl: this.config.ttl
        };

        if (typeof localStorage !== 'undefined') {
            try {
                localStorage.setItem(fullKey, JSON.stringify(item));
                this.notifyListeners(key, value);
            } catch (e) {
                console.warn('Store localStorage write failed:', e);
            }
        }
    }

    /**
     * Get store value
     * @param {string} key - Store key
     * @returns {*} Stored value or null
     */
    get(key) {
        const fullKey = this.getKey(key);

        if (typeof localStorage !== 'undefined') {
            try {
                const itemStr = localStorage.getItem(fullKey);
                if (itemStr) {
                    const item = JSON.parse(itemStr);
                    
                    // Check expiration
                    if (this.isExpired(item)) {
                        this.del(key);
                        return null;
                    }
                    
                    return item.value;
                }
            } catch (e) {
                console.warn('Store localStorage read failed:', e);
            }
        }

        return null;
    }

    /**
     * Check if key exists in store
     * @param {string} key - Store key
     * @returns {boolean} True if exists
     */
    has(key) {
        return this.get(key) !== null;
    }

    /**
     * Delete store entry
     * @param {string} key - Store key
     */
    del(key) {
        const fullKey = this.getKey(key);

        if (typeof localStorage !== 'undefined') {
            try {
                localStorage.removeItem(fullKey);
                this.notifyListeners(key, null);
            } catch (e) {
                console.warn('Store localStorage delete failed:', e);
            }
        }
    }

    /**
     * Clear all store
     */
    clear() {
        if (typeof localStorage !== 'undefined') {
            try {
                const keys = Object.keys(localStorage);
                keys.forEach(key => {
                    if (key.startsWith(this.config.prefix)) {
                        localStorage.removeItem(key);
                    }
                });
            } catch (e) {
                console.warn('Store localStorage clear failed:', e);
            }
        }
    }

    /**
     * Listen for changes to a key
     * @param {string} key - Store key
     * @param {Function} callback - Callback function
     * @returns {Function} Unsubscribe function
     */
    watch(key, callback) {
        if (!this.listeners.has(key)) {
            this.listeners.set(key, []);
        }
        this.listeners.get(key).push(callback);
        
        return () => {
            const callbacks = this.listeners.get(key);
            if (callbacks) {
                const index = callbacks.indexOf(callback);
                if (index !== -1) {
                    callbacks.splice(index, 1);
                }
            }
        };
    }

    /**
     * Notify listeners of changes
     * @param {string} key - Store key
     * @param {*} value - New value
     */
    notifyListeners(key, value) {
        const callbacks = this.listeners.get(key);
        if (callbacks) {
            callbacks.forEach(callback => callback(value));
        }
    }

    /**
     * Handle storage events (cross-tab sync)
     * @param {StorageEvent} e - Storage event
     */
    handleStorageEvent(e) {
        if (e.key && e.key.startsWith(this.config.prefix)) {
            const key = e.key.slice(this.config.prefix.length);
            const newValue = e.newValue ? JSON.parse(e.newValue).value : null;
            this.notifyListeners(key, newValue);
        }
    }

    /**
     * Get all keys in store
     * @returns {string[]} Array of keys
     */
    keys() {
        const keys = [];
        
        if (typeof localStorage !== 'undefined') {
            try {
                Object.keys(localStorage).forEach(key => {
                    if (key.startsWith(this.config.prefix)) {
                        keys.push(key.slice(this.config.prefix.length));
                    }
                });
            } catch (e) {
                console.warn('Store localStorage keys failed:', e);
            }
        }
        
        return keys;
    }

    /**
     * Get store statistics
     * @returns {Object} Store statistics
     */
    getStats() {
        return {
            keys: this.keys().length,
            prefix: this.config.prefix,
            syncTabs: this.config.syncTabs
        };
    }
}
