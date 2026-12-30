const r = require("raylib");
const { getRandomIntegerInRange, getDimension } = require("./geometry");
const { obstacle } = require("./config");

const create = (ground, height, width, pos) => {
  const y = ground.pointAbove(height);
  pos.y = y;

  return {
    height,
    width,
    color: r.MAROON,
    pos,
    velocity: { x: 2, y: 0 },
  };
};

const draw = (obstacles) => {
  obstacles.forEach((obstacle) => {
    const dimension = getDimension(obstacle);
    r.DrawRectangleRec(dimension, obstacle.color);
  });
};

const removeOldObstacle = (obstacles) => {
  return obstacles.shift();
};

const moveObstacles = (obstacle) => {
  obstacle.pos.x -= obstacle.velocity.x;
};

const respawnObstacle = (obstacles, ground) => {
  const width = getRandomIntegerInRange(16, 48);
  const height = getRandomIntegerInRange(16, 48);
  const x = getRandomIntegerInRange(800, 850);
  const pos = { x };

  const obstacle = create(ground, height, width, pos);

  obstacles.push(obstacle);
};

const update = (obstacles, ground) => {
  obstacles.forEach((obstacle) => moveObstacles(obstacle));

  const lastObstaclePosX = obstacles.at(-1).pos.x;
  const firstObstaclePosX = obstacles.at(0).pos.x;

  if (lastObstaclePosX < 600) respawnObstacle(obstacles, ground);
  if (firstObstaclePosX < -50) removeOldObstacle(obstacles);
};

const createObstacle = (ground) => {
  const { height, width, pos } = obstacle;
  let obstacles = [create(ground, height, width, pos)];

  return {
    draw: function () {
      draw(obstacles);
    },

    update: function () {
      update(obstacles, ground);
    },

    reset: function () {
      pos.x = 810;
      obstacles = [create(ground, height, width, pos)];
    },

    get: function () {
      return obstacles;
    },
  };
};

module.exports = { createObstacle };
