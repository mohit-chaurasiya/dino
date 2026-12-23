const getRandomIntegerInRange = (min, max) => {
  return Math.random() * (max - min) + min;
};
const checkCollisionRecs = (rec1, rec2) => {
  const isTouchingLeft = rec1.x + rec1.width >= rec2.x;
  const isTouchingRight = rec1.x <= rec2.x + rec2.width;
  const isTouchingUp = rec1.y + rec1.height >= rec2.y;
  const isTouchingDown = rec1.y <= rec2.y + rec2.height;

  return isTouchingDown && isTouchingUp && isTouchingLeft && isTouchingRight;
};

const getDimension = (entity) => {
  const { pos, width, height } = entity;
  const { x, y } = pos;

  return { x, y, width, height };
};

module.exports = {
  getRandomIntegerInRange,
  checkCollisionRecs,
  getDimension,
};
