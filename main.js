function createGameboard(){
    const board = [
        ['', '', ''],
        ['', '', ''],
        ['', '', '']
    ];
    const placeMarks = (row, column, mark) => {
        if (board[row][column] === ''){
            board[row][column] = mark;
            return true;
        }else {
            return false;

        }

    }
    const reset = () => {
        for(let i = 0; i < 3; i++){
        for (let j = 0; j < 3; j++){
            board[i][j] = '';
        }
        }

    }
    const checkPositions = (row, column) => {
        return board[row][column] === '';
    }
    return {board, placeMarks, reset, checkPositions};
}

function players(){
    let currentPlayer = 0;
    const playerList = [
        {name: 'Player1', mark: 'X'},
        {name: 'Player2', mark: 'O'}
    ];

    const getCurrentMark = () => playerList[currentPlayer].mark;
    const switchTurn = () => {currentPlayer = (currentPlayer + 1) % 2;};
    const getCurrentPlayer = () => {
        return playerList[currentPlayer].name;
    }
    const resetToFirstPlayer = () => {
        currentPlayer = 0;
    }
    return {getCurrentMark, switchTurn, getCurrentPlayer, resetToFirstPlayer};
}

function gameState(){
    const gameboard = createGameboard();
    const playerManager = players();
    let isGameOver = false;
    const makeMove = (row, col) => {
        if(isGameOver){
            return false;
        }
        const currentMark = playerManager.getCurrentMark();
        if(gameboard.placeMarks(row, col, currentMark)){

        const winner = winCheck();
        if(winner){
            isGameOver = true;
            return {status: 'win', winner: winner};
        }

        if(drawCheck()){
            isGameOver = true;
            return {status: 'draw'};
        }

        playerManager.switchTurn();
            return {status: 'continue'};
        }
        return false;
    }


    const winCheck = () =>{

        for (let i = 0; i <3; i++){
            if(gameboard.board[i][0] === gameboard.board[i][1] &&
               gameboard.board[i][1] === gameboard.board[i][2] &&
               gameboard.board[i][0] !== ''){
                return gameboard.board[i][0];
            }
        }

        for (let j = 0; j<3; j++ ){
            if(gameboard.board[0][j] === gameboard.board[1][j]&&
               gameboard.board[1][j] === gameboard.board[2][j] &&
               gameboard.board[0][j]!== ''){
                return gameboard.board[0][j];
            }
        }

        if(gameboard.board[0][0] === gameboard.board[1][1] &&
           gameboard.board[1][1]=== gameboard.board[2][2] &&
           gameboard.board[0][0] !== ''){
            return gameboard.board[0][0];
        }

        if(gameboard.board[0][2] === gameboard.board[1][1] &&
            gameboard.board[1][1] === gameboard.board[2][0] &&
            gameboard.board[0][2] !== ''){
             return gameboard.board[0][2];
        }

        return false;

   }

    const drawCheck = () =>{
        let isFull = true;
        for(let i =0; i<3; i++){
            for(let j=0; j<3; j++){
                if(gameboard.board[i][j] === ''){
                    isFull = false;
                    break;
                }
           }
            if(!isFull) break;
        }
        if(isFull && !winCheck()){
            return true;
        }
        return false;
    }

    const resetGame = () => {
        gameboard.reset();
        playerManager.resetToFirstPlayer();
        isGameOver = false;
    }

    const getCurrentPlayer = () => {
        return playerManager.getCurrentPlayer();
    }

    const getGameOver = () => {
        return isGameOver;
    }

    return {makeMove, gameboard, resetGame, getCurrentPlayer, getGameOver}

}


function displayController(){
    const game = gameState();
    const cells = document.querySelectorAll('.cell');
    const resetBtn = document.getElementById('resetBtn');
    const playerTurnDisplay = document.getElementById('playerTurn');
    const statusDisplay = document.getElementById('status');

    const renderBoard = () => {
        const board = game.gameboard.board;
        cells.forEach((cell) => {
            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);
            const value = board[row][col];

            cell.textContent = value;
            if(value !== ''){
                cell.classList.add('filled');
                cell.classList.add(value.toLowerCase());
            }else {
                cell.classList.remove('filled', 'x', 'o') ;
            }
        });
    }

    const updatePlayerTurn = () => {
        if(!game.getGameOver()){
            const currentPlayer = game.getCurrentPlayer();
            const currentMark = game.gameboard.board[0][0] === '' ? 'X' : 'O';
            playerTurnDisplay.textContent = `${currentPlayer}'s turn (${currentMark})`;
            statusDisplay.textContent = '';
        }
    }

const handleCellClick = (e) => {
    const row = parseInt(e.target.dataset.row);
    const col = parseInt(e.target.dataset.col);

    const result = game.makeMove(row, col);

    if(result){
        renderBoard();

        if(result.status === 'win'){
            playerTurnDisplay.textContent = 'Game Over!';
            statusDisplay.textContent = `${result.winner} wins!`;
        }else if(result.status === 'draw'){
            playerTurnDisplay.textContent = 'Game Over!';
            statusDisplay.textContent = "It's a draw!";
        }else {
            updatePlayerTurn();
        }
    }
}
    const handleReset = () => {
        game.resetGame();
        renderBoard();
        updatePlayerTurn();
}

    const init = () =>{
        cells.forEach(cell => {
            cell.addEventListener('click', handleCellClick);
        });

        resetBtn.addEventListener('click', handleReset);

        renderBoard();
        updatePlayerTurn();
    }

return {init};
}

document.addEventListener('DOMContentLoaded', () => {
    const display = displayController();
    display.init();
});
