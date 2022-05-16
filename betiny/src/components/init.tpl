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

        /**
         * STORE
         *
         * @param name
         * @returns {{set: set, get: get}}
         */

        window.store = name => {

            return {
                set: () => {

                },
                get: () => {

                }
            }

        };

        /**
         * LOCAL
         */

        window["local"] = {

            title: "Betiny is super :-)"

        };

    }

});
</script>