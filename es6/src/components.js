
class Components {

    constructor(cfg) {
        this.name = cfg.name || 'Polygon';
        this.dom = document.createElement('div');
    }

    data() {

        return {
            local: "toto"
        }

    }

    get area() {
        return this.calcArea(10, 20);
    }

    calcArea(a, b) {
        return a * b;
    }

    static distance(a, b) {
        return Math.hypot(a, b);
    }

}

export { Components as components };
