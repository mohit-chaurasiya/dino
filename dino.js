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

const draw = (dino) => {
  const dimension = getDimension(dino);
  r.DrawRectangleRec(dimension, dino.color);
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

const update = (dino, ground, gravity, dt) => {
  const { pos, velocity, isJumping, height } = dino;

  if (isJumping) velocity.add(gravity.scale(dt));
  pos.add(velocity.scale(dt));

  const { y } = pos.get();
  if (ground.isBelow(y + height)) reset(dino, ground);
};

const makeDino = (ground) => {
  const dino = create(ground);

  return {
    draw: function () {
      draw(dino);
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
      update(dino, ground, gravity, dt);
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
