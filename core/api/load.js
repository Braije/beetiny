/**
 * Load utilities - Component loading and DOM scanning
 * Provides functions to scan DOM and load components automatically
 */

/**
 * Scan DOM for custom elements
 * @param {HTMLElement} root - Root element to scan (default: document.body)
 * @returns {string[]} Array of unique custom element tag names
 */
export function scanComponents(root = document.body) {
    const customElements = new Set();
    
    // First, check the root element itself
    if (root.tagName) {
        const tagName = root.tagName.toLowerCase();
        // Custom elements must contain a hyphen
        if (tagName.includes('-') && !window.customElements.get(tagName)) {
            customElements.add(tagName);
        }
    }
    
    // Then scan descendants
    const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_ELEMENT,
        null,
        false
    );

    let node;
    while (node = walker.nextNode()) {
        const tagName = node.tagName.toLowerCase();
        // Custom elements must contain a hyphen
        if (tagName.includes('-') && !window.customElements.get(tagName)) {
            customElements.add(tagName);
        }
    }

    return Array.from(customElements);
}

/**
 * Load a single component
 * @param {string} tagName - Component tag name
 * @param {Object} loader - TemplateLoader instance
 * @param {Object} registry - ComponentRegistry instance
 * @returns {Promise<void>}
 */
export async function loadComponent(tagName, loader, registry) {
    // Skip if already registered
    if (registry.has(tagName)) {
        return;
    }

    try {
        const parsed = await loader.load(tagName);
        
        // IMPORTANT: Store template HTML BEFORE executing script
        if (parsed.html) {
            registry.setTemplate(tagName, parsed.html);
        }
        
        // Now execute the script (which will call Beetiny.register())
        // The component will find the template when it looks for it
        if (parsed.script) {
            const fn = new Function(parsed.script);
            fn();
        }
    } catch (error) {
        console.error(`Failed to load component "${tagName}":`, error);
    }
}

/**
 * Load all components in DOM
 * @param {Object} loader - TemplateLoader instance
 * @param {Object} registry - ComponentRegistry instance
 * @param {HTMLElement} root - Root element to scan (default: document.body)
 * @returns {Promise<void>}
 */
export async function loadComponents(loader, registry, root = document.body) {
    const tagNames = scanComponents(root);
    
    if (tagNames.length === 0) {
        return;
    }

    // Load all components in parallel
    await Promise.all(
        tagNames.map(tagName => loadComponent(tagName, loader, registry))
    );
}
