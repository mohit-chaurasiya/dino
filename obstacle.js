const r = require("raylib");
const { getRandomIntegerInRange, getDimension } = require("./geometry");
const { obstacle } = require("./config");
const { createVector } = require("./vector");

const create = (ground, height, width, pos) => {
  const y = ground.pointAbove(height);

  return {
    height,
    width,
    color: r.MAROON,
    pos: createVector(pos.x, y),
    velocity: createVector(2, 0),
  };
};

const drawCactus = (dimension, texture) => {
  r.DrawTexturePro(
    texture,
    { x: 1505, y: 220, width: 90, height: 200 },
    dimension,
    { x: 0, y: 0 },
    0,
    r.WHITE,
  );
};

const draw = (obstacles, texture) => {
  obstacles.forEach((obstacle) => {
    const dimension = getDimension(obstacle);
    drawCactus(dimension, texture);
  });
};

const removeOldObstacle = (obstacles) => {
  obstacles.shift();
};

const moveObstacle = (obstacle) => {
  const velocity = obstacle.velocity.get();
  const movement = createVector(-velocity.x, -velocity.y);
  obstacle.pos.add(movement);
};

const spawnObstacle = (obstacles, ground) => {
  const width = getRandomIntegerInRange(16, 48);
  const height = getRandomIntegerInRange(16, 48);
  const x = getRandomIntegerInRange(800, 850);
  const pos = { x };
  const newObstacle = create(ground, height, width, pos);

  obstacles.push(newObstacle);
};

const update = (obstacles, ground) => {
  obstacles.forEach((obstacle) => {
    moveObstacle(obstacle);
  });

  const lastObstaclePosX = obstacles.at(-1).pos.get().x;
  const firstObstaclePosX = obstacles.at(0).pos.get().x;

  if (lastObstaclePosX < 600) spawnObstacle(obstacles, ground);
  if (firstObstaclePosX < -50) removeOldObstacle(obstacles);
};

const makeObstacle = (ground, texture) => {
  const { height, width, pos } = obstacle;
  let obstacles = [create(ground, height, width, pos)];

  return {
    draw: function () {
      draw(obstacles, texture);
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

module.exports = { makeObstacle };
