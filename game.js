const r = require("raylib");
const { createGround } = require("./ground");
const { makeDino } = require("./dino");
const { createObstacle } = require("./obstacle");
const { makeGameOver } = require("./gameOver");

const initializeWindow = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
};

const update = (dino, obstacle, gameOver, gravity) => {
  const dt = r.GetFrameTime();
  const jumpKeys = [r.KEY_SPACE, r.KEY_UP, r.KEY_W];

  if (gameOver.get()) return;
  if (jumpKeys.some(r.IsKeyPressed)) dino.jump();

  dino.update(gravity, dt);
  obstacle.update();
  gameOver.update(dino, obstacle);
};

const draw = (dino, ground, obstacle, gameOver) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  ground.draw();
  dino.draw();
  obstacle.draw();
  if (gameOver.get()) gameOver.draw();

  r.EndDrawing();
};

const createGame = (screen) => {
  const GRAVITY = screen.gravity;

  const ground = createGround(screen);
  const gameOver = makeGameOver(screen);
  const dino = makeDino(ground);
  const obstacle = createObstacle(ground);

  initializeWindow(screen);

  return {
    running: function () {
      return !r.WindowShouldClose();
    },
    update: function () {
      update(dino, obstacle, gameOver, GRAVITY);
    },
    draw: function () {
      draw(dino, ground, obstacle, gameOver);
    },
    teardown: function () {
      r.CloseWindow();
    },
  };
};

module.exports = { createGame };
