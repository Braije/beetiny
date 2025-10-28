<template>
    <button @click="toggleTheme" class="flex items-center justify-center p-2 rounded-lg border doc-border doc-surface cursor-pointer transition-all" title="Toggle theme">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="doc-text" show-if="theme === 'light'">
            <path d="M12 17.5C14.7614 17.5 17 15.2614 17 12.5C17 9.73858 14.7614 7.5 12 7.5C9.23858 7.5 7 9.73858 7 12.5C7 15.2614 9.23858 17.5 12 17.5Z"/>
            <path d="M12 1.5V4.5M12 20.5V23.5M4.22 4.72L6.34 6.84M17.66 17.16L19.78 19.28M1.5 12.5H4.5M19.5 12.5H22.5M4.22 20.28L6.34 18.16M17.66 7.84L19.78 5.72" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" class="doc-text" show-if="theme === 'dark'">
            <path d="M21.5 14.5C20.9 14.7 20.2 14.8 19.5 14.8C15.9 14.8 13 11.9 13 8.3C13 7.6 13.1 6.9 13.3 6.2C9.8 6.9 7 10 7 13.8C7 18 10.5 21.5 14.7 21.5C18.5 21.5 21.6 18.7 22.3 15.2C22.1 15.3 21.8 15.4 21.5 14.5Z"/>
        </svg>
    </button>
</template>

<script>
Beetiny.register({
    name: "theme-toggle",
    
    data() {
        return {
            theme: this.$data.theme
        };
    },
    
    methods: {
        toggleTheme() {
            const newTheme = this.data.theme === 'light' ? 'dark' : 'light';
            this.data.theme = newTheme;
            this.$data.theme = newTheme;
            
            document.body.setAttribute('data-theme', newTheme);
            document.body.className = `theme-${newTheme}`;
            
            this.$store.set('theme', newTheme);
        }
    },
    
    mounted() {
        const savedTheme = this.$store.get('theme') || 'light';
        this.data.theme = savedTheme;
        this.$data.theme = savedTheme;
        document.body.setAttribute('data-theme', savedTheme);
        document.body.className = `theme-${savedTheme}`;
    }
});
</script>
