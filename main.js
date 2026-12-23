const { createGame } = require("./game");

const main = () => {
  const game = createGame();

  while (game.running()) {
    game.update();
    game.draw();
  }

  game.teardown();
};

main();
