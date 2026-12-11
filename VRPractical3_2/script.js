let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, car, house, ufos = [], snowman;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  car = document.getElementById("car");
  car.x = 0;
  car.dx = 0.1;
  car.setAttribute("rotation", {x:0, y:-90, z:0});
  car.addEventListener("click", function(){
    car.drive = true;
  })
  house = document.getElementById("house");
  house.y = 0;
  house.dy = 0.05;
  house.addEventListener("click", function(){
    house.demolish = true;
  })
  for(let i = 0; i<500;i++){
    let ufo = new Ufo(rnd(-50, 50), 50, rnd(-50, 50));
    ufos.push(ufo);
  }
  snowman = new Snowman(5, 0.5, -5);

      
  loop();
})

function loop(){
  if(car.drive){
    car.x += car.dx;
    car.setAttribute("position", {x:car.x, y:0.5, z:0});
  }

  if(house.demolish){
    house.y -= house.dy;
    house.setAttribute("position",{x:0, y:house.y, z:-12});
  }

  for(let ufo of ufos){
    ufo.update();
  }

  snowman.update();
    
  window.requestAnimationFrame(loop);
}