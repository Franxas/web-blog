
export class Cloud {

  constructor(p, world, wind, rain, snow) {
    
    this.p = p;
    this.world = world;
    this.wind = wind;

    // rain valkue from 0 to 25
    // snow valkue from 0 to 2.5
    if (rain > 0) {
      this.color = p.map(rain, 0, 20, 230, 150, true);
    } else if (snow > 0) {
      this.color = p.map(rain, 0, 2.5, 230, 150, true);
    } else {
      this.color = 255;
    }

    this.xpos = this.p.random() * this.p.width;
    this.ypos = this.p.random() * this.p.height;
    this.sections = [];
    this.assembleSections();

    this.body = Matter.Bodies.circle(
      this.xpos,
      this.ypos,
      2,
      { 
        frictionAir: 0.7,
        collisionFilter: {
          mask: 0
        }
      },
    );

    Matter.World.add(world, this.body);
  }

  assembleSections() {

    let radiusX;
    let radiusY;
    
    for (let i = 0; i < 20; i++) {
      
      radiusX = (this.p.random() * 150) + 50;
      radiusY = (this.p.random() * 50) + 10;
      radiusX = radiusX - (radiusX / 2);
      radiusY = radiusY - (radiusY / 2);

      this.sections.push(this.assembleParts(radiusX, radiusY));
      
    }


    this.assembleParts();
  }

  assembleParts(x, y) {

    let parts = [];
    let radiusX;
    let radiusY;

    // Ellipse dimensions
    radiusX = (this.p.random() * 10) + 5;
    radiusY = (this.p.random() * 10) + 5;;

    for (let i = 0; i < 90; i++) {

      let angle = this.p.random(this.p.TWO_PI);
      let radius = this.p.sqrt(this.p.random());

      parts.push({
        x: x + this.p.cos(angle) * radius * radiusX,
        y: y + this.p.sin(angle) * radius * radiusY
      });

    }

    return parts;
  }

  update() {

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

    this.draw();
  }

  draw() {

    this.p.push();
      this.p.noStroke();
      this.p.fill(this.color, this.color, this.color, 8);
      this.sections.map(s => {
        s.map(p => {

          let currXPos = this.body.position.x + p.x;
          let currYPos = this.body.position.y + p.y;
      
          if (currXPos < 0) currXPos += this.p.width;
          if (currXPos > this.p.width) currXPos -= this.p.width;
          
          if (currYPos < 0) currYPos += this.p.height;
          if (currYPos > this.p.height) currYPos -= this.p.height;
          
          this.p.circle(
            currXPos,
            currYPos,
            8
          );
        })
      })
    this.p.pop();
    
  }
}
