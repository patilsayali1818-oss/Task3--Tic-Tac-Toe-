const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const PLAYER = "X";
const AI = "O";

const winConditions = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

// Player click
cells.forEach(cell => {
    cell.addEventListener("click", () => playerMove(cell));
});

function playerMove(cell) {
    const index = cell.dataset.index;
    if (board[index] !== "" || !gameActive) return;

    makeMove(index, PLAYER);

    if (checkWinner(PLAYER)) {
        statusText.textContent = "You Win! 🎉";
        gameActive = false;
        return;
    }

    if (isDraw()) {
        statusText.textContent = "Draw!";
        gameActive = false;
        return;
    }

    statusText.textContent = "AI Thinking...";
    setTimeout(aiMove, 500);
}

// AI move (Minimax)
function aiMove() {
    let bestScore = -Infinity;
    let move;

    board.forEach((cell, index) => {
        if (cell === "") {
            board[index] = AI;
            let score = minimax(board, 0, false);
            board[index] = "";
            if (score > bestScore) {
                bestScore = score;
                move = index;
            }
        }
    });

    makeMove(move, AI);

    if (checkWinner(AI)) {
        statusText.textContent = "AI Wins 😈";
        gameActive = false;
        return;
    }

    if (isDraw()) {
        statusText.textContent = "Draw!";
        gameActive = false;
        return;
    }

    statusText.textContent = "Your Turn (X)";
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;
}

// Minimax Algorithm
function minimax(boardState, depth, isMaximizing) {
    if (checkWinner(AI)) return 10 - depth;
    if (checkWinner(PLAYER)) return depth - 10;
    if (isDraw()) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        boardState.forEach((cell, index) => {
            if (cell === "") {
                boardState[index] = AI;
                bestScore = Math.max(bestScore, minimax(boardState, depth + 1, false));
                boardState[index] = "";
            }
        });
        return bestScore;
    } else {
        let bestScore = Infinity;
        boardState.forEach((cell, index) => {
            if (cell === "") {
                boardState[index] = PLAYER;
                bestScore = Math.min(bestScore, minimax(boardState, depth + 1, true));
                boardState[index] = "";
            }
        });
        return bestScore;
    }
}

function checkWinner(player) {
    return winConditions.some(condition =>
        condition.every(index => board[index] === player)
    );
}

function isDraw() {
    return board.every(cell => cell !== "");
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.textContent = "Your Turn (X)";
    cells.forEach(cell => cell.textContent = "");
}
