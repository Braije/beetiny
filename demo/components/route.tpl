<template>
    <div class="main">
        <topbar title="Dashboard"></topbar>
        <div>Crumbtrail here TODO</div>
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

        console.log("ROUTE INIT", window.local);

        this.container = this.elm.querySelector('.route');
        this.current = location.hash.split('/')[1] || window.local.route || this.attr.name  || "home";

        this.on('routeChange', e => {
            window.local.route = e.detail;
            this.store.set("toto", window.local);
        });

        // On any url change.
        this.on("popstate", () => {

            // #/toto/tutu => toto
            this.current = location.hash.split('/')[1];

            // <div class="route"></div>
            this.container.innerHTML = "";

            // home => <home>
            this.container.appendChild(document.createElement( this.current ));

            this.collect();

        });

        this.on('betinyEnd', () => {
            this.fire('routeChange', this.current);
        });

    },

    render: () => {

        if (this.container && this.current) {
            this.container.innerHTML = "";
            this.container.appendChild(document.createElement(this.current));
        }

    }

});
</script>
