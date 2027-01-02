const r = require("raylib");
const { checkCollisionRecs, getDimension } = require("./geometry");
const { dino } = require("./config");
const { createVector } = require("./vector");

const create = (ground) => {
  const { height, width, color, pos } = dino;
  const y = ground.pointAbove(height);

  return {
    color,
    width,
    height,
    isJumping: false,
    isCrouching: false,
    pos: createVector(pos.x, y),
    velocity: createVector(0, 0),
    jumpVelocity: createVector(0, -500),
  };
};

const hasObstacleCollided = (dino, obstacles) => {
  const dinoDimension = getDimension(dino);

  for (const obstacle of obstacles) {
    const obstacleDimension = getDimension(obstacle);
    if (checkCollisionRecs(dinoDimension, obstacleDimension)) return true;
  }

  return false;
};

const draw = (dino, texture, source) => {
  const dimension = getDimension(dino);
  const origin = { x: 0, y: 0 };

  r.DrawTexturePro(texture, source, dimension, origin, 0, r.WHITE);
};

const stand = (dino, ground) => {
  const { x } = dino.pos.get();
  if (dino.isJumping) return;

  dino.height = 48;
  dino.isCrouching = false;
  dino.pos = createVector(x, ground.pointAbove(dino.height));
};

const crouch = (dino, ground) => {
  const { x } = dino.pos.get();
  if (dino.isJumping) return;

  dino.height = 24;
  dino.isCrouching = true;
  dino.pos = createVector(x, ground.pointAbove(dino.height));
};

const reset = (dino) => {
  dino.height = 48;
  dino.isJumping = false;
  dino.velocity.copy();
  dino.pos.copy();
};

const jump = (dino) => {
  if (dino.isJumping) return;

  dino.isCrouching = false;
  dino.isJumping = true;
  dino.velocity.add(dino.jumpVelocity);
};

const update = (dino, ground, gravity, dt, animation) => {
  const { pos, velocity, isJumping, height } = dino;

  if (isJumping) velocity.add(gravity.scale(dt));
  pos.add(velocity.scale(dt));

  const { y } = pos.get();
  if (ground.isBelow(y + height)) reset(dino, ground);

  animation.timer += dt;

  if (animation.timer >= animation.interval) {
    animation.frame = 1 - animation.frame;
    animation.timer = 0;
  }
};

const makeDino = (ground, texture) => {
  const dino = create(ground);
  const animation = { frame: 0, timer: 0, interval: 0.12 };

  const sprites = {
    run: [
      { x: 39, y: 223, width: 200, height: 196 },
      { x: 278, y: 223, width: 200, height: 196 },
    ],
    jump: { x: 567, y: 174, width: 193, height: 199 },
    crouch: [
      { x: 820, y: 288, width: 211, height: 131 },
      { x: 1085, y: 309, width: 210, height: 110 },
    ],
  };

  return {
    draw: function () {
      let source = sprites.run[animation.frame];
      if (dino.isJumping) source = sprites.jump;
      if (dino.isCrouching) source = sprites.crouch[animation.frame];

      draw(dino, texture, source);
    },

    jump: function () {
      jump(dino);
    },
    crouch: function () {
      crouch(dino, ground);
    },
    stand: function () {
      stand(dino, ground);
    },
    update: function (gravity, dt) {
      update(dino, ground, gravity, dt, animation);
    },
    hasObstacleCollided: function (obstacles) {
      return hasObstacleCollided(dino, obstacles);
    },
    reset: function () {
      stand(dino, ground);
    },
  };
};

module.exports = { makeDino };
