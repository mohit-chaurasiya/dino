const { screen } = require("./config");
const { createGame } = require("./game");

const main = () => {
  const game = createGame(screen);

  while (game.running()) {
    game.update();
    game.draw();
  }

  game.teardown();
};

main();
