/**
 * Reactive - Deep reactive Proxy for objects and arrays
 * Provides recursive reactivity with nested object support and watcher notifications
 */
export class Reactive {
    constructor(target, onChange) {
        this.watchers = [];
        this.onChange = onChange;
        return this.createProxy(target);
    }

    /**
     * Create a recursive proxy for the target
     * @param {Object|Array} target - Target object or array
     * @param {string} path - Current path in the object tree
     * @returns {Proxy} Reactive proxy
     */
    createProxy(target, path = '') {
        return new Proxy(target, {
            get: (obj, prop) => {
                const value = obj[prop];
                const currentPath = path ? `${path}.${prop}` : prop;

                // Return proxy for nested objects/arrays
                if (value !== null && typeof value === 'object') {
                    return this.createProxy(value, currentPath);
                }

                return value;
            },

            set: (obj, prop, value) => {
                const oldValue = obj[prop];
                const currentPath = path ? `${path}.${prop}` : prop;

                // Only update if value changed
                if (oldValue !== value) {
                    obj[prop] = value;
                    this.notifyWatchers(currentPath, value, oldValue);
                    
                    if (this.onChange) {
                        this.onChange(currentPath, value, oldValue);
                    }
                }

                return true;
            }
        });
    }

    /**
     * Add a watcher for property changes
     * @param {Function} callback - Callback function
     */
    watch(callback) {
        this.watchers.push(callback);
    }

    /**
     * Notify all watchers of changes
     * @param {string} path - Property path
     * @param {*} newValue - New value
     * @param {*} oldValue - Old value
     */
    notifyWatchers(path, newValue, oldValue) {
        this.watchers.forEach(watcher => {
            watcher(path, newValue, oldValue);
        });
    }

    /**
     * Get value by path
     * @param {Object} obj - Target object
     * @param {string} path - Property path (e.g., 'user.profile.name')
     * @returns {*} Value at path
     */
    static getByPath(obj, path) {
        return path.split('.').reduce((current, prop) => {
            return current?.[prop];
        }, obj);
    }

    /**
     * Set value by path
     * @param {Object} obj - Target object
     * @param {string} path - Property path
     * @param {*} value - Value to set
     */
    static setByPath(obj, path, value) {
        const parts = path.split('.');
        const last = parts.pop();
        const target = parts.reduce((current, prop) => {
            return current?.[prop];
        }, obj);
        
        if (target && last) {
            target[last] = value;
        }
    }
}

/**
 * TemplateBinder - Bind {{variable}} in templates
 * Handles text interpolation in HTML templates with expression evaluation
 */
export class TemplateBinder {
    constructor(element, data) {
        this.element = element;
        this.data = data;
        this.bindings = [];
        this.scan();
    }

    /**
     * Check if a node is inside a no-bind element (pre, code, script, style)
     * @param {Node} node - Text node to check
     * @returns {boolean} True if node should not be bound
     */
    isInNoBindElement(node) {
        const noBindTags = ['PRE', 'CODE', 'SCRIPT', 'STYLE'];
        let parent = node.parentElement;
        
        while (parent && parent !== this.element) {
            if (noBindTags.includes(parent.tagName)) {
                return true;
            }
            parent = parent.parentElement;
        }
        
        return false;
    }

    /**
     * Scan element for template bindings
     */
    scan() {
        const walker = document.createTreeWalker(
            this.element,
            NodeFilter.SHOW_TEXT,
            null,
            false
        );

        let node;
        while (node = walker.nextNode()) {
            // Skip nodes inside <pre>, <code>, <script>, <style>
            if (this.isInNoBindElement(node)) {
                continue;
            }

            const text = node.textContent;
            const matches = text.match(/\{\{([^}]+)\}\}/g);

            if (matches) {
                const expressions = matches.map(m => m.slice(2, -2).trim());
                
                // Extract all simple property paths from expressions
                const dependencies = new Set();
                expressions.forEach(expr => {
                    // Find all property accesses (e.g., "showInfo", "user.name")
                    const props = expr.match(/[a-zA-Z_$][a-zA-Z0-9_$]*(?:\.[a-zA-Z_$][a-zA-Z0-9_$]*)*/g);
                    if (props) {
                        props.forEach(p => dependencies.add(p));
                    }
                });

                this.bindings.push({
                    node,
                    template: text,
                    expressions,
                    dependencies: Array.from(dependencies)
                });
            }
        }

        this.update();
    }

    /**
     * Evaluate expression with data context
     * @param {string} expression - JavaScript expression
     * @returns {*} Result of evaluation
     */
    evaluate(expression) {
        try {
            // Create function with data properties as parameters
            const keys = Object.keys(this.data);
            const values = keys.map(key => this.data[key]);
            const fn = new Function(...keys, `return ${expression}`);
            return fn(...values);
        } catch (e) {
            console.warn(`Failed to evaluate expression: ${expression}`, e);
            return '';
        }
    }

    /**
     * Update all bindings
     * @param {string} changedPath - Optional path that changed (for optimization)
     */
    update(changedPath = null) {
        this.bindings.forEach(binding => {
            // Skip if this binding doesn't depend on the changed path
            if (changedPath && !this.dependsOn(binding, changedPath)) {
                return;
            }

            let text = binding.template;
            binding.expressions.forEach(expr => {
                const value = this.evaluate(expr);
                text = text.replace(`{{${expr}}}`, value ?? '');
            });
            binding.node.textContent = text;
        });
    }

    /**
     * Check if binding depends on a given path
     * @param {Object} binding - Binding object
     * @param {string} path - Changed property path
     * @returns {boolean} True if binding depends on path
     */
    dependsOn(binding, path) {
        return binding.dependencies.some(dep => {
            return path === dep || path.startsWith(dep + '.') || dep.startsWith(path + '.');
        });
    }
}

/**
 * EventBinder - Bind @event="method" attributes
 * Handles event binding in templates
 */
export class EventBinder {
    constructor(element, component) {
        this.element = element;
        this.component = component;
        this.bindings = [];
        this.scan();
    }

    /**
     * Scan element for event bindings
     */
    scan() {
        const elements = this.element.querySelectorAll('*');
        
        elements.forEach(el => {
            Array.from(el.attributes).forEach(attr => {
                if (attr.name.startsWith('@')) {
                    const eventName = attr.name.slice(1);
                    const methodName = attr.value;
                    
                    const handler = (e) => {
                        if (this.component.methods && this.component.methods[methodName]) {
                            this.component.methods[methodName].call(this.component, e);
                        }
                    };

                    el.addEventListener(eventName, handler);
                    this.bindings.push({ el, eventName, handler });
                    el.removeAttribute(attr.name);
                }
            });
        });
    }

    /**
     * Remove all event listeners
     */
    destroy() {
        this.bindings.forEach(({ el, eventName, handler }) => {
            el.removeEventListener(eventName, handler);
        });
        this.bindings = [];
    }
}

/**
 * ConditionalRenderer - Handle show-if attribute
 * Handles conditional rendering of elements
 */
export class ConditionalRenderer {
    constructor(element, data) {
        this.element = element;
        this.data = data;
        this.conditionals = [];
        this.scan();
    }

    /**
     * Scan element for conditional attributes
     */
    scan() {
        const elements = this.element.querySelectorAll('[show-if]');
        
        elements.forEach(el => {
            const condition = el.getAttribute('show-if');
            this.conditionals.push({
                el,
                condition,
                display: el.style.display || ''
            });
            el.removeAttribute('show-if');
        });

        this.update();
    }

    /**
     * Update visibility of conditional elements
     * @param {string} changedPath - Optional path that changed (for optimization)
     */
    update(changedPath = null) {
        this.conditionals.forEach(({ el, condition, display }) => {
            // Skip if this conditional doesn't depend on the changed path
            if (changedPath && condition !== changedPath && !condition.startsWith(changedPath + '.')) {
                return;
            }

            const value = Reactive.getByPath(this.data, condition);
            el.style.display = value ? display : 'none';
        });
    }
}

/**
 * FormBinder - Two-way binding for inputs
 * Handles value binding for form elements
 */
export class FormBinder {
    constructor(element, data) {
        this.element = element;
        this.data = data;
        this.bindings = [];
        this.scan();
    }

    /**
     * Scan element for value bindings
     */
    scan() {
        const inputs = this.element.querySelectorAll('input[value], textarea[value], select[value]');
        
        inputs.forEach(input => {
            const valueAttr = input.getAttribute('value');
            const match = valueAttr?.match(/\{\{([^}]+)\}\}/);
            
            if (match) {
                const path = match[1].trim();
                
                // Set initial value
                const value = Reactive.getByPath(this.data, path);
                if (value !== undefined) {
                    input.value = value;
                }

                // Two-way binding
                const handler = (e) => {
                    Reactive.setByPath(this.data, path, e.target.value);
                };

                input.addEventListener('input', handler);
                this.bindings.push({ input, handler, path });
                input.removeAttribute('value');
            }
        });
    }

    /**
     * Update all form bindings
     * @param {string} changedPath - Optional path that changed (for optimization)
     */
    update(changedPath = null) {
        this.bindings.forEach(({ input, path }) => {
            // Skip if this binding doesn't depend on the changed path
            if (changedPath && path !== changedPath && !path.startsWith(changedPath + '.')) {
                return;
            }

            const value = Reactive.getByPath(this.data, path);
            if (value !== undefined && input.value !== value) {
                input.value = value;
            }
        });
    }

    /**
     * Remove all event listeners
     */
    destroy() {
        this.bindings.forEach(({ input, handler }) => {
            input.removeEventListener('input', handler);
        });
        this.bindings = [];
    }
}
