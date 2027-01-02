const r = require("raylib");
const { getRandomIntegerInRange, getDimension } = require("./geometry");
const { obstacle } = require("./config");
const { createVector } = require("./vector");

const create = (ground, height, width, pos) => {
  const y = ground.pointAbove(height);

  return {
    height,
    width,
    type: "cactus",
    color: r.MAROON,
    pos: createVector(pos.x, y),
    velocity: createVector(2, 0),
  };
};

const createBird = (ground, pos) => {
  const height = 40;
  const width = 60;
  const y = ground.pointAbove(height + 40);

  return {
    height,
    width,
    type: "bird",
    color: r.BLUE,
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

const drawBird = (dimension, texture, birdFrames, frame) => {
  r.DrawTexturePro(
    texture,
    birdFrames[frame],
    dimension,
    { x: 0, y: 0 },
    0,
    r.WHITE,
  );
};

const draw = (obstacles, texture, birdframes, frame) => {
  obstacles.forEach((obstacle) => {
    const dimension = getDimension(obstacle);

    if (obstacle.type === "bird") {
      drawBird(dimension, texture, birdframes, frame);
    } else {
      drawCactus(dimension, texture);
    }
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

  const shouldSpawnBird = getRandomIntegerInRange(1, 5) === 1;

  const newObstacle = shouldSpawnBird
    ? createBird(ground, pos)
    : create(ground, height, width, pos);

  obstacles.push(newObstacle);
};

const update = (obstacles, ground, animation) => {
  animation.timer++;

  if (animation.timer >= animation.interval) {
    animation.frame = (animation.frame + 1) % 2;
    animation.timer = 0;
  }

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
  const animation = { frame: 0, timer: 0, interval: 10 };
  let obstacles = [create(ground, height, width, pos)];

  const birdFrames = [
    { x: 1800, y: 253, width: 159, height: 86 },
    { x: 1970, y: 260, width: 159, height: 86 },
  ];

  return {
    draw: function () {
      draw(obstacles, texture, birdFrames, animation.frame);
    },
    update: function () {
      update(obstacles, ground, animation);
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
