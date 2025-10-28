<template>
    <div class="min-h-[calc(100vh-73px)]">
        <section class="
            ui-hero-banner
            bg-gray-200 px-8 py-16 text-center
            bg-gradient-to-br from-blue-50 to-blue-100 px-8 py-16 text-center
        ">
            <div class="max-w-3xl mx-auto">
                <h1 class="text-5xl font-thin font-black mb-4 text-black">Beetiny Framework</h1>
                <p class="text-xl muted text-black mb-8">A lightweight, modern JavaScript framework with reactive data binding and component system</p>
                
                <div class="flex justify-center gap-4 mb-10 flex-wrap">
                    <div class="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow font-medium doc-text-muted">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                        </svg>
                        <span>Reactive</span>
                    </div>
                    <div class="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow font-medium doc-text-muted">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M12 6v6l4 2"/>
                        </svg>
                        <span>&lt;20KB</span>
                    </div>
                    <div class="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow font-medium doc-text-muted">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="16 18 22 12 16 6"/>
                            <polyline points="8 6 2 12 8 18"/>
                        </svg>
                        <span>No Build</span>
                    </div>
                </div>
                
                <div class="flex justify-center gap-4 flex-wrap">
                    <a href="#/get-started" class="px-8 py-3 rounded-lg font-semibold bg-blue-600 text-white cursor-pointer transition-all hover:-translate-y-0.5 shadow-lg">
                        Get Started
                    </a>
                    <a href="#/documentation" class="px-8 py-3 rounded-lg font-semibold bg-white text-blue-600 border-1 border-gray-300 cursor-pointer transition-all hover:-translate-y-0.5">
                        Documentation
                    </a>
                </div>
            </div>
        </section>
        
        <section class="px-8 py-16">
            <div class="max-w-6xl mx-auto">
                <h2 class="text-4xl font-bold text-center mb-12 doc-text">Why Beetiny?</h2>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div class="p-8 rounded-xl border doc-border doc-surface transition-all hover:-translate-y-1 shadow">
                        <h3 class="text-xl font-semibold mb-3 doc-text">Reactive System</h3>
                        <p class="doc-text-muted leading-relaxed">Deep reactive proxies with automatic UI updates. Change data and see instant results without manual DOM manipulation.</p>
                    </div>
                    
                    <div class="p-8 rounded-xl border doc-border doc-surface transition-all hover:-translate-y-1 shadow">
                        <h3 class="text-xl font-semibold mb-3 doc-text">Web Components</h3>
                        <p class="doc-text-muted leading-relaxed">Built on native Web Components API. Create reusable components with lifecycle hooks and props support.</p>
                    </div>
                    
                    <div class="p-8 rounded-xl border doc-border doc-surface transition-all hover:-translate-y-1 shadow">
                        <h3 class="text-xl font-semibold mb-3 doc-text">Built-in Router</h3>
                        <p class="doc-text-muted leading-relaxed">Hash-based client-side routing with dynamic parameters and wildcard support. No external dependencies needed.</p>
                    </div>
                    
                    <div class="p-8 rounded-xl border doc-border doc-surface transition-all hover:-translate-y-1 shadow">
                        <h3 class="text-xl font-semibold mb-3 doc-text">Minimal API</h3>
                        <p class="doc-text-muted leading-relaxed">Only 3 public methods: init, register, and info. Simple to learn, powerful to use.</p>
                    </div>
                    
                    <div class="p-8 rounded-xl border doc-border doc-surface transition-all hover:-translate-y-1 shadow">
                        <h3 class="text-xl font-semibold mb-3 doc-text">Lightweight</h3>
                        <p class="doc-text-muted leading-relaxed">Less than 20KB total size. No build step required. Just include and start coding.</p>
                    </div>
                    
                    <div class="p-8 rounded-xl border doc-border doc-surface transition-all hover:-translate-y-1 shadow">
                        <h3 class="text-xl font-semibold mb-3 doc-text">Template Syntax</h3>
                        <p class="doc-text-muted leading-relaxed">Intuitive template syntax with text binding, event handlers, and conditional rendering.</p>
                    </div>
                </div>
            </div>
        </section>
        
        <section class="bg-gradient-to-br from-blue-600 to-purple-600 px-8 py-16 text-center">
            <div class="max-w-2xl mx-auto">
                <h2 class="text-4xl font-bold text-white mb-4">Ready to get started?</h2>
                <p class="text-xl mb-8 text-white text-opacity-90">Build modern web applications with Beetiny's simple yet powerful API</p>
                <a href="#/get-started" class="inline-block px-10 py-4 text-lg font-semibold bg-white text-blue-600 rounded-lg cursor-pointer transition-all hover:-translate-y-0.5 shadow-lg">Get Started Now</a>
            </div>
        </section>
    </div>
</template>

<script>
Beetiny.register({
    name: "view-home",
    
    data() {
        return {};
    }
});
</script>
