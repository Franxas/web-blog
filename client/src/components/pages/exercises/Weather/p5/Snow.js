export class Snow{

  constructor(p, world, wind) {

    this.p = p;
    this.wind = wind;

    this.xpos = this.p.random() * this.p.width;;
    this.ypos = this.p.random() * this.p.height;
    this.size = (this.p.random() * 6) + 4;
    this.rdmxpos = 0;
    this.rdmypos = 0;
    this.xSeed = this.p.random(1000);
    this.ySeed = this.p.random(1000);
    this.xN = this.p.random(1000);
    this.yN = this.p.random(1000);
    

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

    Matter.World.add(world, this.body);
  }

  update() {

    this.rdmxpos = this.p.map(this.p.noise(this.xSeed, this.xN), 0, 1, -100, 100);
    this.rdmypos = this.p.map(this.p.noise(this.ySeed, this.yN), 0, 1, -100, 100);

    Matter.Body.applyForce(
      this.body,
      this.body.position,
      {
        x: this.wind.x * 0.4,
        y: 0.000005,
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

      this.p.push();
        this.p.noStroke();
        this.p.fill(255, 255, 255, 150);
        this.p.circle(
          currXPos,
          currYPos,
          this.size
        );
      this.p.pop();
  }
}