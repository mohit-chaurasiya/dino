const r = require("raylib");
const { getRandomIntegerInRange, getDimension } = require("./geometry");

const create = (ground, height, width, x) => {
  const y = ground.pointAbove(height);

  return {
    height,
    width,
    color: r.MAROON,
    pos: { x, y },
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

  const obstacle = create(ground, height, width, x);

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
  const height = 48;
  const width = 24;
  const x = 600;

  const obstacle = create(ground, height, width, x);
  const obstacles = [obstacle];

  return {
    draw: function () {
      draw(obstacles);
    },

    update: function () {
      update(obstacles, ground);
    },

    get: function () {
      return [...obstacles];
    },
  };
};

module.exports = { createObstacle };
