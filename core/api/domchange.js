export class DomChangeObserver {
    constructor({
        rootSelector = null,
        callback,
        debounceMs = 200,
        immediate = false, 
        moOptions = { childList: true, subtree: true, attributes: false, characterData: false }
    } = {}) {
        if (typeof callback !== "function") {
            throw new TypeError("callback must be a function");
        }

        this.rootSelector = rootSelector;
        this.callback = callback;
        this.debounceMs = debounceMs;
        this.immediate = immediate;
        this.moOptions = moOptions;

        this.latestMutations = [];
        this.observer = null;
        this.timer = null;
        this.hasCalledImmediate = false;
    }

    _debouncedTrigger() {
        if (this.immediate && !this.hasCalledImmediate) {
            this.hasCalledImmediate = true;
            const mutationsCopy = this.latestMutations.slice();
            this.latestMutations = [];
            try {
                this.callback(mutationsCopy);
            } catch (err) {
                console.error("Error in immediate DOM change callback:", err);
            }
        }

        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
            const mutationsCopy = this.latestMutations.slice();
            this.latestMutations = [];
            this.timer = null;
            this.hasCalledImmediate = false; 
            try {
                this.callback(mutationsCopy);
            } catch (err) {
                console.error("Error in debounced DOM change callback:", err);
            }
        }, this.debounceMs);
    }

    start() {
        const root = this.rootSelector
            ? document.querySelector(this.rootSelector)
            : document.body;

        if (!root) {
            throw new Error("Root element not found for selector: " + this.rootSelector);
        }

        this.observer = new MutationObserver((mutations) => {
            this.latestMutations.push(...mutations);
            this._debouncedTrigger();
        });

        this.observer.observe(root, this.moOptions);
    }

    stop() {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
        if (this.timer) {
            clearTimeout(this.timer);
            this.timer = null;
        }
        this.hasCalledImmediate = false;
    }
}
