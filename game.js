const r = require("raylib");
const { createGround } = require("./ground");
const { makeDino } = require("./dino");
const { createObstacle } = require("./obstacle");
const { makeGameStats } = require("./gameStates");

const initializeWindow = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
};

const restartGame = (dino, obstacle, gameState) => {
  dino.reset();
  obstacle.reset();
  gameState.reset();
};

const update = (dino, obstacle, gameState, gravity) => {
  const dt = r.GetFrameTime();
  const jumpKeys = [r.KEY_SPACE, r.KEY_UP, r.KEY_W];

  if (gameState.get().gameOver && r.IsKeyPressed(r.KEY_R))
    restartGame(dino, obstacle, gameState);

  if (gameState.get().gameOver) return;
  if (jumpKeys.some(r.IsKeyPressed)) dino.jump();

  dino.update(gravity, dt);
  obstacle.update();
  gameState.update(dino, obstacle, dt);
};

const draw = (dino, ground, obstacle, gameState) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  ground.draw();
  dino.draw();
  obstacle.draw();
  gameState.draw();

  r.EndDrawing();
};

const createGame = (screen) => {
  const GRAVITY = screen.gravity;

  const ground = createGround(screen);
  const gameState = makeGameStats(screen);
  const dino = makeDino(ground);
  const obstacle = createObstacle(ground);

  initializeWindow(screen);

  return {
    running: function () {
      return !r.WindowShouldClose();
    },
    update: function () {
      update(dino, obstacle, gameState, GRAVITY);
    },
    draw: function () {
      draw(dino, ground, obstacle, gameState);
    },
    teardown: function () {
      r.CloseWindow();
    },
  };
};

module.exports = { createGame };
