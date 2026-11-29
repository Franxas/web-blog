export class Rain {

    constructor(p, world, wind) {

        this.p = p;
        this.xpos = p.random() * p.width;
        this.ypos = p.random() * p.height;
        
        this.wind = wind;
        this.body = Matter.Bodies.circle(
            this.xpos,
            this.ypos,
            2,
            { 
                frictionAir: 0.2,
                collisionFilter: { mask: 0 }
            },
        );

        Matter.World.add(world, this.body);
    
    }

    update() {

        Matter.Body.applyForce(
            this.body,
            this.body.position,
            {
                x: this.wind.x,
                y: 0.0001
            }
        );

        let pos = this.body.position;

        if (pos.x < 0) {
            Matter.Body.setPosition(this.body, { x: this.p.width, y: pos.y });
        }
        if (pos.x > this.p.width) {
            Matter.Body.setPosition(this.body, { x: 0, y: pos.y });  
        } 
        if (pos.y < 0) {
            Matter.Body.setPosition(this.body, { x: pos.x, y: this.p.height });
        }
        if (pos.y > this.p.height) {
            Matter.Body.setPosition(this.body, { x: pos.x, y: 0 });
        }

        this.draw();
    }

    draw() {

        let currXPos = this.body.position.x;
        let currYPos = this.body.position.y;

        currXPos = (currXPos < 0) ? this.p.width : currXPos;
        currXPos = (currXPos > this.p.width) ? 0 : currXPos;
        currYPos = (currYPos < 0) ? this.p.height : currYPos;
        currYPos = (currYPos > this.p.height) ? 0 : currYPos;

        this.p.push();
            this.p.noStroke();
            this.p.fill(230);
            this.p.ellipse(
                currXPos,
                currYPos,
                1, 12
            )
        this.p.pop();
    }

}

        
