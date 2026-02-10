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
            alert('Game is over!');
            return;
        }
        const currentMark = playerManager.getCurrentMark();
        if(gameboard.placeMarks(row, col, currentMark)){

        const winner = winCheck();
        if(winner){
            alert(`${winner} wins!`);
            isGameOver = true;
            return;
        }

        if(drawCheck()){
            alert('Draw');
            isGameOver = true;
            return;
        }

        playerManager.switchTurn();
        }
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
        playerManager.getCurrentPlayer();
    }

    return {makeMove, gameboard, winCheck, drawCheck, resetGame, getCurrentPlayer}

}

