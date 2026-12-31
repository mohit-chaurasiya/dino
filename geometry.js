const getRandomIntegerInRange = (min, max) => {
  return Math.floor(Math.random() * (max - min) + min);
};

const checkCollisionRecs = (rec1, rec2) => {
  const left = rec1.x + rec1.width > rec2.x;
  const right = rec1.x < rec2.x + rec2.width;
  const up = rec1.y + rec1.height > rec2.y;
  const down = rec1.y < rec2.y + rec2.height;

  const collision = [down, left, right, up];

  return collision.every((direction) => direction);
};

const getDimension = (entity) => {
  const { width, height } = entity;
  const { x, y } = entity.pos.get();

  return { x, y, width, height };
};

module.exports = {
  getRandomIntegerInRange,
  checkCollisionRecs,
  getDimension,
};
