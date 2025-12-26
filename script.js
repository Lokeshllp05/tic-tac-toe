const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const playerXInput = document.getElementById('playerX');
const playerOInput = document.getElementById('playerO');

let currentPlayer = 'X';
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const getPlayerName = (player) => {
    if (player === 'X') {
        return playerXInput.value.trim() || 'Player X';
    }
    return playerOInput.value.trim() || 'Player O';
}

const updateStatus = () => {
    statusDisplay.innerText = `${getPlayerName(currentPlayer)}'s Turn`;
};

const saveGame = async (winner) => {
    const gameData = {
        playerX: getPlayerName('X'),
        playerO: getPlayerName('O'),
        winner: winner
    };

    try {
        await fetch('/api/games', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(gameData),
        });
        console.log('Game saved successfully');
    } catch (error) {
        console.error('Error saving game:', error);
    }
};

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const handleCellPlayed = (clickedCell, clickedCellIndex) => {
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
    clickedCell.innerText = currentPlayer;
};

const handlePlayerChange = () => {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus();
};

const handleResultValidation = () => {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = gameState[winCondition[0]];
        let b = gameState[winCondition[1]];
        let c = gameState[winCondition[2]];
        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusDisplay.innerText = `${getPlayerName(currentPlayer)} Wins!`;
        statusDisplay.style.color = currentPlayer === 'X' ? 'var(--primary-color)' : 'var(--secondary-color)';
        gameActive = false;
        saveGame(getPlayerName(currentPlayer));
        return;
    }

    let roundDraw = !gameState.includes("");
    if (roundDraw) {
        statusDisplay.innerText = `It's a Draw!`;
        statusDisplay.style.color = 'var(--text-color)';
        gameActive = false;
        saveGame('Draw');
        return;
    }

    handlePlayerChange();
};

const handleCellClick = (clickedCellEvent) => {
    const clickedCell = clickedCellEvent.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

    if (gameState[clickedCellIndex] !== "" || !gameActive) {
        return;
    }

    handleCellPlayed(clickedCell, clickedCellIndex);
    handleResultValidation();
};

const handleRestartGame = () => {
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    updateStatus();
    statusDisplay.style.color = '#cbd5e1';
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o');
    });
};

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', handleRestartGame);
playerXInput.addEventListener('input', () => {
    if (gameActive && currentPlayer === 'X') updateStatus();
});
playerOInput.addEventListener('input', () => {
    if (gameActive && currentPlayer === 'O') updateStatus();
});
