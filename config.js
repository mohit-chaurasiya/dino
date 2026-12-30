const r = require("raylib");

const screen = {
  height: 700,
  width: 800,
  fps: 120,
  title: "Dino Game",
  gravity: { x: 0, y: 1260 },
};

const dino = {
  height: 48,
  width: 36,
  color: r.LIME,
  pos: { x: 60 },
};

const obstacle = {
  height: 48,
  width: 36,
  color: r.MAROON,
  pos: { x: 600 },
};

module.exports = {
  dino,
  screen,
  obstacle,
};
