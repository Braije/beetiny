<template>
    <div class="min-h-[calc(100vh-73px)] px-8 py-12 doc-bg">
        <div class="max-w-4xl mx-auto">
            <h1 class="text-5xl font-thin font-black mb-4">Get Started</h1>
            <p class="text-xl-muted mb-12 leading-relaxed">Learn how to build your first application with Beetiny in just a few minutes</p>
            
            <section class="p-8 rounded-xl mb-8 shadow">
                <h2 class="text-3xl font-bold mb-4">Installation</h2>
                <p class="doc-text-muted mb-4 leading-relaxed">No installation required! Just include Beetiny in your HTML file:</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto"><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
    &lt;script type="module" src="./core/beetiny.js"&gt;&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;my-component&gt;&lt;/my-component&gt;
    &lt;script type="module" src="./app/init.js"&gt;&lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
            </section>
            
            <section class="p-8 rounded-xl mb-8 shadow">
                <h2 class="text-3xl font-bold mb-4">Initialize Beetiny</h2>
                <p class="doc-text-muted mb-4 leading-relaxed">Create an <code class="bg-gray-100 text-blue-600 font-mono text-sm px-2 py-1 rounded">init.js</code> file to configure your application:</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto"><code>Beetiny.init({
    name: "My Application",
    
    data: {
        count: 0,
        message: 'Hello Beetiny!'
    },
    
    routes: [
        { match: '/', component: 'view-home', title: 'Home' },
        { match: '/about', component: 'view-about', title: 'About' }
    ]
});</code></pre>
            </section>
            
            <section class="p-8 rounded-xl mb-8 shadow">
                <h2 class="text-3xl font-bold mb-4">Create Your First Component</h2>
                <p class="doc-text-muted mb-4 leading-relaxed">Components are defined in <code class="bg-gray-100 text-blue-600 font-mono text-sm px-2 py-1 rounded">.tpl</code> files with three sections: template, script, and style.</p>
                
                <div class="p-6 my-6">
                    <h3 class="text-xl font-semibold mb-2">Example: Counter Component</h3>
                    <p class="doc-text-muted mb-4">Create a file <code class="bg-white text-blue-600 font-mono text-sm px-2 py-1 rounded">components/my-counter.tpl</code></p>
                    
                    <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto"><code>&lt;template&gt;
    &lt;div class="counter"&gt;
        &lt;h2&gt;Counter: {{count}}&lt;/h2&gt;
        &lt;button @click="increment"&gt;Increment&lt;/button&gt;
        &lt;button @click="decrement"&gt;Decrement&lt;/button&gt;
        &lt;button @click="reset"&gt;Reset&lt;/button&gt;
    &lt;/div&gt;
&lt;/template&gt;

&lt;script&gt;
Beetiny.register({
    name: "my-counter",
    
    data() {
        return {
            count: 0
        };
    },
    
    methods: {
        increment() {
            this.data.count++;
        },
        
        decrement() {
            this.data.count--;
        },
        
        reset() {
            this.data.count = 0;
        }
    }
});
&lt;/script&gt;</code></pre>
                </div>
            </section>
            
            <section class="p-8 rounded-xl mb-8 shadow">
                <h2 class="text-3xl font-bold mb-4">Live Demo</h2>
                <p class="doc-text-muted mb-4 leading-relaxed">Try the counter component in action:</p>
                
                <div class="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl my-6">
                    <div class="bg-white p-8 rounded-lg shadow-xl text-center">
                        <h3 class="text-3xl font-bold mb-6">Counter: {{demoCount}}</h3>
                        <div class="flex justify-center gap-4 flex-wrap">
                            <button @click="incrementDemo" class="px-6 py-3 bg-blue-600 text-white rounded cursor-pointer font-semibold transition-all hover:-translate-y-0.5 shadow-lg">Increment</button>
                            <button @click="decrementDemo" class="px-6 py-3 bg-blue-600 text-white rounded cursor-pointer font-semibold transition-all hover:-translate-y-0.5 shadow-lg">Decrement</button>
                            <button @click="resetDemo" class="px-6 py-3 bg-blue-600 text-white rounded cursor-pointer font-semibold transition-all hover:-translate-y-0.5 shadow-lg">Reset</button>
                        </div>
                    </div>
                </div>
            </section>
            
            <section class="p-8 rounded-xl mb-8 shadow">
                <h2 class="text-3xl font-bold mb-4">Reactive Data</h2>
                <p class="doc-text-muted mb-4 leading-relaxed">Beetiny's reactive system automatically updates the UI when data changes:</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto"><code>// In your component
this.data.count++;  // UI updates automatically!

// Access global state
this.$data.user.name = 'John';  // Updates everywhere!</code></pre>
            </section>
            
            <section class="p-8 rounded-xl mb-8 shadow">
                <h2 class="text-3xl font-bold mb-4">Template Syntax</h2>
                <p class="doc-text-muted mb-4 leading-relaxed">Use intuitive template syntax for data binding:</p>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
                    <div class="p-6 border doc-border rounded-lg alt">
                        <h4 class="text-base font-semibold mb-2">Text Binding</h4>
                        <code class="block bg-gray-900 text-gray-100 font-mono p-2 rounded text-sm mb-2">{{user.name}}</code>
                        <p class="text-sm-muted">Display reactive data</p>
                    </div>
                    
                    <div class="p-6 border doc-border rounded-lg alt">
                        <h4 class="text-base font-semibold mb-2">Event Binding</h4>
                        <code class="block bg-gray-900 text-gray-100 font-mono p-2 rounded text-sm mb-2">@click="method"</code>
                        <p class="text-sm-muted">Handle user events</p>
                    </div>
                    
                    <div class="p-6 border doc-border rounded-lg alt">
                        <h4 class="text-base font-semibold mb-2">Conditional Rendering</h4>
                        <code class="block bg-gray-900 text-gray-100 font-mono p-2 rounded text-sm mb-2">show-if="isVisible"</code>
                        <p class="text-sm-muted">Show/hide elements</p>
                    </div>
                    
                    <div class="p-6 border doc-border rounded-lg alt">
                        <h4 class="text-base font-semibold mb-2">Two-Way Binding</h4>
                        <code class="block bg-gray-900 text-gray-100 font-mono p-2 rounded text-sm mb-2">value="{{name}}"</code>
                        <p class="text-sm-muted">Sync input with data</p>
                    </div>
                </div>
            </section>
            
            <section class="p-8 rounded-xl mb-8 shadow">
                <h2 class="text-3xl font-bold mb-4">Routing</h2>
                <p class="doc-text-muted mb-4 leading-relaxed">Built-in router for single-page applications:</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto"><code>// Configure routes in init.js
routes: [
    { match: '/', component: 'view-home', title: 'Home' },
    { match: '/user/:id', component: 'view-user', title: 'User' },
    { match: '/docs/*path', component: 'view-docs', title: 'Docs' }
]

// Access route parameters in components
mounted() {
    console.log(this.data.params.id);  // From /user/:id
}</code></pre>
            </section>
            
            <section class="p-8 rounded-xl mb-8 shadow">
                <h2 class="text-3xl font-bold mb-4">Next Steps</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <a href="#/documentation" class="p-8 border-2 doc-border rounded-xl text-center transition-all hover:-translate-y-1 shadow">
                        <div class="flex items-center justify-center bg-blue-100 rounded-xl mx-auto mb-4 w-16 h-16">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-blue-600">
                                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold mb-2">Full Documentation</h3>
                        <p class="text-sm-muted">Explore complete API reference and advanced features</p>
                    </a>
                    
                    <a href="https://github.com/Braije/betiny-webcomponents" target="_blank" class="p-8 border-2 doc-border rounded-xl text-center transition-all hover:-translate-y-1 shadow">
                        <div class="flex items-center justify-center bg-blue-100 rounded-xl mx-auto mb-4 w-16 h-16">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" class="text-blue-600">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold mb-2">GitHub Repository</h3>
                        <p class="text-sm-muted">View source code, examples, and contribute</p>
                    </a>
                </div>
            </section>
        </div>
    </div>
</template>

<script>
Beetiny.register({
    name: "view-started",
    
    data() {
        return {
            demoCount: 0
        };
    },
    
    methods: {
        incrementDemo() {
            this.data.demoCount++;
        },
        
        decrementDemo() {
            this.data.demoCount--;
        },
        
        resetDemo() {
            this.data.demoCount = 0;
        }
    }
});
</script>
