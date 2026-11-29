export class Particle{

    constructor(p, world, wind) {
    
        this.p = p;
        this.world = world;
        this.wind = wind;
        this.xpos = p.random() * p.width;;
        this.ypos = p.random() * p.height;
        this.size = 2;
        this.color = [255, 255, 255];
        this.rdmxpos = 0;
        this.rdmypos = 0;
        this.xSeed = p.random(1000);
        this.ySeed = p.random(1000);
        this.xN = p.random(1000);
        this.yN = p.random(1000);

        let type = p.random();

        if (type < 0.03) {
            this.size = 5;
            this.color = [100, 150, 100];
        }

        if (type > 0.03 && type < 0.2) {
            this.size = 1.5;
            this.color = [0, 0, 0];
        }

        this.body = Matter.Bodies.circle(
            this.xpos,
            this.ypos,
            2,
            { 
                frictionAir: 0.05,
                collisionFilter: {
                    mask: 0
                }
            }
        );

        Matter.World.add(this.world, this.body);
    }

    update() {

        this.rdmxpos = this.p.map(this.p.noise(this.xSeed, this.xN), 0, 1, -100, 100);
        this.rdmypos = this.p.map(this.p.noise(this.ySeed, this.yN), 0, 1, -100, 100);

        Matter.Body.applyForce(
            this.body,
            this.body.position,
            this.wind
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
        
        this.xN += 0.005;
        this.yN += 0.005;
        
        this.display();
    }

    display() {

        let currXPos = this.body.position.x + this.rdmxpos;
        let currYPos = this.body.position.y + this.rdmypos;

        if (currXPos < 0) {
            currXPos += this.p.width;
        }
        if (currXPos > this.p.width) {
            currXPos -= this.p.width;
        }
        if (currYPos < 0) {
            currYPos += this.p.height;
        }
        if (currYPos > this.p.height) {
            currYPos -= this.p.height;
        }

        this.p.noStroke();
        this.p.fill(this.color[0], this.color[1], this.color[2]);

        this.p.circle(
            currXPos,
            currYPos,
            this.size
        );
    }
}
