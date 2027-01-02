const r = require("raylib");
const { makeGround } = require("./ground");
const { makeDino } = require("./dino");
const { makeObstacle } = require("./obstacle");
const { makeGameStats } = require("./gameStates");
const { createVector } = require("./vector");

const initializeWindow = (screen) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
};

const loadTexture = () => {
  return r.LoadTexture("./assests/dino.png");
};

const restartGame = (dino, obstacle, gameState) => {
  dino.reset();
  obstacle.reset();
  gameState.reset();
};

const update = (dino, obstacle, gameState, gravity) => {
  const dt = r.GetFrameTime();
  const jumpKeys = [r.KEY_SPACE, r.KEY_UP, r.KEY_W];

  if (gameState.get().isGameOver && r.IsKeyPressed(r.KEY_R))
    restartGame(dino, obstacle, gameState);

  if (gameState.get().isGameOver) return;
  if (jumpKeys.some(r.IsKeyPressed)) dino.jump();
  if (r.IsKeyPressed(r.KEY_DOWN)) dino.crouch();
  if (r.IsKeyReleased(r.KEY_DOWN)) dino.stand();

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
  const { gravity } = screen;
  const GRAVITY = createVector(gravity.x, gravity.y);

  initializeWindow(screen);

  const texture = loadTexture();
  const ground = makeGround(screen, texture);
  const dino = makeDino(ground, texture);
  const gameState = makeGameStats(screen);
  const obstacle = makeObstacle(ground, texture);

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
