# Beetiny Framework v4.0.0 - Technical Documentation

## Summary

Beetiny v1.0.0 is a lightweight, modern JavaScript framework with a minimalist API. It provides reactive data binding, component system, state management, and caching - all without external dependencies.

**Key Features:**
- Minimal public API (3 methods only)
- Custom reactive system with nested object support
- Template-based components with Web Components API
- Global state management with persistence
- Multi-backend caching system
- No build step required
- < 20KB total size

---

## Table of Contents

1. [Project Architecture](#project-architecture)
2. [Core Modules](#core-modules)
3. [Public API](#public-api)
4. [Component System](#component-system)
5. [Reactive System](#reactive-system)
6. [Template Syntax](#template-syntax)
7. [Usage Examples](#usage-examples)
8. [Configuration](#configuration)

---

## 1. Project Architecture

### 1.1 File Structure

```
beetiny/
├── core/                           # Framework core (private)
│   ├── beetiny.js                  # Main entry point & public API
│   ├── config.js                   # Default configuration
│   └── api/                        # Core modules
│       ├── reactive.js             # Reactive system with Proxy
│       ├── component.js            # Component system & registry
│       ├── cache.js                # Multi-backend cache
│       ├── template.js             # Template loader
│       ├── store.js                # Global state manager
│       ├── load.js                 # Component loading utilities
│       └── events.js               # Event system
│
└── Project.md                      # This technical documentation
```

### 1.2 Architecture Principles

**Minimal Public API:**
- Only 3 methods exposed via `window.Beetiny` (init, register, info)
- Everything else is private and encapsulated
- Global namespace available everywhere (no imports needed in user code)

**Module Organization:**
- `core/` contains all framework code
- `core/api/` contains all core modules
- Modules import each other internally
- User code never imports from `core/`

**Usage Pattern:**
```html
<!DOCTYPE html>
<html>
<head>
  <!-- Load framework -->
  <script type="module" src="./core/beetiny.js"></script>
</head>
<body>
  <my-component></my-component>
  
  <!-- User code (no imports!) -->
  <script type="module" src="./app/init.js"></script>
</body>
</html>
```

---

## 2. Core Modules

### 2.1 beetiny.js - Main Entry Point

**Purpose:** Expose public API and orchestrate all systems

**Responsibilities:**
- Initialize all core modules (cache, store, template loader)
- Expose minimal public API (init, register, info)
- Inject dependencies into components
- Coordinate component loading

**Public API:**
```javascript
window.Beetiny = {
    init: (config) => Promise,    // Initialize framework
    register: (config) => void,   // Register component
    info: () => Object            // Get framework info
};
```

### 2.2 reactive.js - Reactive System

**Purpose:** Provide reactive data with nested object support

**Classes:**
- `Reactive` - Deep reactive Proxy for objects/arrays
- `TemplateBinder` - Bind `{{variable}}` in templates
- `EventBinder` - Bind `@event="method"` attributes
- `ConditionalRenderer` - Handle `show-if` attribute
- `FormBinder` - Two-way binding for inputs

**Features:**
- Recursive proxy for nested objects
- Automatic watcher notification
- Path-based value access (`user.profile.name`)

**Internal Usage:**
The `Reactive` class is used internally by the framework to create reactive proxies. It is not exposed as a public API.

### 2.3 component.js - Component System

**Purpose:** Web Components integration

**Classes:**
- `BeetinyComponent` - Base class (extends HTMLElement)
- `ComponentRegistry` - Manage component registration

**Features:**
- Custom element registration
- Lifecycle hooks (created, mounted, unmounted)
- Props support
- Reactive data binding
- Method binding

**Component Data Context:**
- `this.data` - Local reactive proxy specific to the component instance
- `this.$data` - Global reactive proxy from application state (Beetiny.init config)

### 2.5 template.js - Template Loader

**Purpose:** Auto-load .tpl component files

**Classes:**
- `TemplateLoader` - Main loader class for template management

**Features:**
- Auto-detection of custom elements
- Configurable path resolution (pattern, rules, resolver)
- Parallel template fetching
- Template parsing (HTML, CSS, JavaScript)
- Style injection (scoped to component)
- HTTP response caching
- External dependencies handling:
  - Tags `<script src="...">` and `<link href="...">` must be placed **outside** the `<template>` tag
  - These external tags are injected once in the page globally
  - Even with multiple component instances, external dependencies load only once
  - External tags are removed from the template content during parsing

### 2.6 store.js - State Manager

**Purpose:** Global state management with persistence

**Features:**
- State persistence using localStorage
- Cross-tab synchronization
- TTL support
- Exclusion filters for sensitive data

**API:**
```javascript
Beetiny.store.set('CUSTOM_NAME', value)  // value: string | boolean | object
Beetiny.store.get('CUSTOM_NAME')
Beetiny.store.del('CUSTOM_NAME')
```


### 2.7 load.js - Component Loading

**Purpose:** Utilities for component loading and DOM scanning

**Functions:**
- `loadComponents()` - Scan DOM and load all components
- `scanComponents()` - Scan DOM for component elements
- `loadComponent()` - Load a single component by name

### 2.8 events.js - Event System

**Purpose:** Lightweight event emitter system

**Classes:**
- `EventEmitter` - Pub/sub event system

**Features:**
- Subscribe to events with `on()`
- Unsubscribe with `off()`
- Emit events with `emit()`
- One-time listeners with `once()`

### 2.9 config.js - Configuration

**Purpose:** Centralize default configuration values

**Exports:**
- `DEFAULT_CONFIG` - All default settings
- `LOADER_DEFAULTS` - Loader defaults
- `CACHE_DEFAULTS` - Cache defaults
- `STORE_DEFAULTS` - Store defaults

---

## 3. Public API

### 3.1 Beetiny.init(config)

Initialize the framework with configuration.

**Signature:**
```javascript
Beetiny.init(config: Object): Promise<void>
```

**Parameters:**
```javascript
{
  name: string,                    // Application name (optional)
  root: string,                    // Root path for template resolution (optional, default: './')
  
  data: Object,                    // Global reactive state
  
  loader: {                        // Template loader configuration (optional)
    pattern: string,
    rules: Array,
    resolver: Function
  },
  
  autoScan: boolean                // Auto-scan DOM for components (default: true)
}
```

**Example:**
```javascript
Beetiny.init({
  name: "My Application",
  root: "./components/",
  
  data: {
    user: {
      name: '',
      email: ''
    }
  },
  
  loader: {
    rules: [
      { match: /^ui-/, pattern: 'ui/{remaining}.tpl' },
      { match: '*', pattern: '{full}.tpl' }
    ]
  }
});
```

### 3.2 Beetiny.register(config)

Register a new component.

**Signature:**
```javascript
Beetiny.register(config: Object): void
```

**Parameters:**
```javascript
{
  name: string,                    // Component tag name (required)
  props: string[],                 // Component props (optional)
  
  data: Function,                  // Function returning initial data
  
  methods: {                       // Component methods
    [methodName]: Function
  },
  
  created: Function,               // Created lifecycle hook
  mounted: Function,               // Mounted lifecycle hook
  unmounted: Function              // Unmounted lifecycle hook
}
```

**Example:**
```javascript
Beetiny.register({
  name: "user-card",
  props: ["userId"],
  
  data() {
    return {
      user: {
        name: 'John',
        age: 25
      }
    };
  },
  
  methods: {
    incrementAge() {
      this.data.user.age++;
    }
  },
  
  mounted() {
    console.log('Component mounted');
  }
});
```

**Injected Properties:**
These properties are automatically injected into each component instance:

- `this.data` - Local reactive data specific to this component
- `this.$data` - Global reactive state from application (Beetiny.init config)
- `this.$cache` - Cache system
- `this.$store` - Store instance

### 3.3 Beetiny.info()

Get framework information.

**Signature:**
```javascript
Beetiny.info(): Object
```

**Returns:**
```javascript
{
  version: string,
  initialized: boolean,
  components: number,
  hasStore: boolean,
  hasLoader: boolean
}
```

---

## 4. Component System

### 4.0 Component Loading Lifecycle

#### Overview
When a custom tag is encountered in the HTML, Beetiny follows this sequence:

**1. Detection Phase**
- DOM is scanned for unknown custom elements (tags with hyphen)
- `loadComponents()` identifies unregistered custom tags
- Tags matching existing Web Components are skipped

**2. Loading Phase**
- Tag name is resolved to `.tpl` file path via loader config
- HTTP request fetches the template file (once per component type)
- Response is cached to prevent duplicate requests

**3. Parsing Phase**
- Template content is extracted from `<template>` tag
- CSS is extracted from `<style>` tag and injected (scoped)
- External dependencies (`<script src>`, `<link href>`) are injected globally (once)
- JavaScript in `<script>` tag is executed

**4. Registration Phase**
- `Beetiny.register()` is called from the template's script
- Component class is created (extends `BeetinyComponent`)
- Custom element is registered via `customElements.define()`
- Definition is stored in ComponentRegistry (once per component type)

**5. Instantiation Phase**
- For each `<custom-tag>` in DOM, browser creates instance
- `constructor()` initializes the component
- Properties are injected: `this.data`, `this.$data`, `this.$cache`, etc.
- `created()` lifecycle hook is called
- Template HTML is rendered into Shadow DOM or Light DOM
- Reactive bindings are established
- `mounted()` lifecycle hook is called

**Key Points:**
- Phases 1-4 happen **once** per component type
- Phase 5 happens **for each instance** of the component
- Multiple `<my-component>` tags share the same definition but have separate instances

### 4.0.1 Definition vs Instantiation

**Component Definition (Once per type)**
```javascript
// This code runs ONCE when the .tpl file is loaded
Beetiny.register({
  name: "user-card",
  data() { return { count: 0 }; },  // Factory function
  methods: {
    increment() { this.data.count++; }
  }
});
```
- The template file is fetched once
- `Beetiny.register()` is called once
- Web Component class is defined once
- `customElements.define()` is called once

**Component Instantiation (Once per tag)**
```html
<!-- Each tag creates a separate instance -->
<user-card id="first"></user-card>   <!-- Instance #1 -->
<user-card id="second"></user-card>  <!-- Instance #2 -->
<user-card id="third"></user-card>   <!-- Instance #3 -->
```
- Each instance has its own:
  - `this.data` (separate reactive proxy)
  - DOM element
  - State (count is independent)
  - Lifecycle (mounted/unmounted separately)

- All instances share:
  - The same class definition
  - The same methods
  - The same template HTML structure
  - Access to global `this.$data`

**Example:**
```javascript
// Instance #1: count = 5
document.getElementById('first').data.count = 5;

// Instance #2: count still = 0 (independent)
console.log(document.getElementById('second').data.count); // 0
```

### 4.0.2 How HTML Tags Become Web Components

**Step-by-step binding mechanism:**

**1. Template Definition**
```html
<!-- user-card.tpl -->
<template>
  <div>{{username}}</div>
</template>

<script>
Beetiny.register({
  name: "user-card",  // ← Tag name
  data() { return { username: 'John' }; }
});
</script>
```

**2. Internal Registration**
```javascript
// Internal Beetiny code (simplified)
class UserCardComponent extends BeetinyComponent {
  constructor() {
    super();
    this.data = new Reactive({ username: 'John' });
  }
}

// Browser API call
customElements.define('user-card', UserCardComponent);
```

**3. Browser Recognition**
```html
<!-- When browser encounters this tag -->
<user-card></user-card>

<!-- Browser automatically: -->
<!-- 1. Recognizes 'user-card' is registered -->
<!-- 2. Creates new UserCardComponent() instance -->
<!-- 3. Calls constructor() -->
<!-- 4. Inserts element in DOM -->
<!-- 5. Calls connectedCallback() → triggers mounted() -->
```

**4. Component Lifecycle**
```javascript
// Browser's internal process:
const element = new UserCardComponent();     // constructor
element.setAttribute('prop', 'value');       // props
document.body.appendChild(element);          // connectedCallback → mounted()
document.body.removeChild(element);          // disconnectedCallback → unmounted()
```

**Key Mechanism:**
- Beetiny uses native **Web Components API** (`customElements.define()`)
- No virtual DOM, no custom rendering engine
- Browser natively recognizes and instantiates components
- Beetiny only adds: template loading, reactivity, and lifecycle helpers

### 4.1 Component Definition

Components are defined in `.tpl` files with several sections:

```html
<!-- components/user-card.tpl -->
<template>
  <div class="card">
    <h3>{{user.name}}</h3>
    <p>Age: {{user.age}}</p>
    <button @click="incrementAge">Birthday</button>
  </div>
</template>

<script>
Beetiny.register({
  name: "user-card",
  
  data() {
    return {
      user: { name: 'John', age: 25 }
    };
  },
  
  methods: {
    incrementAge() {
      this.data.user.age++;
    }
  }
});
</script>

<style>
user-card .card {
  border: 1px solid #ddd;
  padding: 1rem;
}
</style>

<!-- External dependencies (outside <template>) -->
<!-- These tags are injected once globally, even with multiple component instances -->
<link rel="stylesheet" href="/path/to/library.css" />
<script src="/path/to/library.js"></script>
```

**Important Notes:**
- External `<script src>` and `<link href>` tags must be placed **outside** the `<template>` tag
- These external dependencies are injected only once in the page
- Multiple instances of the same component will not re-inject these dependencies

### 4.2 Component Usage

```html
<!-- In HTML -->
<user-card></user-card>

<!-- With props -->
<user-card userId="123"></user-card>
```

### 4.3 Lifecycle Hooks

```javascript
{
  created() {
    // Called when component is created
    // Data is reactive, but DOM not yet available
  },
  
  mounted() {
    // Called when component is in DOM
    // Full access to DOM and reactive data
  },
  
  unmounted() {
    // Called when component is removed from DOM
    // Cleanup here
  }
}
```

---

## 5. Reactive System

### 5.1 How It Works

The reactive system uses JavaScript Proxy to intercept property access and modifications. The `Reactive` class is used internally by the framework:

```javascript
// Internal framework usage (not exposed to user code)
const data = new Reactive({
  user: {
    name: 'John',
    profile: {
      age: 25
    }
  }
});

// Modifications trigger UI updates automatically
data.user.profile.age = 26;  // UI updates!
```

**Note:** The `Reactive` class is not exposed in the public API. Users work with reactive data through component `data()` and global `Beetiny.init({ data })`.

### 5.3 Nested Objects

Reactivity works recursively:

```javascript
data.user.profile.settings = { theme: 'dark' };  // Reactive
data.user.profile.settings.theme = 'light';      // Also reactive!
```

---

## 6. Template Syntax

### 6.1 Text Binding

```html
<p>Hello {{user.name}}!</p>
<p>{{user.profile.age}} years old</p>
```

### 6.2 Attribute Binding

```html
<img src="{{user.avatar}}" alt="{{user.name}}">
<a href="{{user.website}}">Website</a>
```

### 6.3 Event Binding

```html
<button @click="handleClick">Click</button>
<input @input="handleInput" @change="handleChange">
<form @submit="handleSubmit">...</form>
```

### 6.4 Conditional Rendering

```html
<div show-if="isVisible">
  This is conditionally displayed
</div>

<p show-if="user.isAdmin">Admin panel</p>
```

### 6.5 Two-Way Binding

```html
<!-- Input automatically syncs with data -->
<input value="{{user.name}}">
<textarea value="{{user.bio}}"></textarea>
```

---

## 7. Advanced Features

### 7.1 Manual Component Scanning

**Status:** ✅ Implemented in v4.0.0

Beetiny provides a `scan()` method to manually detect and load components that are dynamically added to the page after initialization.

#### Manual Scanning API

```javascript
// Scan entire document
await Beetiny.scan();

// Scan specific container
const container = document.querySelector('.dynamic-content');
await Beetiny.scan(container);

// Scan specific element
const element = document.createElement('view-home');
await Beetiny.scan(element);
```

#### Use Cases

**Router Systems:**
```javascript
// Dynamic view loading in router
methods: {
    async loadView(viewName) {
        this.container.innerHTML = `<view-${viewName}></view-${viewName}>`;
        // Manual scan required
        await Beetiny.scan(this.container);
    }
}
```

**Lazy Loading:**
```javascript
// Load components on demand
async function showModal() {
    const modal = document.createElement('app-modal');
    document.body.appendChild(modal);
    // Manual scan required
    await Beetiny.scan(modal);
}
```

**Dynamic Content:**
```javascript
// Render list with components
async function renderItems(items) {
    const html = items.map(item => 
        `<item-card data-id="${item.id}"></item-card>`
    ).join('');
    container.innerHTML = html;
    // Manual scan required
    await Beetiny.scan(container);
}
```

#### Benefits

- **Explicit control** - You decide when to scan for new components
- **No overhead** - No background DOM observation
- **Predictable** - Clear when component loading happens
- **Flexible** - Scan entire document or specific elements

### 7.2 Smart Component Loading Order

**Status:** ✅ Implemented in v4.0.0

Beetiny ensures components load with the correct execution order to prevent empty component rendering.

#### Critical Execution Sequence

1. Parse `.tpl` file (HTML, CSS, script)
2. Inject external dependencies (once per type)
3. Inject scoped styles (once per type)
4. **Store template HTML in registry** ← Critical step
5. Execute component script
6. Script calls `Beetiny.register()`
7. Component retrieves template from registry
8. Component instantiates with correct HTML

#### Why This Matters

If the template is stored AFTER the script executes, components register but render empty because they can't find their template HTML.

**Correct Implementation (core/api/load.js):**
```javascript
export async function loadComponent(tagName, loader, registry) {
    const parsed = await loader.load(tagName);
    
    // CRITICAL: Store template BEFORE executing script
    if (parsed.html) {
        registry.setTemplate(tagName, parsed.html);
    }
    
    // Now execute script (calls Beetiny.register)
    if (parsed.script) {
        const fn = new Function(parsed.script);
        fn();
    }
}
```

### 7.3 JavaScript Expression Evaluation in Templates

**Status:** ✅ Implemented in v4.0.0

Templates support full JavaScript expressions, not just simple property access.

#### Supported Expressions

**Ternary Operators:**
```html
<button>{{showInfo ? 'Hide' : 'Show'}} Details</button>
<span>{{isActive ? 'Active' : 'Inactive'}}</span>
```

**Arithmetic:**
```html
<p>Total: {{price * quantity}}</p>
<p>Next: {{count + 1}}</p>
```

**Comparisons:**
```html
<p>Status: {{age >= 18 ? 'Adult' : 'Minor'}}</p>
```

**Method Calls:**
```html
<h1>{{name.toUpperCase()}}</h1>
<p>Items: {{items.length}}</p>
```

**Complex Expressions:**
```html
<div>{{user.isAdmin && items.length > 0 ? 'Show Panel' : 'Hidden'}}</div>
```

#### How It Works

The `TemplateBinder` uses `new Function()` to safely evaluate expressions:

```javascript
evaluate(expression) {
    try {
        const keys = Object.keys(this.data);
        const values = keys.map(key => this.data[key]);
        const fn = new Function(...keys, `return ${expression}`);
        return fn(...values);
    } catch (e) {
        console.warn(`Failed to evaluate: ${expression}`, e);
        return '';
    }
}
```

#### Dependency Tracking

The system extracts dependencies from expressions to maintain reactivity:

```javascript
// Expression: {{user.isAdmin && count > 0}}
// Dependencies: ['user.isAdmin', 'count']
// Only updates when these properties change
```

### 7.4 Optimized Reactive Updates

**Status:** ✅ Implemented in v4.0.0

The reactive system filters DOM updates to only affect bindings that depend on changed properties.

#### Smart Update Filtering

**Before Optimization:**
```javascript
// Change one property
this.data.count = 1;

// Problem: ALL bindings update
// - {{count}} ✅ Needed
// - {{name}} ❌ Unnecessary
// - {{greeting}} ❌ Unnecessary
// - All show-if attributes ❌ Unnecessary
// - All form inputs ❌ Unnecessary
```

**After Optimization:**
```javascript
// Change one property
this.data.count = 1;

// Only relevant bindings update
// - {{count}} ✅ Only this updates
```

#### Implementation

Each binder tracks dependencies and filters updates:

```javascript
update(changedPath = null) {
    this.bindings.forEach(binding => {
        // Skip if binding doesn't depend on changed property
        if (changedPath && !this.dependsOn(binding, changedPath)) {
            return;  // No DOM manipulation needed
        }
        
        // Only update relevant bindings
        this.updateBinding(binding);
    });
}

dependsOn(binding, path) {
    return binding.dependencies.some(dep => {
        return path === dep || 
               path.startsWith(dep + '.') || 
               dep.startsWith(path + '.');
    });
}
```

#### Performance Impact

- **Fewer DOM operations** - Only necessary updates
- **Better performance** - Especially with many bindings
- **Reduced reflows/repaints** - Less browser work
- **Scalability** - Handles complex components efficiently

### 7.5 Ergonomic Method Binding

**Status:** ✅ Implemented in v4.0.0

Component methods are automatically bound to the component instance for intuitive access.

#### Direct Method Access

```javascript
Beetiny.register({
    name: "my-component",
    
    methods: {
        helper() {
            return this.data.value * 2;
        },
        
        calculate() {
            // ✅ Direct access to other methods
            return this.helper() + 10;
        },
        
        reset() {
            this.data.value = 0;
            // ✅ Can call any method naturally
            this.calculate();
        }
    }
});
```

#### Context Access

Methods have full access to component context:

```javascript
methods: {
    myMethod() {
        // All available on 'this':
        this.data          // Component reactive data
        this.$data         // Global reactive data
        this.$cache        // Cache instance
        this.$store        // Store instance
        this.otherMethod() // Other component methods
    }
}
```

#### Implementation

Methods are bound and attached during component construction:

```javascript
// In ComponentClass constructor
this.methods = methods;

// Bind and attach each method
Object.keys(methods).forEach(methodName => {
    this[methodName] = methods[methodName].bind(this);
});

// Result: Both syntaxes work
// this.myMethod() ✅ Intuitive
// this.methods.myMethod() ✅ Also works (backward compatible)
```

---

## 8. Usage Examples

### 8.1 Basic Application

**index.html:**
```html
<!DOCTYPE html>
<html>
<head>
  <title>My App</title>
  <script type="module" src="./core/beetiny.js"></script>
</head>
<body>
  <app-header></app-header>
  <user-profile></user-profile>
  
  <script type="module" src="./app/init.js"></script>
</body>
</html>
```

**app/init.js:**
```javascript
// No imports needed - Beetiny is global!

Beetiny.init({
  name: "My Application",
  
  data: {
    user: {
      name: 'Guest',
      isLoggedIn: false
    }
  }
});
```

**components/user-profile.tpl:**
```html
<template>
  <div class="profile">
    <h2>Welcome {{user.name}}</h2>
    <button @click="logout" show-if="user.isLoggedIn">
      Logout
    </button>
  </div>
</template>

<script>
Beetiny.register({
  name: "user-profile",
  
  data() {
    return {
      user: this.$data.user
    };
  },
  
  methods: {
    logout() {
      this.$data.user.isLoggedIn = false;
      this.$data.user.name = 'Guest';
    }
  }
});
</script>
```

### 8.2 Component with Nested Components

**components/product-list.tpl:**
```html
<template>
  <div class="product-list">
    <h2>Products</h2>
    <product-card 
      v-for="product in products" 
      :productId="product.id">
    </product-card>
  </div>
</template>

<script>
Beetiny.register({
  name: "product-list",
  
  data() {
    return {
      products: [
        { id: 1, name: 'Product A' },
        { id: 2, name: 'Product B' }
      ]
    };
  }
});
</script>
```

**components/product-card.tpl:**
```html
<template>
  <div class="card">
    <h3>{{productName}}</h3>
    <button @click="addToCart">Add to Cart</button>
  </div>
</template>

<script>
Beetiny.register({
  name: "product-card",
  props: ["productId"],
  
  data() {
    return {
      productName: 'Loading...'
    };
  },
  
  methods: {
    addToCart() {
      console.log('Added to cart:', this.productId);
    }
  },
  
  mounted() {
    // Load product details
    this.data.productName = `Product ${this.productId}`;
  }
});
</script>
```

---

## 9. Configuration

### 9.1 Loader Configuration

**Simple Pattern:**
```javascript
loader: {
  pattern: '{path}/{name}.tpl'
}
```

**Rules-Based (Recommended):**
```javascript
loader: {
  rules: [
    { match: /^view-/, pattern: '{name}.tpl' },
    { match: /^ui-/, pattern: 'ui/{remaining}.tpl' },
    { match: '*', pattern: 'components/{full}.tpl' }
  ]
}
```

**Custom Resolver:**
```javascript
loader: {
  resolver: (tagName) => `custom/path/${tagName}.tpl`
}
```

**Placeholders:**
- `{full}` - Full tag name (`my-button`)
- `{name}` - Last segment (`button` from `my-button`)
- `{path}` - All except last (`my` from `my-button`)
- `{remaining}` - All except first (`button` from `my-button`)
- `{segments[0]}` - First segment (`my` from `my-button`)
- `{segments[1]}` - Second segment (`button` from `my-button`)

## 10. Best Practices

### 10.1 Component Organization

```
components/
├── layout/
│   ├── app-header.tpl
│   └── app-footer.tpl
├── views/
│   ├── home.tpl
│   └── about.tpl
├── ui/
│   ├── button.tpl
│   └── input.tpl
└── features/
    ├── user-profile.tpl
    └── product-card.tpl
```

### 10.2 State Management

- Use global `$data` for app-wide state
- Use component `data` for component-specific state
- Keep state flat when possible
- Use computed values in methods rather than storing derived state

### 10.3 Performance

- Components load lazily by default
- Templates are cached after first load
- Use `autoScan: false` and load components manually if needed
- Keep component templates small

### 10.4 Security

- Never store passwords in state
- Sanitize user input before rendering
- Validate data in component methods

## 11. Implemented Features Summary

### v4.0.0 Release Features

✅ **Manual Component Scanning**
- Manual detection with `Beetiny.scan()`
- Scan entire document or specific elements
- Explicit control over component loading

✅ **Smart Component Loading**
- Correct execution order (template before script)
- Prevention of empty component rendering
- Template registry system

✅ **JavaScript Expression Evaluation**
- Full JS expressions in templates (ternary, arithmetic, method calls)
- Safe evaluation with `new Function()`
- Automatic dependency tracking

✅ **Optimized Reactive Updates**
- Intelligent DOM update filtering
- Path-based dependency checking
- Significant performance improvements

✅ **Ergonomic Method Binding**
- Direct method access on component instance
- Automatic context binding
- Inter-method calls support

## 12. Plugin System

### 12.1 Overview

Beetiny v4.0.0 introduces a built-in plugin system that allows extending the framework with additional features. Plugins are initialized during `Beetiny.init()` and can provide components, utilities, and enhanced functionality.

**Architecture:**
- `core/api/plugins.js` - Plugin Manager (central registration and initialization)
- `core/plugins/` - Built-in plugins directory
- Plugins are configured directly in `Beetiny.init()` config

### 12.2 Router Plugin (Built-in)

The **Router Plugin** provides a `<router-view>` component for hash-based client-side routing.

#### Features

- **Hash-based routing** - Uses `window.location.hash` for navigation
- **Dynamic parameters** - Support for `:param`, `:param?`, and `*wildcard`
- **Automatic component loading** - Works seamlessly with DomChangeObserver
- **404 fallback** - Handles unmatched routes automatically

#### Configuration

**Simple Array Format (Recommended):**
```javascript
Beetiny.init({
    routes: [
        { match: '/', component: 'home', title: 'Homepage' },
        { match: '/about', component: 'about', title: 'About' },
        { match: '/user/:id', component: 'user', title: 'User' },
        { match: '/user/:id/:tab?', component: 'user-profile' }
    ]
});
```

**Object Format (Advanced):**
```javascript
Beetiny.init({
    routes: {
        routes: [...],
        // Future options can be added here
    }
});
```

**Disable Router:**
```javascript
Beetiny.init({
    routes: false  // Router plugin will not initialize
});
```

#### Route Pattern Syntax

**Static Routes:**
```javascript
{ match: '/', component: 'home' }
{ match: '/about', component: 'about' }
```

**Required Parameters:**
```javascript
// Matches: #/user/123
{ match: '/user/:id', component: 'user' }

// Matches: #/post/2024/my-article
{ match: '/post/:year/:slug', component: 'post' }
```

**Optional Parameters:**
```javascript
// Matches: #/user/123 AND #/user/123/settings
{ match: '/user/:id/:tab?', component: 'user-profile' }
```

**Wildcard Parameters:**
```javascript
// Matches: #/docs/api/methods/get
// Captures: path = "api/methods/get"
{ match: '/docs/*path', component: 'docs' }
```

#### Usage in HTML

```html
<!DOCTYPE html>
<html>
<head>
    <script type="module" src="./core/beetiny.js"></script>
</head>
<body>
    <!-- Router view component -->
    <router-view></router-view>
    
    <!-- Navigation -->
    <nav>
        <a href="#/">Home</a>
        <a href="#/about">About</a>
        <a href="#/user/123">User Profile</a>
    </nav>
    
    <script type="module" src="./app/init.js"></script>
</body>
</html>
```

#### How It Works

1. **Initialization** - Routes are stored in global data (`this.$data.routes`)
2. **Component Registration** - `<router-view>` is registered as a built-in component
3. **Hash Change Detection** - Listens to `window.hashchange` event
4. **Route Matching** - Compiles patterns to regex and extracts parameters
5. **Component Rendering** - Updates `innerHTML` with matched component tag
6. **Automatic Loading** - DomChangeObserver detects change and loads component

**Important:** The router plugin relies on `DomChangeObserver` for automatic component loading. When a route changes, the router updates the DOM with the new component tag, and `DomChangeObserver` automatically triggers `Beetiny.scan()` to load the component.

#### Accessing Route Parameters

Route parameters are accessible within components via `this.data.params`:

```javascript
// Route: /user/:id/:tab?
// URL: #/user/123/settings

Beetiny.register({
    name: 'user-profile',
    
    mounted() {
        console.log(this.data.params);
        // { id: '123', tab: 'settings' }
    }
});
```

### 12.3 Creating Custom Plugins

Custom plugins can be created following this pattern:

```javascript
// custom-plugin.js
export class MyCustomPlugin {
    constructor() {
        this.config = null;
        this.context = null;
    }

    /**
     * Initialize plugin
     * @param {Object} config - Plugin configuration from Beetiny.init()
     * @param {Object} context - Framework context (registry, globalData, etc.)
     */
    async init(config, context) {
        this.config = config;
        this.context = context;
        
        // Plugin initialization logic here
        // - Register components
        // - Add utilities to global data
        // - Set up event listeners
        // - etc.
    }
}
```

**Register Custom Plugin:**
```javascript
import { MyCustomPlugin } from './custom-plugin.js';

// In beetiny.js or user code
pluginManager.register('myPlugin', new MyCustomPlugin());
```

**Configure Custom Plugin:**
```javascript
Beetiny.init({
    myPlugin: {
        option1: 'value1',
        option2: 'value2'
    }
});
```

### 12.4 Plugin Context

Plugins receive a context object during initialization with access to:

```javascript
{
    registry: ComponentRegistry,      // Component registration
    globalData: Reactive,             // Global reactive state
    cache: Cache,                     // Cache instance
    store: Store,                     // Store instance
    loader: TemplateLoader            // Template loader
}
```

This allows plugins to:
- Register components programmatically
- Add data to global state
- Use cache and store
- Configure template loading

---

### Planned Features

- [ ] **v-for Directive** - List rendering with iteration
- [ ] **Computed Properties** - Cached reactive computed values
- [ ] **Watchers API** - React to data changes with callbacks
- [ ] **Transition/Animation System** - Built-in transitions
- [ ] **Virtual DOM** - Optional virtual DOM for better performance
- [ ] **Server-Side Rendering (SSR)** - Pre-render components on server
- [ ] **TypeScript Definitions** - Full TypeScript support
- [ ] **Dev Tools Extension** - Browser extension for debugging
- [x] **Plugin System** - ✅ Implemented in v4.0.0 (Extensibility through plugins)
- [ ] **Async Components** - Lazy loading with code splitting
- [ ] **Slot System** - Content projection/transclusion
- [ ] **Provide/Inject** - Dependency injection across components

### Community Requested

- [ ] **Form Validation** - Built-in validation helpers
- [x] **Routing Solution** - ✅ Built-in Router Plugin in v4.0.0
- [ ] **State Management** - Enhanced store with modules
- [ ] **HTTP Client** - Built-in fetch wrapper
- [ ] **Testing Utilities** - Component testing helpers

### Future Built-in Plugins

- [ ] **HTTP Plugin** - Fetch wrapper with interceptors
- [ ] **i18n Plugin** - Internationalization support
- [ ] **Validation Plugin** - Form validation helpers
- [ ] **Animation Plugin** - Transition and animation utilities

---

*Document Version: 4.0.0*  
*Last Updated: 2025-01-26*  
*Author: Braije Christophe*
