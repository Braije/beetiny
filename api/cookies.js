/**
 * COOKIE
 * Basic cookie set/get
 */

var cookie = {

    /**
     * SET COOKIE
     * {
     *   name: mandatory
     *   value: mandatory
     *   days: null
     *   path: "/"
     *   domain: location.host
     * }
     * @param params
     */

    set: function (params) {

        // Default.
        params = merge({
            name: "",
            value: false,
            days: false,
            path: "/",
            domain: this.getDomain(true),
            date: new Date(),
            expires: ""
        }, params);

        if (params.days) {
            params.date.setTime(params.date.getTime() + (params.days * 24 * 60 * 60 * 1000));
            params.expires = "; expires=" + params.date.toUTCString();
        }

        // Create cookie.
        document.cookie = params.name + "=" + params.value + params.expires + "; path=" + params.path + "; domain=" + params.domain;

    },

    /**
     * Checks if a cookie exists.
     *
     * @param {string} name
     *
     * @returns {Boolean}
     */

    exists: function (name) {
        return this.get(name) !== false;
    },

    /**
     * Return the cookie value or false.
     * @param name
     * @returns {*}
     */

    get: function (name) {
        var nameEQ = name + "=", ca = document.cookie.split(';');
        for (var i = 0; i < ca.length; i++) {
            var cook = ca[i];
            while (cook.charAt(0) === ' ') {
                cook = cook.substring(1, cook.length);
            }
            if (cook.indexOf(nameEQ) === 0) {
                return cook.substring(nameEQ.length, cook.length);
            }
        }

        return false;
    },

    /**
     * Remove cookie by name.
     * @param name
     */

    remove: function (name) {
        this.set({
            name: name,
            days: -1
        });
    }

};