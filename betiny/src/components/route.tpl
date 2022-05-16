<template>
    <div class="main">
        <topbar title="Dashboard"></topbar>
        <div class="route"></div>
    </div>
</template>
<script>
/**
 * USER LOGIC IMPLEMENTATION
 * Any links contain "#/xxx/toto" => route = xxx = /path/to/components/xxx.tpl
 */

BETINY.register({

    init: () => {

        this.container = this.elm.querySelector('.route');
        this.current = this.attr.name || "Home";

        this.on("popstate", (() => {
            this.current = location.hash.split('/')[1];
            this.container.innerHTML = "";
            this.container.appendChild(document.createElement( this.current ));
            this.fire('routeChange', this.current);
            this.collect();
        }));

        this.on('betinyEnd', () => {
            this.fire('routeChange', this.current);
        });

    },

    render: () => {

        if (this.container && this.attr.name) {
            this.container.innerHTML = "";
            this.container.appendChild(document.createElement(this.attr.name));
        }

    }

});
</script>
