const createVector = (initialX, initialY) => {
  let x = initialX;
  let y = initialY;

  return {
    get: function () {
      return { x, y };
    },

    add: function (vec) {
      const other = vec.get();
      x += other.x;
      y += other.y;
    },

    scale: function (factor) {
      return createVector(x * factor, y * factor);
    },
    copy: function () {
      x = initialX;
      y = initialY;
    },
  };
};

module.exports = { createVector };
