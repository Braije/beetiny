<template>
    <div class="min-h-[calc(100vh-73px)] flex max-w-[1400px] mx-auto">
        <!-- Sidebar -->
        <aside class="sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto px-4
         py-8-alt w-[250px] pt-8">
            <nav class="flex flex-col">
                <a href="#documentation/overview" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100" data-section="overview">Overview</a>
                <a href="#documentation/public-api" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100" data-section="public-api">Public API</a>
                <a href="#documentation/init" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100 pl-6 text-[0.8125rem]" data-section="init">Beetiny.init()</a>
                <a href="#documentation/register" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100 pl-6 text-[0.8125rem]" data-section="register">Beetiny.register()</a>
                <a href="#documentation/info" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100 pl-6 text-[0.8125rem]" data-section="info">Beetiny.info()</a>
                <a href="#documentation/reactive" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100" data-section="reactive">Reactive System</a>
                <a href="#documentation/components" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100" data-section="components">Components</a>
                <a href="#documentation/template-syntax" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100" data-section="template-syntax">Template Syntax</a>
                <a href="#documentation/router" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100" data-section="router">Router Plugin</a>
                <a href="#documentation/store" @click="scrollToSection" class="nav-link px-3 py-2 cursor-pointer text-sm rounded transition-colors mb-1 hover:bg-gray-100" data-section="store">State Management</a>
            </nav>
        </aside>
        
        <!-- Main Content -->
        <main class="flex-1 px-8 py-12 doc-bg">
            <!-- Overview -->
            <section id="overview" class="mb-16">
                <h1 class="text-5xl font-thin font-black mb-4">Documentation</h1>
                <p class="text-xl mb-8 leading-relaxed">Beetiny is a lightweight, modern JavaScript framework with reactive data binding, component system, and built-in routing. Less than 20KB with no external dependencies.</p>
            </section>
            
            <!-- Public API -->
            <section id="public-api" class="mb-16">
                <h2 class="text-4xl font-bold mb-4 pb-2">Public API</h2>
                <p class="mb-6 leading-relaxed">Beetiny exposes only 3 public methods via <code class="bg-gray-900 text-white font-mono text-sm px-2 py-1 rounded">window.Beetiny</code></p>
            </section>
            
            <!-- Beetiny.init() -->
            <section id="init" class="mb-16">
                <h3 class="text-3xl font-semibold mb-3">Beetiny.init(config)</h3>
                <p class="mb-6 leading-relaxed">Initialize the framework with configuration</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto mb-8"><code>Beetiny.init({
    name: "My Application",
    data: {
        user: { name: 'Guest', isLoggedIn: false }
    },
    routes: [
        { match: '/', component: 'view-home', title: 'Home' }
    ]
});</code></pre>
                
                <h4 class="text-base font-semibold mb-4">Parameters</h4>
                <div class="overflow-hidden border border-gray-300 rounded-lg">
                    <table class="w-full border-collapse">
                        <thead>
                            <tr class="bg-gray-100">
                                <th class="p-3 text-left font-semibold border-b border-gray-300">Property</th>
                                <th class="p-3 text-left font-semibold border-b border-gray-300">Type</th>
                                <th class="p-3 text-left font-semibold border-b border-gray-300">Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="p-3 border-b border-gray-300"><code class="bg-gray-900 text-white font-mono text-sm px-2 py-1 rounded">name</code></td>
                                <td class="p-3 border-b border-gray-300">string</td>
                                <td class="p-3 border-b border-gray-300">Application name (optional)</td>
                            </tr>
                            <tr>
                                <td class="p-3 border-b border-gray-300"><code class="bg-gray-900 text-white font-mono text-sm px-2 py-1 rounded">data</code></td>
                                <td class="p-3 border-b border-gray-300">Object</td>
                                <td class="p-3 border-b border-gray-300">Global reactive state</td>
                            </tr>
                            <tr>
                                <td class="p-3 border-b border-gray-300"><code class="bg-gray-900 text-white font-mono text-sm px-2 py-1 rounded">routes</code></td>
                                <td class="p-3 border-b border-gray-300">Array</td>
                                <td class="p-3 border-b border-gray-300">Route configuration</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
            
            <!-- Beetiny.register() -->
            <section id="register" class="mb-16">
                <h3 class="text-3xl font-semibold mb-3">Beetiny.register(config)</h3>
                <p class="mb-6 leading-relaxed">Register a new component</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto mb-8"><code>Beetiny.register({
    name: "user-card",
    data() {
        return { user: { name: 'John' } };
    },
    methods: {
        updateUser() {
            this.data.user.name = 'Jane';
        }
    }
});</code></pre>
                
                <div class="border-l-4 border-orange-300 bg-gray-100 p-6 mb-8">
                    <strong class="block mb-2">Injected Properties:</strong>
                    <ul class="list-none p-0 m-0 mt-2">
                        <li class="py-1 doc-text-muted"><code class="bg-gray-900 text-white font-mono text-sm px-2 py-1 rounded">this.data</code> - Local reactive data</li>
                        <li class="py-1 doc-text-muted"><code class="bg-gray-900 text-white font-mono text-sm px-2 py-1 rounded">this.$data</code> - Global reactive state</li>
                        <li class="py-1 doc-text-muted"><code class="bg-gray-900 text-white font-mono text-sm px-2 py-1 rounded">this.$cache</code> - Cache system</li>
                        <li class="py-1 doc-text-muted"><code class="bg-gray-900 text-white font-mono text-sm px-2 py-1 rounded">this.$store</code> - Store instance</li>
                    </ul>
                </div>
            </section>
            
            <!-- Beetiny.info() -->
            <section id="info" class="mb-16">
                <h3 class="text-3xl font-semibold mb-3">Beetiny.info()</h3>
                <p class="mb-6 leading-relaxed">Get framework information</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto"><code>const info = Beetiny.info();
// { version: "4.0.0", initialized: true, components: 5 }</code></pre>
            </section>
            
            <!-- Reactive System -->
            <section id="reactive" class="mb-16">
                <h2 class="text-4xl font-bold mb-4 pb-2">Reactive System</h2>
                <p class="mb-6 leading-relaxed">Deep reactive data binding with automatic UI updates</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto mb-8"><code>// Nested reactivity
this.data.user.profile.age = 26;  // UI updates!
this.data.items.push(newItem);    // Arrays are reactive too!</code></pre>
                
                <div class="border-l-4 border-green-600 bg-gray-100 p-6">
                    <h4 class="mb-3 font-semibold">Features</h4>
                    <ul class="list-disc pl-6 m-0 doc-text-muted">
                        <li class="py-1">Deep reactive proxies for nested objects</li>
                        <li class="py-1">Automatic UI updates on data changes</li>
                        <li class="py-1">Optimized DOM updates</li>
                        <li class="py-1">JavaScript expressions support</li>
                    </ul>
                </div>
            </section>
            
            <!-- Components -->
            <section id="components" class="mb-16">
                <h2 class="text-4xl font-bold mb-4 pb-2">Components</h2>
                <p class="mb-6 leading-relaxed">Components are defined in .tpl files with template, script, and style sections</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto"><code>&lt;template&gt;
    &lt;div&gt;
        &lt;h2&gt;{{title}}&lt;/h2&gt;
        &lt;button @click="handleClick"&gt;Click&lt;/button&gt;
    &lt;/div&gt;
&lt;/template&gt;

&lt;script&gt;
Beetiny.register({
    name: "my-component",
    data() { return { title: 'Hello' }; },
    methods: {
        handleClick() { this.data.title = 'Clicked!'; }
    }
});
&lt;/script&gt;</code></pre>
            </section>
            
            <!-- Template Syntax -->
            <section id="template-syntax" class="mb-16">
                <h2 class="text-4xl font-bold mb-4 pb-2">Template Syntax</h2>
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
                    <div class="p-6 border border-gray-300 rounded-lg">
                        <h4 class="text-base font-semibold mb-2">Text Binding</h4>
                        <pre class="bg-gray-900 text-gray-100 font-mono p-2 rounded text-sm mb-2"><code>{{user.name}}</code></pre>
                        <p class="text-sm doc-text-muted">Display reactive data</p>
                    </div>
                    
                    <div class="p-6 border border-gray-300 rounded-lg">
                        <h4 class="text-base font-semibold mb-2">Events</h4>
                        <pre class="bg-gray-900 text-gray-100 font-mono p-2 rounded text-sm mb-2"><code>@click="method"</code></pre>
                        <p class="text-sm doc-text-muted">Handle user events</p>
                    </div>
                    
                    <div class="p-6 border border-gray-300 rounded-lg">
                        <h4 class="text-base font-semibold mb-2">Conditional</h4>
                        <pre class="bg-gray-900 text-gray-100 font-mono p-2 rounded text-sm mb-2"><code>show-if="visible"</code></pre>
                        <p class="text-sm doc-text-muted">Show/hide elements</p>
                    </div>
                    
                    <div class="p-6 border border-gray-300 rounded-lg">
                        <h4 class="text-base font-semibold mb-2">Two-Way Binding</h4>
                        <pre class="bg-gray-900 text-gray-100 font-mono p-2 rounded text-sm mb-2"><code>value="{{name}}"</code></pre>
                        <p class="text-sm doc-text-muted">Sync input with data</p>
                    </div>
                </div>
            </section>
            
            <!-- Router -->
            <section id="router" class="mb-16">
                <h2 class="text-4xl font-bold mb-4 pb-2">Router Plugin</h2>
                <p class="mb-6 leading-relaxed">Built-in hash-based routing with dynamic parameters</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto"><code>routes: [
    { match: '/', component: 'view-home' },
    { match: '/user/:id', component: 'view-user' },
    { match: '/docs/*path', component: 'view-docs' }
]

// Access params in component
mounted() {
    console.log(this.data.params.id);
}</code></pre>
            </section>
            
            <!-- Store -->
            <section id="store" class="mb-16">
                <h2 class="text-4xl font-bold mb-4 pb-2">State Management</h2>
                <p class="mb-6 leading-relaxed">Built-in store with localStorage persistence</p>
                
                <pre class="bg-gray-900 text-gray-100 font-mono text-sm leading-relaxed m-0 p-6 rounded-lg overflow-x-auto mb-8"><code>// Set value
Beetiny.store.set('theme', 'dark');
Beetiny.store.set('user', { name: 'John' });

// Get value
const theme = Beetiny.store.get('theme');

// Delete value
Beetiny.store.del('theme');</code></pre>
                
                <div class="border-l-4 border-green-600 bg-gray-100 p-6">
                    <h4 class="mb-3 font-semibold">Features</h4>
                    <ul class="list-disc pl-6 m-0 doc-text-muted">
                        <li class="py-1">Automatic localStorage persistence</li>
                        <li class="py-1">Cross-tab synchronization</li>
                        <li class="py-1">Support for strings, booleans, and objects</li>
                        <li class="py-1">TTL support for expiring data</li>
                    </ul>
                </div>
            </section>
        </main>
    </div>
</template>

<script>
Beetiny.register({
    name: "view-documentation",
    
    data() {
        return {
            activeSection: 'overview'
        };
    },
    
    methods: {
        scrollToSection(event) {
            event.preventDefault();
            const section = event.target.getAttribute('data-section');
            const element = document.getElementById(section);
            
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                this.updateActiveLink(section);
            }
        },
        
        updateActiveLink(section) {
            // Remove active class from all links
            const links = this.querySelectorAll('.nav-link');
            links.forEach(link => {
                link.classList.remove('bg-blue-600');
                link.classList.remove('text-white');
                link.classList.remove('font-semibold');
            });
            
            // Add active class to current section
            const activeLink = this.querySelector(`[data-section="${section}"]`);
            if (activeLink) {
                activeLink.classList.add('bg-blue-600');
                activeLink.classList.add('text-white');
                activeLink.classList.add('font-semibold');
            }
            
            this.data.activeSection = section;
        },
        
        setupScrollSpy() {
            const sections = this.querySelectorAll('section[id]');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.updateActiveLink(entry.target.id);
                    }
                });
            }, {
                rootMargin: '-100px 0px -80% 0px'
            });
            
            sections.forEach(section => observer.observe(section));
        }
    },
    
    mounted() {
        // Setup scroll spy
        this.setupScrollSpy();
        
        // Check for hash in URL
        const hash = window.location.hash.split('#')[2];
        if (hash) {
            setTimeout(() => {
                const element = document.getElementById(hash);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                    this.updateActiveLink(hash);
                }
            }, 100);
        } else {
            this.updateActiveLink('overview');
        }
    }
});
</script>
