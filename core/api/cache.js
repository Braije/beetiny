/**
 * Cache - Multi-backend caching system
 * Provides in-memory caching with optional persistence
 */
export class Cache {
    constructor(config = {}) {
        this.config = {
            backend: 'memory',
            prefix: 'beetiny_cache_',
            ttl: null,
            ...config
        };
        
        this.memory = new Map();
        this.timestamps = new Map();
    }

    /**
     * Get cache key with prefix
     * @param {string} key - Cache key
     * @returns {string} Prefixed key
     */
    getKey(key) {
        return `${this.config.prefix}${key}`;
    }

    /**
     * Check if cache entry is expired
     * @param {string} key - Cache key
     * @returns {boolean} True if expired
     */
    isExpired(key) {
        if (!this.config.ttl) return false;
        
        const timestamp = this.timestamps.get(key);
        if (!timestamp) return true;
        
        return Date.now() - timestamp > this.config.ttl;
    }

    /**
     * Set cache value
     * @param {string} key - Cache key
     * @param {*} value - Value to cache
     */
    set(key, value) {
        const fullKey = this.getKey(key);
        
        // Memory backend
        this.memory.set(fullKey, value);
        this.timestamps.set(fullKey, Date.now());
        
        // LocalStorage backend
        if (this.config.backend === 'localStorage' && typeof localStorage !== 'undefined') {
            try {
                localStorage.setItem(fullKey, JSON.stringify({
                    value,
                    timestamp: Date.now()
                }));
            } catch (e) {
                console.warn('Cache localStorage write failed:', e);
            }
        }
    }

    /**
     * Get cache value
     * @param {string} key - Cache key
     * @returns {*} Cached value or null
     */
    get(key) {
        const fullKey = this.getKey(key);
        
        // Check expiration
        if (this.isExpired(fullKey)) {
            this.del(key);
            return null;
        }
        
        // Memory backend
        if (this.memory.has(fullKey)) {
            return this.memory.get(fullKey);
        }
        
        // LocalStorage backend
        if (this.config.backend === 'localStorage' && typeof localStorage !== 'undefined') {
            try {
                const item = localStorage.getItem(fullKey);
                if (item) {
                    const { value, timestamp } = JSON.parse(item);
                    
                    // Check TTL
                    if (this.config.ttl && Date.now() - timestamp > this.config.ttl) {
                        this.del(key);
                        return null;
                    }
                    
                    // Update memory cache
                    this.memory.set(fullKey, value);
                    this.timestamps.set(fullKey, timestamp);
                    return value;
                }
            } catch (e) {
                console.warn('Cache localStorage read failed:', e);
            }
        }
        
        return null;
    }

    /**
     * Check if key exists in cache
     * @param {string} key - Cache key
     * @returns {boolean} True if exists
     */
    has(key) {
        return this.get(key) !== null;
    }

    /**
     * Delete cache entry
     * @param {string} key - Cache key
     */
    del(key) {
        const fullKey = this.getKey(key);
        
        this.memory.delete(fullKey);
        this.timestamps.delete(fullKey);
        
        if (this.config.backend === 'localStorage' && typeof localStorage !== 'undefined') {
            try {
                localStorage.removeItem(fullKey);
            } catch (e) {
                console.warn('Cache localStorage delete failed:', e);
            }
        }
    }

    /**
     * Clear all cache
     */
    clear() {
        this.memory.clear();
        this.timestamps.clear();
        
        if (this.config.backend === 'localStorage' && typeof localStorage !== 'undefined') {
            try {
                const keys = Object.keys(localStorage);
                keys.forEach(key => {
                    if (key.startsWith(this.config.prefix)) {
                        localStorage.removeItem(key);
                    }
                });
            } catch (e) {
                console.warn('Cache localStorage clear failed:', e);
            }
        }
    }

    /**
     * Get cache statistics
     * @returns {Object} Cache statistics
     */
    getStats() {
        return {
            size: this.memory.size,
            backend: this.config.backend,
            ttl: this.config.ttl
        };
    }
}
