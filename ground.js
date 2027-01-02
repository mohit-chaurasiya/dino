const r = require("raylib");

const draw = (x, y, width, groundHeight, texture) => {
  r.DrawTexturePro(
    texture,
    { x: 80, y: 540, width: 1919, height: 110 },
    { x, y, width, height: groundHeight },
    { x: 0, y: 0 },
    0,
    r.WHITE,
  );
};

const makeGround = ({ width, height }, texture) => {
  const x = 0;
  const y = height * 0.65;
  const groundHeight = 30;

  return {
    draw: function () {
      draw(x, y, width, groundHeight, texture);
    },

    pointAbove: function (verticalPositon) {
      return y - verticalPositon;
    },

    isBelow: function (verticalPositon) {
      return y < verticalPositon;
    },
  };
};

module.exports = { makeGround };
