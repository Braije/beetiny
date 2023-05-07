<script>

    /**
     *
     * @param str
     * @returns {string}
     * @private
     */

    const _encode = str => {
        return window.btoa(unescape(encodeURIComponent(str)));
    };

    /**
     *
     * @param str
     * @returns {string}
     * @private
     */

    const _decode = str => {
        return decodeURIComponent(escape(window.atob(str)));
    };

    /**
     *
     * @param str
     * @returns {string}
     * @private
     */

    const _name = str => {
        return "betiny_" + str;
    };

    /**
     *
     * @type {{set: _store.set, get: (function(*): any), remove: _store.remove}}
     * @private
     */

    const _store = {
        set: (name, value) => {
            localStorage.setItem(_name(name), _encode(JSON.stringify(value)));
        },
        get: (name) => {
            let res = localStorage.getItem(_name(name)) || null;
            return (res === null) ? {} : JSON.parse( _decode(res) );
        },
        remove: (name) => {
            localStorage.removeItem(_name(name));
        }
    };

    /**
     * TODO: New approach
     *
     * @param name
     */

    const store = name => {

        this.name = "betiny_" + name;

        return {
            set: (deep) => {
                localStorage.setItem(this.name, _encode(JSON.stringify(deep)));
            },
            get: (deep) => {

                let res = localStorage.getItem(this.name) || null;

                if (res === null) {
                    return {};
                }

                let obj = JSON.parse( _decode(res) );

                if (deep) {
                    return deep.split('.').reduce((n, v) => {
                        return n[v];
                    }, obj);
                }

                return obj;

            },
            remove: () => {
                localStorage.removeItem(this.name);
            }
        };

    };

    /**
     * REGISTER METHODS
     */

    BETINY.extend({
        store: _store,
        encode: _encode,
        decode: _decode
    });

    /**
     * APPLY TAG
     */

    BETINY.register({

        init: () => {
            let current = this.attr.data || "betiny";
            window.local = this.store.get(current) || {};
            //console.log("plugins - storage", window.local);
        }

    })

</script>