
import Components from '../core/components.js';

export default class MyElement extends Components {

    constructor() {

        super();

        // Création d'une racine fantôme
        var shadow = this.attachShadow({mode: 'open'});

        var wrapper = document.createElement('span');
        wrapper.setAttribute('class','wrapper');
        var style = document.createElement('style');

        style.textContent = '.wrapper { border: 1px solid #a00 }';

        shadow.appendChild(style);
        shadow.appendChild(wrapper);

        this.content = wrapper;

        // console.log(this.attributes());
    }

    attributes() {
        return ["qldskfjqsdklfj"];
    }

    render() {
        this.content.innerHTML = this.getAttribute("toto") || "default";
    }

    connectedCallback() {
        // console.log("connectedCallback");
        if (!this.rendered) {
            this.render();
            this.rendered = true;
        }
    }

    disconnectedCallback() {
        console.log("disconnectedCallback");
    }

    /*
    static get observedAttributes() {
        return [
            "toto"
        ];
    }

    attributeChangedCallback(name, oldValue, newValue) {

        // called when one of attributes listed above is modified
        console.log("attr -> ", name, ' -> ', oldValue, newValue);
        this.render();

        // Forward to main.
        this.update(name, oldValue, newValue);

    }*/

}

// let the browser know that <my-element> is served by our new class
customElements.define("my-element", MyElement);