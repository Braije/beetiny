/**
 * Default configuration for Beetiny framework
 * Centralized configuration values for all modules
 */

/**
 * Loader default configuration
 */
export const LOADER_DEFAULTS = {
    root: './',
    pattern: 'components/{full}.tpl',
    rules: null,
    resolver: null
};

/**
 * Cache default configuration
 */
export const CACHE_DEFAULTS = {
    backend: 'memory',
    prefix: 'beetiny_cache_',
    ttl: null
};

/**
 * Store default configuration
 */
export const STORE_DEFAULTS = {
    prefix: 'beetiny_store_',
    ttl: null,
    exclude: [],
    syncTabs: true
};

/**
 * Plugin default configuration
 */
export const PLUGIN_DEFAULTS = {
    // Router plugin (routes)
    // - Array format: [{ match: '/path', component: 'name' }]
    // - Object format: { routes: [...], options: {...} }
    // - Disable: false
    routes: undefined  // No routes by default, must be configured by user
};

/**
 * Main framework default configuration
 */
export const DEFAULT_CONFIG = {
    name: 'Beetiny App',
    version: '4.0.0',
    root: './',
    data: {},
    autoScan: true,
    loader: LOADER_DEFAULTS,
    cache: CACHE_DEFAULTS,
    store: STORE_DEFAULTS,
    
    // Built-in plugins
    routes: PLUGIN_DEFAULTS.routes
};
