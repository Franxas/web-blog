export class HTMLElement {

    constructor(p, elm) {

        this.p = p;
        this.htmlElm = elm;
    }

    display() {

        this.p.rect(
            this.htmlElm.getBoundingClientRect().x,
            this.htmlElm.getBoundingClientRect().y,
            this.htmlElm.getBoundingClientRect().width,
            this.htmlElm.getBoundingClientRect().height
        )
    }


}