const r = require("raylib");
const { createGround } = require("./ground");
const { createDino } = require("./dino");
const { createObstacle } = require("./obstacle");
const { makeGameOver } = require("./gameOver");

const initializeWindow = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
};

const update = (dino, obstacle, gameOver, gravity) => {
  const dt = r.GetFrameTime();
  const isJumpRequested = [
    r.IsKeyPressed(r.KEY_SPACE),
    r.IsKeyPressed(r.KEY_UP),
    r.IsKeyPressed(r.KEY_W),
  ].some(Boolean);

  gameOver.update(dino, obstacle);

  if (gameOver.get()) return;
  if (isJumpRequested) dino.jump();

  dino.update(gravity, dt);
  obstacle.update();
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

const createGame = (options = {}) => {
  const screen = {
    width: options.width || 800,
    height: options.height || 700,
    fps: options.fps || 120,
    title: options.title || "Dino Game",
  };

  const GRAVITY = { x: 0, y: options.gravity || 1260 };

  const ground = createGround(screen);
  const gameOver = makeGameOver(screen);
  const dino = createDino(ground);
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
