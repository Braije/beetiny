/**
 * TemplateLoader - Auto-load .tpl component files
 * Provides template fetching, parsing, and dependency management
 */
export class TemplateLoader {
    constructor(config = {}) {
        this.config = {
            root: './',
            pattern: '{full}.tpl',
            rules: null,
            resolver: null,
            ...config
        };
        
        this.cache = new Map();
        this.loading = new Map();
        this.externalDeps = new Set();
    }

    /**
     * Resolve tag name to template path
     * @param {string} tagName - Component tag name
     * @returns {string} Template file path
     */
    resolvePath(tagName) {
        // Custom resolver
        if (this.config.resolver) {
            return this.config.resolver(tagName);
        }

        // Rules-based resolution
        if (this.config.rules && Array.isArray(this.config.rules)) {
            for (const rule of this.config.rules) {
                if (rule.match === '*' || 
                    (rule.match instanceof RegExp && rule.match.test(tagName)) ||
                    (typeof rule.match === 'string' && tagName.startsWith(rule.match))) {
                    return this.applyPattern(rule.pattern, tagName);
                }
            }
        }

        // Default pattern
        return this.applyPattern(this.config.pattern, tagName);
    }

    /**
     * Apply pattern placeholders
     * @param {string} pattern - Pattern string
     * @param {string} tagName - Component tag name
     * @returns {string} Resolved path
     */
    applyPattern(pattern, tagName) {
        const segments = tagName.split('-');
        const replacements = {
            '{full}': tagName,
            '{name}': segments[segments.length - 1],
            '{path}': segments.slice(0, -1).join('-'),
            '{remaining}': segments.slice(1).join('-'),
            '{segments[0]}': segments[0] || '',
            '{segments[1]}': segments[1] || ''
        };

        let result = pattern;
        Object.entries(replacements).forEach(([key, value]) => {
            result = result.replace(key, value);
        });

        return this.config.root + result;
    }

    /**
     * Fetch template from URL
     * @param {string} url - Template URL
     * @returns {Promise<string>} Template content
     */
    async fetchTemplate(url) {
        // Check cache
        if (this.cache.has(url)) {
            return this.cache.get(url);
        }

        // Check if already loading
        if (this.loading.has(url)) {
            return this.loading.get(url);
        }

        // Fetch template
        const promise = fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to load template: ${url}`);
                }
                return response.text();
            })
            .then(content => {
                this.cache.set(url, content);
                this.loading.delete(url);
                return content;
            })
            .catch(error => {
                this.loading.delete(url);
                throw error;
            });

        this.loading.set(url, promise);
        return promise;
    }

    /**
     * Parse template content
     * @param {string} content - Template content
     * @returns {Object} Parsed template parts
     */
    parseTemplate(content) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(content, 'text/html');

        // Extract template HTML
        const templateEl = doc.querySelector('template');
        const html = templateEl ? templateEl.innerHTML : '';

        // Extract style
        const styleEl = doc.querySelector('style');
        const css = styleEl ? styleEl.textContent : '';

        // Extract script
        const scriptEl = doc.querySelector('script:not([src])');
        const script = scriptEl ? scriptEl.textContent : '';

        // Extract external dependencies (outside template)
        const externalScripts = Array.from(doc.querySelectorAll('script[src]'))
            .filter(el => !templateEl || !templateEl.contains(el))
            .map(el => el.getAttribute('src'));

        const externalLinks = Array.from(doc.querySelectorAll('link[href]'))
            .filter(el => !templateEl || !templateEl.contains(el))
            .map(el => ({
                href: el.getAttribute('href'),
                rel: el.getAttribute('rel') || 'stylesheet'
            }));

        return {
            html,
            css,
            script,
            externalScripts,
            externalLinks
        };
    }

    /**
     * Inject external dependencies
     * @param {Array} scripts - External script URLs
     * @param {Array} links - External link objects
     */
    injectExternalDependencies(scripts, links) {
        // Inject external scripts (once)
        scripts.forEach(src => {
            if (!this.externalDeps.has(src)) {
                const script = document.createElement('script');
                script.src = src;
                document.head.appendChild(script);
                this.externalDeps.add(src);
            }
        });

        // Inject external links (once)
        links.forEach(({ href, rel }) => {
            const key = `${rel}:${href}`;
            if (!this.externalDeps.has(key)) {
                const link = document.createElement('link');
                link.href = href;
                link.rel = rel;
                document.head.appendChild(link);
                this.externalDeps.add(key);
            }
        });
    }

    /**
     * Inject component style
     * @param {string} css - CSS content
     * @param {string} tagName - Component tag name
     */
    injectStyle(css, tagName) {
        if (!css) return;

        // Scope CSS to component
        const scopedCss = css.replace(/([^{}]+)\{/g, (match, selector) => {
            const trimmed = selector.trim();
            if (trimmed.startsWith('@') || trimmed.startsWith('*')) {
                return match;
            }
            return `${tagName} ${trimmed} {`;
        });

        const style = document.createElement('style');
        style.textContent = scopedCss;
        style.setAttribute('data-component', tagName);
        document.head.appendChild(style);
    }

    /**
     * Load component template
     * @param {string} tagName - Component tag name
     * @returns {Promise<Object>} Parsed template
     */
    async load(tagName) {
        const path = this.resolvePath(tagName);
        const content = await this.fetchTemplate(path);
        const parsed = this.parseTemplate(content);

        // Inject external dependencies
        this.injectExternalDependencies(
            parsed.externalScripts,
            parsed.externalLinks
        );

        // Inject style
        this.injectStyle(parsed.css, tagName);

        // Don't execute script here - return it to be executed after template is stored
        return parsed;
    }

    /**
     * Load multiple components in parallel
     * @param {string[]} tagNames - Array of component tag names
     * @returns {Promise<Object[]>} Array of parsed templates
     */
    async loadAll(tagNames) {
        return Promise.all(tagNames.map(tag => this.load(tag)));
    }

    /**
     * Clear cache
     */
    clearCache() {
        this.cache.clear();
        this.loading.clear();
    }

    /**
     * Get loader statistics
     * @returns {Object} Loader statistics
     */
    getStats() {
        return {
            cached: this.cache.size,
            loading: this.loading.size,
            externalDeps: this.externalDeps.size
        };
    }
}
