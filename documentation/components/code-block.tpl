<template>
    <div class="my-6 rounded-lg overflow-hidden border doc-border">
        <div class="flex justify-between items-center px-4 py-3 doc-surface-alt border-b doc-border">
            <span class="text-sm font-medium doc-text uppercase">{{language}}</span>
            <button @click="copyCode" class="text-sm px-3 py-1 doc-surface border doc-border rounded cursor-pointer doc-text transition-all">
                {{copied ? 'Copied!' : 'Copy'}}
            </button>
        </div>
        <pre class="code-preview m-0 p-4 overflow-x-auto"><code>{{code}}</code></pre>
    </div>
</template>

<script>
Beetiny.register({
    name: "code-block",
    props: ["code", "language"],
    
    data() {
        return {
            code: this.code || '',
            language: this.language || 'javascript',
            copied: false
        };
    },
    
    methods: {
        copyCode() {
            navigator.clipboard.writeText(this.data.code).then(() => {
                this.data.copied = true;
                setTimeout(() => {
                    this.data.copied = false;
                }, 2000);
            });
        }
    }
});
</script>
