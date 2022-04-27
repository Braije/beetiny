/**
 * Merge params.
 * Merge 2 json together recursively.
 *
 * @param defaultJSON {object} - json with default values.
 * @param customJSON {object} - json with new values.
 * @param fnc {function} - Allow you to manage the return value.
 *
 * @returns {object}
 */

var merge = function (defaultJSON, customJSON, fnc) {

    var deep = 0;

    (function recursive (from, to) {
        for (var name in to) {
            if (to.hasOwnProperty(name)) {
                if (typeof to[name] === "object" && !Array.isArray(to[name]) && typeof from[name] === "object" && !Array.isArray(from[name])) {
                    deep++;
                    recursive(from[name], to[name]);
                }
                else {
                    from[name] = to[name];

                    /**
                     *  FILTER VALUE
                     *
                     *  name = properties name
                     *  to[k] = current value.
                     *  deep = use to manage duplicate name.
                     */

                    if (fnc) {
                        from[name] = fnc(name, to[name], deep);
                    }

                }

            }
        }
    }(defaultJSON, customJSON));

    return defaultJSON;

};