export default class Components extends HTMLElement {

    constructor() {

        super();

        this.toto = () => {
            return "ùqldskfqmdslkfjqdslkfj";
        }

        this.constructor.observedAttributes.push("tutu");

        console.log( this.attributes() , this.constructor.observedAttributes);
    }

    /**
     * MOUNT
     * browser calls this method when the element is added to the document
     * this.InnerHTML element not available directly !!!!!
     */

    connectedCallback() {
        console.log("mount from components");
    }

    /**
     * UNMOUNT
     * browser calls this method when the element is removed from the document.
     * It work also when parent dom is remove.
     */

    disconnectedCallback() {
        console.log("unmount from components");
    }

    /**
     * OBSERVER
     * array of attribute names to monitor for changes
     */

    static get observedAttributes() {
        return [
            ":local",
            "@click"
        ];
    }

    /**
     * EMITTER
     *
     * @param name
     * @param oldValue
     * @param newValue
     */

    attributeChangedCallback(name, oldValue, newValue) {
        console.log("attributeChangedCallback from components");
    }

    /**
     * CUSTOM ?
     */

    update (name, oldValue, newValue) {
        console.log("MAIN attr -> ", name, ' -> ', oldValue, newValue);
    }


}