<template>
    <route name="home"></route>
</template>

<!--
    OPTIONAL - SETUP ANY INITIAL PROCESS HERE
        - Initial config?
        - Store parameters?
        - Login and credentials?
        - etc...
-->
<script>
/**
 * USER LOGIC IMPLEMENTATION
 */

BETINY.register({

    init: () => {

        const encode = (str) => {
            return window.btoa(unescape(encodeURIComponent( str )));
        }

        const decode = (str) => {
            return decodeURIComponent(escape(window.atob( str )));
        }

        this.store.set("toto", { toto: "tutu" });
        this.store.set("boolean", false);
        this.store.set("boolean2", true);
        this.store.set("number1", 0);
        this.store.set("number2", 10);
        this.store.set("number3", 10.5);
        this.store.set("encode", encode('✓ à la mode'));
        this.store.set("decode", decode('4pyTIMOgIGxhIG1vZGU='));

        /**
         * LOCAL
         */

        window["local"] = {

            title: "Betiny is super :-)"

        };

    }

});
</script>