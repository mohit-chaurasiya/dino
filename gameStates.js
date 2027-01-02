const r = require("raylib");

const drawGameOver = (height, width) => {
  r.DrawText("Game Over...", width / 2 - 100, height / 2 - 100, 36, r.GRAY);
  r.DrawText(`Press R to restart`, width / 2 - 100, height / 2, 24, r.GRAY);
};

const makeGameStats = (screen) => {
  const { height, width } = screen;
  let isGameOver = false;
  let score = 0;

  return {
    draw: function () {
      if (isGameOver) drawGameOver(height, width);
      r.DrawText(`Score: ${Math.floor(score)}`, 600, 100, 24, r.GRAY);
    },

    update: function (dino, obstacle, dt) {
      if (dino.hasObstacleCollided(obstacle.get())) isGameOver = true;
      score = score + dt;
    },

    reset: function () {
      isGameOver = false;
      score = 0;
    },

    get: function () {
      return { isGameOver };
    },
  };
};

module.exports = { makeGameStats };
