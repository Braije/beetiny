/**
 * Plugin Manager
 * Central plugin management system for Beetiny
 * 
 * Manages registration and initialization of framework plugins.
 * Plugins can be built-in (shipped with Beetiny) or custom (user-provided).
 */

export class PluginManager {
    constructor() {
        this.plugins = new Map();
        this.initialized = false;
    }

    /**
     * Register a plugin
     * @param {string} name - Plugin identifier (used in config)
     * @param {Object} plugin - Plugin instance with init() method
     */
    register(name, plugin) {
        if (this.plugins.has(name)) {
            console.warn(`Plugin "${name}" is already registered`);
            return;
        }
        this.plugins.set(name, plugin);
    }

    /**
     * Initialize all enabled plugins
     * @param {Object} config - Full Beetiny config with plugin settings
     * @param {Object} context - Beetiny context (registry, globalData, cache, store, loader)
     * @returns {Promise<void>}
     */
    async init(config, context) {
        if (this.initialized) {
            console.warn('PluginManager already initialized');
            return;
        }

        for (const [name, plugin] of this.plugins) {
            // Get plugin-specific config from main config
            const pluginConfig = config[name];
            
            // Skip if explicitly disabled
            if (pluginConfig === false) {
                console.log(`Plugin "${name}" is disabled`);
                continue;
            }
            
            try {
                // Initialize plugin with its config and context
                if (typeof plugin.init === 'function') {
                    await plugin.init(pluginConfig || {}, context);
                }
            } catch (error) {
                console.error(`Failed to initialize plugin "${name}":`, error);
            }
        }
        
        this.initialized = true;
    }

    /**
     * Get plugin instance by name
     * @param {string} name - Plugin name
     * @returns {Object|undefined} Plugin instance
     */
    get(name) {
        return this.plugins.get(name);
    }

    /**
     * Check if plugin is registered
     * @param {string} name - Plugin name
     * @returns {boolean}
     */
    has(name) {
        return this.plugins.has(name);
    }

    /**
     * Get all registered plugin names
     * @returns {string[]}
     */
    getNames() {
        return Array.from(this.plugins.keys());
    }
}
