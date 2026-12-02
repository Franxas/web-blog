export class Player {

    constructor(p) {

        this.p = p;
        this.xpos = 0;
        this.ypos = 0;
        this.speed = 2;

        this.radius = 15;
    }

    getXpos() {
        return this.xpos;
    }

    getYpos() {
        return this.ypos;
    }

    update() {

        this.move();
        this.display();
    }

    move() {
        
        // WASD movement
        if (this.p.keyIsDown(87)) this.ypos -= this.speed; // W
        if (this.p.keyIsDown(83)) this.ypos += this.speed; // S
        if (this.p.keyIsDown(65)) this.xpos -= this.speed; // A
        if (this.p.keyIsDown(68)) this.xpos += this.speed; // D

                        // Keep player inside window
        this.xpos = this.p.constrain(
            this.xpos,
            0 + this.radius,
            this.p.width - this.radius
        );

        this.ypos = this.p.constrain(
            this.ypos,
            0 + this.radius,
            this.p.height - this.radius
        );

    }

    display() {

        this.p.noStroke();
        this.p.fill(255, 60, 60);
        this.p.circle(this.xpos, this.ypos, this.radius * 2);
    }

}