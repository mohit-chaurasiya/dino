const r = require("raylib");

const draw = (x, y, width) => r.DrawLine(x, y, width, y, r.BLACK);

const createGround = ({ width, height }) => {
  const y = height * 0.65;
  const x = 0;

  return {
    draw: function () {
      draw(x, y, width);
    },

    pointAbove: function (verticalPositon) {
      return y - verticalPositon;
    },

    isBelow: function (verticalPositon) {
      return y < verticalPositon;
    },
  };
};

module.exports = { createGround };
