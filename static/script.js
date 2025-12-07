document.addEventListener('DOMContentLoaded', () => {
    const cells = document.querySelectorAll('.cell');
    const currentPlayerSpan = document.getElementById('current-player');
    const resetBtn = document.getElementById('reset-btn');
    const resultMessage = document.getElementById('result-message');
    const playerTurnDiv = document.getElementById('player-turn');

    // Add event listeners to cells
    cells.forEach(cell => {
        cell.addEventListener('click', () => {
            const row = cell.getAttribute('data-row');
            const col = cell.getAttribute('data-col');
            
            makeMove(row, col);
        });
    });

    // Add event listener to reset button
    resetBtn.addEventListener('click', resetGame);

    // Function to make a move
    function makeMove(row, col) {
        fetch('/move', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ row: parseInt(row), col: parseInt(col) })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                updateBoard(data.board);
                updatePlayerTurn(data.current_player);
                
                if (data.game_over) {
                    showResult(data.winner);
                }
            }
        })
        .catch(error => {
            console.error('Error:', error);
        });
    }

    // Function to update the board UI
    function updateBoard(board) {
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                const cell = document.querySelector(`.cell[data-row="${i}"][data-col="${j}"]`);
                cell.textContent = board[i][j];
                cell.className = 'cell'; // Reset classes
                if (board[i][j] !== '') {
                    cell.classList.add(board[i][j]);
                }
            }
        }
    }

    // Function to update player turn display
    function updatePlayerTurn(player) {
        currentPlayerSpan.textContent = player;
    }

    // Function to show result message
    function showResult(winner) {
        resultMessage.classList.remove('hidden');
        
        if (winner) {
            resultMessage.textContent = `Player ${winner} Wins!`;
            resultMessage.className = 'win';
        } else {
            resultMessage.textContent = 'Match Draw!';
            resultMessage.className = 'draw';
        }
        
        playerTurnDiv.classList.add('hidden');
    }

    // Function to reset the game
    function resetGame() {
        fetch('/reset', {
            method: 'POST'
        })
        .then(response => response.json())
        .then(data => {
            updateBoard(data.board);
            updatePlayerTurn(data.current_player);
            
            // Hide result message and show player turn
            resultMessage.classList.add('hidden');
            playerTurnDiv.classList.remove('hidden');
        })
        .catch(error => {
            console.error('Error:', error);
        });
    }
});