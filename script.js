const board = document.querySelector('.board');
const scoreBox = document.getElementById("score");
const highScoreBox = document.getElementById("high-score");
const timeBox = document.getElementById("Time");

let snake = [{ x: 15, y: 15 }];  
let food = getRandomFoodPosition();
let direction = { x: 0, y: 0 };
let score = 0;

let highScore = localStorage.getItem("snakeHighScore") || 0;
highScoreBox.textContent = highScore;

let startTime = Date.now();

document.addEventListener("keydown", changeDirection);

function changeDirection(e) {
    switch (e.key) {
        case "ArrowUp":
            if (direction.y === 1) return;
            direction = { x: 0, y: -1 };
            break;

        case "ArrowDown":
            if (direction.y === -1) return;
            direction = { x: 0, y: 1 };
            break;

        case "ArrowLeft":
            if (direction.x === 1) return;
            direction = { x: -1, y: 0 };
            break;

        case "ArrowRight":
            if (direction.x === -1) return;
            direction = { x: 1, y: 0 };
            break;
    }
}

function getRandomFoodPosition() {
    return {
        x: Math.floor(Math.random() * 30),
        y: Math.floor(Math.random() * 30)
    };
}

function update() {
    if (direction.x === 0 && direction.y === 0) return;

    let head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    if (head.x < 0 || head.x >= 30 || head.y < 0 || head.y >= 30) {
        return gameOver();
    }

    for (let s of snake) {
        if (s.x === head.x && s.y === head.y) {
            return gameOver();
        }
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreBox.textContent = score;

        food = getRandomFoodPosition();
    } else {
        snake.pop();
    }
}

function draw() {
    board.innerHTML = "";

    snake.forEach((segment, index) => {
        const div = document.createElement('div');
        div.style.gridColumn = segment.x + 1;
        div.style.gridRow = segment.y + 1;
        div.classList.add(index === 0 ? "head" : "snake");
        board.appendChild(div);
    });

    const foodDiv = document.createElement('div');
    foodDiv.style.gridColumn = food.x + 1;
    foodDiv.style.gridRow = food.y + 1;
    foodDiv.classList.add("food");
    board.appendChild(foodDiv);

    updateTime();
}

function updateTime() {
    let seconds = Math.floor((Date.now() - startTime) / 1000);
    let min = String(Math.floor(seconds / 60)).padStart(2, "0");
    let sec = String(seconds % 60).padStart(2, "0");

    timeBox.textContent = `${min}-${sec}`;
}

function gameOver() {
    alert("Game Over!");

    if (score > highScore) {
        localStorage.setItem("snakeHighScore", score);
    }

    location.reload();
}

setInterval(() => {
    update();
    draw();
}, 120);
