
    var Engine = Matter.Engine,
        Render = Matter.Render,
        Runner = Matter.Runner,
        Composite = Matter.Composite,
        Composites = Matter.Composites,
        Common = Matter.Common,
        MouseConstraint = Matter.MouseConstraint,
        Mouse = Matter.Mouse,
        Bodies = Matter.Bodies;

 var engine = Engine.create(),
        world = engine.world;


    var render = Render.create({
        element: document.body,
        engine: engine,
        options: {
            width: 800,
            height: 600,
            showAngleIndicator: true
        }
    });


    Render.run(render);


    Composite.add(world, [
        Bodies.rectangle(400, 600, 1200, 50.5, { isStatic: true, render: { fillStyle: '#060a19' } })
    ]);

 var stack = Composites.stack(10, 0, 10, 8, 10, 10, function(x, y) {
        return Bodies.circle(x, y, Common.random(15, 30), { restitution: 0.6, friction: 0.1 });
    });
    

  Composite.add(world, [
        stack
    ]);




const ballRa




function setup() {
  createCanvas(400, 400);
  
}

function draw() {
  background(220);
  Engine.update(engine, 10);
  printObjects();
}

function printObjects(){
  let balls = Composite.allBodies(world);
  console.log(balls);
  
  balls.forEach((ball) => {
    drawSphere(ball);
  });
}

function drawSphere(body){
  let pos = body.position || {x: 0, y: 0};
  ellipse(pos.x, pos.y, 10, 10);
}
