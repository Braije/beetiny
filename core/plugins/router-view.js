/**
 * Router Plugin - Built-in routing system
 * Provides router-view component for hash-based navigation
 * 
 * Features:
 * - Hash-based routing (#/path)
 * - Dynamic route parameters (:param, :param?, *wildcard)
 * - Automatic component loading via DomChangeObserver
 * - 404 fallback for unmatched routes
 * 
 * Configuration:
 * - Array format: routes: [{ match: '/path', component: 'name' }]
 * - Object format: routes: { routes: [...], options: {...} }
 * - Disable: routes: false
 */

export class RouterViewPlugin {
    constructor() {
        this.config = null;
        this.context = null;
    }

    /**
     * Initialize router plugin
     * @param {Object|Array} config - Router configuration
     * @param {Object} context - Beetiny context (registry, globalData, cache, store, loader)
     */
    async init(config, context) {
        this.context = context;
        
        // Handle both array and object formats
        this.config = Array.isArray(config) ? { routes: config } : config;

        // Store routes in global data for component access
        if (this.config.routes) {
            context.globalData.routes = this.config.routes;
        }

        // Register router-view component
        await this.registerComponent();
    }

    /**
     * Register router-view as a built-in component
     */
    async registerComponent() {
        const { registry } = this.context;

        // Get template HTML
        const template = this.getTemplate();
        
        // Store template in registry (required for rendering)
        registry.setTemplate('router-view', template.html);

        // Register component with full routing logic
        registry.register({
            name: 'router-view',

            data() {
                return {
                    current: null,
                    params: {},
                    container: null
                };
            },

            mounted() {
                // Get container reference
                this.data.container = this.querySelector('.router-view-container');

                // Bind hashchange event
                window.addEventListener('hashchange', this.listen);
                
                // Initial route load
                this.listen();
            },

            unmounted() {
                // Cleanup: remove event listener
                window.removeEventListener('hashchange', this.listen);
            },

            methods: {
                /**
                 * Compile route pattern to regex with parameter extraction
                 * 
                 * Supports:
                 * - :param -> required parameter (e.g., /user/:id)
                 * - :param? -> optional parameter (e.g., /user/:id/:tab?)
                 * - *param -> wildcard, captures everything (e.g., /docs/*path)
                 * 
                 * @param {string} pattern - Route pattern
                 * @returns {Object} { regex: RegExp, paramNames: string[] }
                 */
                compileRoute(pattern) {
                    const paramNames = [];
                    let regexString = pattern.replace(/\//g, '\\/');

                    // Wildcard: *param (captures everything including slashes)
                    regexString = regexString.replace(/\*([\w]+)/g, (_, name) => {
                        paramNames.push(name);
                        return '(.*)';
                    });

                    // Optional parameter: :param?
                    regexString = regexString.replace(/:([\w]+)\?/g, (_, name) => {
                        paramNames.push(name);
                        return '(?:\\/([^\\/]+))?';
                    });

                    // Required parameter: :param
                    regexString = regexString.replace(/:([\w]+)/g, (_, name) => {
                        paramNames.push(name);
                        return '([^\\/]+)';
                    });

                    const regex = new RegExp(`^${regexString}$`);
                    return { regex, paramNames };
                },

                /**
                 * Match current hash against defined routes
                 * 
                 * @param {string} hash - Current location hash (without #)
                 * @param {Array} routes - Routes configuration array
                 * @returns {Object} Matched route with extracted params
                 */
                matchRoute(hash, routes) {
                    const path = hash.startsWith('/') ? hash : `/${hash}`;

                    for (const route of routes) {
                        const { regex, paramNames } = this.compileRoute(route.match);
                        const match = path.match(regex);
                        
                        if (match) {
                            // Extract parameters from regex match
                            const params = {};
                            paramNames.forEach((name, i) => {
                                params[name] = match[i + 1] || null;
                            });
                            return { ...route, params };
                        }
                    }

                    // No match found -> 404
                    return { component: '404' };
                },

                /**
                 * Listen to hash changes and update view
                 * Called on hashchange event and on initial mount
                 */
                listen() {
                    const hash = window.location.hash.replace(/^#/, '') || '';
                    const routes = JSON.parse(JSON.stringify(this.$data.routes || []));
                    const route = this.matchRoute(hash, routes);
                    
                    // Update current route data
                    this.data.current = route.component;
                    this.data.params = route.params || {};

                    // Render matched component
                    this.embedded(route.component);
                },

                /**
                 * Embed component in router-view container
                 * 
                 * Note: DomChangeObserver automatically detects the DOM change
                 * and triggers Beetiny.scan() - no manual scan needed here!
                 * 
                 * @param {string} name - Component name (without 'view-' prefix)
                 */
                embedded(name) {
                    if (!this.data.container) return;

                    // Update innerHTML with new component tag
                    // DomChangeObserver will detect this change and load the component
                    const tagName = `view-${name}`;
                    this.data.container.innerHTML = `<${tagName}></${tagName}>`;
                }
            }
        });
    }

    /**
     * Get router-view template HTML
     * 
     * Note: CSS styling can be added via global styles or component-specific styles.
     * No inline style injection needed as it's handled by the framework.
     * 
     * @returns {Object} { html: string }
     */
    getTemplate() {
        return {
            html: `<div class="router-view-container">
                <view-home></view-home>
            </div>`
        };
    }
}
