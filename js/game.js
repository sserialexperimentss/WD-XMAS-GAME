class Game {
    constructor() {
        this.startScreen = document.getElementById('game-intro');
        this.gameContainer = document.getElementById('game-container');
        this.gameScreen = document.getElementById('game-screen');
        this.gameEndScreen = document.getElementById('Game-over');
        this.scoreDisplay = document.getElementById('score');
        this.livesDisplay = document.getElementById('lives');
        this.finalScoreDisplay = document.getElementById('final-score');

        this.santa = new Santa(
            this.gameScreen,
            200,
            450,
            100,
            150,
            './images/christmas-quest-santa-run.gif'
        );

        this.height = 1000;
        this.width = 1000;

        this.obstacles = [];
        this.heart = [];

        this.score = 0;
        this.lives = 3;
        this.gameIsOver = false;

        this.gameIntervalId = null;
        this.scoreIntervalId = null;
        this.heartIntervalId = null;

        this.gameLoopFrequency = Math.round(1000 / 60);

        this.maxObstacles = 1;
        this.secondsPlayed = 0;
        this.spawnObstacles = 1;

        this.hitSound = new Audio("./sound/hit-splat.wav");
        this.gameOverSound = new Audio("./sound/santa-ho-ho-ho.wav");
        this.heartSound = new Audio("./sound/hit-bells.wav");
    }

    start() {
        this.gameScreen.style.height = `${this.height}px`;
        this.gameScreen.style.width = `${this.width}px`;

        this.startScreen.style.display = 'none';
        this.gameScreen.style.display = 'block';
        this.gameEndScreen.style.display = 'none';
        this.gameContainer.style.display = 'block';

        this.scoreDisplay.textContent = this.score;
        this.livesDisplay.textContent = this.lives;

        document.body.style.overflow = "hidden";

        // Start the game loop
        this.gameIntervalId = setInterval(() => {
            this.gameLoop();
        }, this.gameLoopFrequency);

        // Increase score and obstacles
        this.scoreIntervalId = setInterval(() => {
            this.secondsPlayed++;
            this.score++;

            this.scoreDisplay.textContent = this.score;

            if (this.secondsPlayed % 5 === 0 &&
                this.maxObstacles < 60) {

                this.maxObstacles = Math.min(
                    this.maxObstacles + 4, 60
                );

                this.spawnObstacles += 2;
            }

        }, 1000);

        // Generate hearts randomly
        this.heartIntervalId = setInterval(() => {
            if (Math.random() < 0.5) {
                this.heart.push(new Heart(this.gameScreen));
            }
        }, 5000);
    }

    gameLoop() {
        this.update();

        if (this.gameIsOver) {
            clearInterval(this.gameIntervalId);
        }
    }

    update() {
        this.santa.move();

        // Move hearts and check collisions
        for (let i = this.heart.length - 1; i >= 0; i--) {

            const heart = this.heart[i];

            heart.move();

            // Santa collects a heart
            if (this.santa.didCollide(heart)) {

                // Increase life
                this.lives++;

                // Update lives display
                this.livesDisplay.textContent = this.lives;
                 
               // Play heart collection sound
                
                this.heartSound.play();

                // Remove collected heart
                heart.element.remove();
                this.heart.splice(i, 1);

            } else if (heart.top > this.height) {

                // Remove heart outside the screen
                heart.element.remove();
                this.heart.splice(i, 1);
            }
        }

        // Move obstacles and check collisions
        for (let i = 0; i < this.obstacles.length; i++) {

            const obstacle = this.obstacles[i];

            obstacle.move();

            // Santa hits an obstacle
            if (this.santa.didCollide(obstacle)) {

                obstacle.element.remove();
                this.obstacles.splice(i, 1);

                // Reduce life
                this.lives--;

                this.livesDisplay.textContent = this.lives;

                // Play hit sound
               
                this.hitSound.play();

                // Check game over
                if (this.lives <= 0) {
                    this.endGame();
                    return;
                }

                i--;

            } else if (obstacle.top > this.height) {

                // Increase score
                this.score++;
                this.scoreDisplay.textContent = this.score;

                // Remove obstacle outside the screen
                obstacle.element.remove();
                this.obstacles.splice(i, 1);

                i--;
            }
        }

        // Generate random obstacles
        let randomNumber = Math.random() * 100;

        if (
            randomNumber < this.spawnObstacles &&
            this.obstacles.length < this.maxObstacles
        ) {
            this.obstacles.push(new Obstacle(this.gameScreen));
        }
    }

    endGame() {

        // Stop all intervals
        clearInterval(this.gameIntervalId);
        clearInterval(this.scoreIntervalId);
        clearInterval(this.heartIntervalId);

        // Remove Santa
        this.santa.element.remove();

        // Remove all obstacles
        this.obstacles.forEach(obstacle => {
            obstacle.element.remove();
        });

        this.obstacles = [];

        // Remove all hearts
        this.heart.forEach(heart => {
            heart.element.remove();
        });

        this.heart = [];

        // Play game-over sound
        this.gameOverSound.play();

        this.gameIsOver = true;

        // Hide game screen
        this.gameScreen.style.display = 'none';
        this.gameContainer.style.display = 'none';

        // Display final score
        this.finalScoreDisplay.textContent = this.score;

        // Show game-over screen
        this.gameEndScreen.style.display = 'block';

        document.body.style.overflow = "";
    }
}