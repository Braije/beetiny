import { Reactive, TemplateBinder, EventBinder, ConditionalRenderer, FormBinder } from './reactive.js';

/**
 * BeetinyComponent - Base class for all components
 * Extends HTMLElement with reactive data binding and lifecycle hooks
 */
export class BeetinyComponent extends HTMLElement {
    constructor() {
        super();
        
        // Injected properties (set by ComponentRegistry)
        this.data = null;
        this.$data = null;
        this.$cache = null;
        this.$store = null;
        this.methods = null;
        
        // Lifecycle hooks
        this._created = null;
        this._mounted = null;
        this._unmounted = null;
        
        // Binders
        this._templateBinder = null;
        this._eventBinder = null;
        this._conditionalRenderer = null;
        this._formBinder = null;
    }

    /**
     * Web Component lifecycle: connected to DOM
     */
    connectedCallback() {
        // Call mounted hook
        if (this._mounted) {
            this._mounted.call(this);
        }
    }

    /**
     * Web Component lifecycle: disconnected from DOM
     */
    disconnectedCallback() {
        // Cleanup binders
        if (this._eventBinder) {
            this._eventBinder.destroy();
        }
        if (this._formBinder) {
            this._formBinder.destroy();
        }

        // Call unmounted hook
        if (this._unmounted) {
            this._unmounted.call(this);
        }
    }

    /**
     * Setup component with template and data
     * @param {string} html - Template HTML
     * @param {Object} componentData - Initial component data
     */
    _setup(html, componentData) {
        // Create reactive data with onChange callback
        this.data = new Reactive(componentData, (path, newValue, oldValue) => {
            this._updateBindings(path);
        });

        // Render template
        this.innerHTML = html;

        // Setup bindings
        this._templateBinder = new TemplateBinder(this, this.data);
        this._eventBinder = new EventBinder(this, this);
        this._conditionalRenderer = new ConditionalRenderer(this, this.data);
        this._formBinder = new FormBinder(this, this.data);

        // Call created hook
        if (this._created) {
            this._created.call(this);
        }
    }

    /**
     * Update bindings based on changed path
     * @param {string} changedPath - Path of the property that changed
     */
    _updateBindings(changedPath = null) {
        if (this._templateBinder) {
            this._templateBinder.update(changedPath);
        }
        if (this._conditionalRenderer) {
            this._conditionalRenderer.update(changedPath);
        }
        if (this._formBinder) {
            this._formBinder.update(changedPath);
        }
    }
}

/**
 * ComponentRegistry - Manage component registration
 * Handles component class creation and custom element definition
 */
export class ComponentRegistry {
    constructor() {
        this.components = new Map();
        this.templates = new Map();
        
        // Dependencies to inject
        this.globalData = null;
        this.cache = null;
        this.store = null;
    }

    /**
     * Set global dependencies
     * @param {Object} deps - Dependencies object
     */
    setDependencies(deps) {
        this.globalData = deps.globalData;
        this.cache = deps.cache;
        this.store = deps.store;
    }

    /**
     * Register a component
     * @param {Object} config - Component configuration
     */
    register(config) {
        const { name, props = [], data, methods = {}, created, mounted, unmounted } = config;

        // Check if already registered
        if (this.components.has(name)) {
            console.warn(`Component "${name}" is already registered`);
            return;
        }

        // Get template HTML
        const html = this.templates.get(name) || '';

        // Create component class
        const ComponentClass = class extends BeetinyComponent {
            constructor() {
                super();

                // Set props
                this._props = props;
                
                // Set methods
                this.methods = methods;
                
                // Bind methods to component context
                Object.keys(methods).forEach(methodName => {
                    this[methodName] = methods[methodName].bind(this);
                });

                // Set lifecycle hooks
                this._created = created;
                this._mounted = mounted;
                this._unmounted = unmounted;

                // Inject global dependencies
                this.$data = this.constructor.registry.globalData;
                this.$cache = this.constructor.registry.cache;
                this.$store = this.constructor.registry.store;

                // Initialize component data
                const initialData = data ? data.call(this) : {};
                
                // Setup component
                this._setup(html, initialData);
            }

            /**
             * Observed attributes for props
             */
            static get observedAttributes() {
                return props;
            }

            /**
             * Attribute changed callback
             */
            attributeChangedCallback(name, oldValue, newValue) {
                if (oldValue !== newValue) {
                    this[name] = newValue;
                }
            }
        };

        // Store registry reference in class
        ComponentClass.registry = this;

        // Define custom element
        try {
            customElements.define(name, ComponentClass);
            this.components.set(name, ComponentClass);
        } catch (e) {
            console.error(`Failed to register component "${name}":`, e);
        }
    }

    /**
     * Store component template
     * @param {string} name - Component name
     * @param {string} html - Template HTML
     */
    setTemplate(name, html) {
        this.templates.set(name, html);
    }

    /**
     * Check if component is registered
     * @param {string} name - Component name
     * @returns {boolean} True if registered
     */
    has(name) {
        return this.components.has(name);
    }

    /**
     * Get component class
     * @param {string} name - Component name
     * @returns {Function} Component class
     */
    get(name) {
        return this.components.get(name);
    }

    /**
     * Get all registered component names
     * @returns {string[]} Array of component names
     */
    getNames() {
        return Array.from(this.components.keys());
    }

    /**
     * Get registry statistics
     * @returns {Object} Registry statistics
     */
    getStats() {
        return {
            components: this.components.size,
            templates: this.templates.size
        };
    }
}
