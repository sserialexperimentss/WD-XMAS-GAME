window.onload = function () {
  const startButton = document.getElementById("start-button");
  const restartButton = document.getElementById("restart-button");
  const music = document.getElementById("background-music")
  music.volume = 0.3

  let game;

  startButton.addEventListener("click", startGame);
  restartButton.addEventListener("click", startGame);


  function startGame() {
    game = new Game()
    game.start()
  }


  function handleKeyDown(event) {
    if (!game || game.gameIsOver) return;

    if (event.key === 'ArrowLeft') {
      game.santa.directionX = -10
    }
    else if (event.key === 'ArrowRight') {
      game.santa.directionX = 10
    }
    else if (event.key === 'ArrowUp') {
      game.santa.directionY = -10
    }
    else if (event.key === 'ArrowDown') {
      game.santa.directionY = 10

    }
  }

  function handleKeyUp(event) {
    if (!game || game.gameIsOver) return;
    if (event.key === 'ArrowLeft') {
      game.santa.directionX = 0
    }
    else if (event.key === 'ArrowRight') {
      game.santa.directionX = 0
    }
    else if (event.key === 'ArrowUp') {
      game.santa.directionY = 0
    }
    else if (event.key === 'ArrowDown') {
      game.santa.directionY = 0

    }

  }
  window.addEventListener('keydown', (e) => handleKeyDown(e))
  window.addEventListener('keyup', (e) => handleKeyUp(e))
};
