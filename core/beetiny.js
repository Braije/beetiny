/**
 * Beetiny Framework v4.0.0
 * Lightweight, modern JavaScript framework with minimal API
 * 
 * Public API:
 * - Beetiny.init(config) - Initialize framework
 * - Beetiny.register(config) - Register component
 * - Beetiny.info() - Get framework information
 */

import { DEFAULT_CONFIG } from './config.js';
import { Cache } from './api/cache.js';
import { Store } from './api/store.js';
import { TemplateLoader } from './api/template.js';
import { ComponentRegistry } from './api/component.js';
import { Reactive } from './api/reactive.js';
import { loadComponents } from './api/load.js';
import { DomChangeObserver } from './api/domchange.js';
import { PluginManager } from './api/plugins.js';
import { RouterViewPlugin } from './plugins/router-view.js';

/**
 * Beetiny Framework Core
 */
class BeetinyCore {
    constructor() {
        this.version = '4.0.0';
        this.initialized = false;
        this.config = { ...DEFAULT_CONFIG };

        // Core modules
        this.cache = null;
        this.store = null;
        this.loader = null;
        this.registry = null;
        this.globalData = null;
        this.pluginManager = null;
    }

    /**
     * Initialize the framework
     * @param {Object} userConfig - User configuration
     * @returns {Promise<void>}
     */
    async init(userConfig = {}) {
        if (this.initialized) {
            console.warn('Beetiny is already initialized');
            return;
        }

        // Merge configuration
        this.config = {
            ...DEFAULT_CONFIG,
            ...userConfig,
            loader: {
                ...DEFAULT_CONFIG.loader,
                ...(userConfig.loader || {})
            },
            cache: {
                ...DEFAULT_CONFIG.cache,
                ...(userConfig.cache || {})
            },
            store: {
                ...DEFAULT_CONFIG.store,
                ...(userConfig.store || {})
            }
        };

        // Initialize cache
        this.cache = new Cache(this.config.cache);

        // Initialize store
        this.store = new Store(this.config.store);

        // Initialize loader
        this.loader = new TemplateLoader({
            root: this.config.root,
            pattern: this.config.loader.pattern,
            rules: this.config.loader.rules,
            resolver: this.config.loader.resolver
        });

        // Initialize component registry
        this.registry = new ComponentRegistry();

        // Create global reactive data
        this.globalData = new Reactive(this.config.data || {});

        // Inject dependencies into registry
        this.registry.setDependencies({
            globalData: this.globalData,
            cache: this.cache,
            store: this.store
        });

        // Initialize Plugin Manager
        this.pluginManager = new PluginManager();
        
        // Register built-in plugins
        this.pluginManager.register('routes', new RouterViewPlugin());
        
        // Initialize plugins with user config and context
        await this.pluginManager.init(userConfig, {
            registry: this.registry,
            globalData: this.globalData,
            cache: this.cache,
            store: this.store,
            loader: this.loader
        });

        this.initialized = true;

        // Auto-scan and load components
        if (this.config.autoScan !== false) {
            await this.autoLoad();
        }
    }

    /**
     * Auto-load components from DOM
     * @returns {Promise<void>}
     */
    async autoLoad() {
        if (!this.initialized) {
            console.warn('Beetiny must be initialized before loading components');
            return;
        }

        try {
            await loadComponents(this.loader, this.registry);
        } catch (error) {
            console.error('Failed to auto-load components:', error);
        }
    }

    /**
     * Manually scan and load components from DOM
     * @param {HTMLElement} root - Root element to scan (default: document.body)
     * @returns {Promise<void>}
     */
    async scan(root = document.body) {
        if (!this.initialized) {
            console.warn('Beetiny must be initialized before scanning components');
            return;
        }

        try {
            await loadComponents(this.loader, this.registry, root);
        } catch (error) {
            console.error('Failed to scan components:', error);
        }
    }

    /**
     * Register a component
     * @param {Object} config - Component configuration
     */
    register(config) {
        if (!this.initialized) {
            console.warn('Beetiny must be initialized before registering components');
            return;
        }

        this.registry.register(config);
    }

    /**
     * Get framework information
     * @returns {Object} Framework info
     */
    info() {
        return {
            version: this.version,
            initialized: this.initialized,
            components: this.registry ? this.registry.getNames().length : 0,
            hasStore: this.store !== null,
            hasLoader: this.loader !== null,
            config: this.initialized ? {
                name: this.config.name,
                root: this.config.root,
                autoScan: this.config.autoScan
            } : null
        };
    }
}

/**
 * Create and expose global Beetiny instance
 */

const beetiny = new BeetinyCore();

/**
 * Public API
 */
window.Beetiny = {

    /**
     * Initialize framework
     * @param {Object} config - Configuration object
     * @returns {Promise<void>}
     */

    init: (config) => beetiny.init(config),

    /**
     * Register a component
     * @param {Object} config - Component configuration
     */

    register: (config) => beetiny.register(config),

    /**
     * Manually scan DOM for new components
     * @param {HTMLElement} root - Root element to scan (default: document.body)
     * @returns {Promise<void>}
     */

    scan: (root) => beetiny.scan(root),

    /**
     * Get framework information
     * @returns {Object} Framework info
     */

    info: () => beetiny.info(),

    /**
     * Access to store (after init)
     */

    get store() {
        return beetiny.store;
    },

    /**
     * Access to cache (after init)
     */

    get cache() {
        return beetiny.cache;
    }

};

/**
 * CHECK ANY UNMANAGE INJECTION
 */

const watcher = new DomChangeObserver({
    callback: (mutations) => {
        Beetiny.scan();
    }
});
  
watcher.start();
