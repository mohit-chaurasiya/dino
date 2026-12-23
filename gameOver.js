const r = require("raylib");

const makeGameOver = (screen) => {
  const { height, width } = screen;
  let isGameOver = false;

  return {
    draw: function () {
      r.DrawText("Game Over...", width / 2 - 50, height / 2, 36, r.GRAY);
    },
    update: function (dino, obstacle) {
      if (dino.hasObstacleCollided(obstacle.get())) isGameOver = true;
    },
    get: function () {
      return isGameOver;
    },
  };
};

module.exports = { makeGameOver };
