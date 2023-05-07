<template>
    <p class="nav p-4 flex items-center select-none">
        <a href="#/home">Home</a> -
        <a href="#/page1">Page 1</a> -
        <a href="#/page2">Page 2</a> --
        <button 
            @click="mybutton(1, true, 'toto')" 
            :toto="waschange"
            type="button">Button</button>
    </p>
</template>
<style>
    .nav a {
        border: 1px solid #ccc;
        padding: 5px 10px;
        margin: 0 5px;
    }
</style>
<script>
BETINY.register({

    // Mount.
    init: () => {
    },

    // Render template.
    render: () => {
    }

});    
</script>