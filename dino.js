const r = require("raylib");
const { checkCollisionRecs, getDimension } = require("./geometry");
const { dino } = require("./config");

const create = (ground) => {
  const { height, width, color, pos } = dino;
  const y = ground.pointAbove(height);
  pos.y = y;

  return {
    pos,
    color,
    width,
    height,
    isJumping: false,
    velocity: { x: 0, y: 0 },
    jumpVelocity: { x: 0, y: -500 },
  };
};

const hasObstacleCollided = (dino, obsatcles) => {
  const dinoDimension = getDimension(dino);

  for (const obstacle of obsatcles) {
    const obstacleDimension = getDimension(obstacle);
    if (checkCollisionRecs(dinoDimension, obstacleDimension)) return true;
  }

  return false;
};

const draw = (dino) => {
  const dimension = getDimension(dino);
  r.DrawRectangleRec(dimension, dino.color);
};

const reset = (dino, ground) => {
  const { pos, height } = dino;
  dino.velocity = { x: 0, y: 0 };
  pos.y = ground.pointAbove(height);
  dino.isJumping = false;
};

const jump = (dino) => {
  const { velocity, jumpVelocity } = dino;
  if (dino.isJumping) return;

  dino.isJumping = true;
  velocity.x += jumpVelocity.x;
  velocity.y += jumpVelocity.y;
};

const updateVelocity = (velocity, gravity, dt) => {
  velocity.x += gravity.x * dt;
  velocity.y += gravity.y * dt;
};

const updatePosition = (pos, velocity, dt) => {
  pos.x += velocity.x * dt;
  pos.y += velocity.y * dt;
};

const update = (dino, ground, gravity, dt) => {
  const { velocity, pos, height } = dino;

  if (dino.isJumping) updateVelocity(velocity, gravity, dt);

  updatePosition(pos, velocity, dt);

  if (ground.isBelow(pos.y + height)) reset(dino, ground);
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
    update: function (gravity, dt) {
      update(dino, ground, gravity, dt);
    },
    hasObstacleCollided: function (obsatcles) {
      return hasObstacleCollided(dino, obsatcles);
    },
    reset: function () {
      reset(dino, ground);
    },
  };
};

module.exports = {
  makeDino,
};
