function createGameboard(){
    const board = [
        ['', '', ''],
        ['', '', ''],
        ['', '', '']
    ];
    const placeMarks = (row, column, mark) => {
        if (board[row][column] == ''){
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
    return {getCurrentMark, switchTurn, getCurrentPlayer};
}

function gameState(){
    const gameboard = createGameboard();
    const playerManager = players();
    const makeMove = (row, col) => {
        const currentMark = playerManager.getCurrentMark();
        if(gameboard.placeMarks(row, col, currentMark)){
            playerManager.switchTurn();
        }
    }

    const winCheck = () =>{
        for (let i = 0; i <3; i++){
            if(board[i][0] == board[i][1] == board[i][2] !== ''){
                alert('Game finished');
                return true;
            }
        }
        for (let j = 0; j<3; j++ ){
            if(board[0][j] == board[1][j] == board[2][j] !== ''){
                alert('Game finished')
                return true
            }
        }
        if(board[0][0] == board[1][1] == board[2][2] !== ''){
            alert('Game finished');
            return true;
        }else if(board[0][2] == board[1][1] == board[2][0] !== ''){
            alert("Game finished");
            return true;
        }else{
            return false;
        }
   }
    const drawCheck = () =>{
        for(let i =0; i<3; i++){
            for(let j=0; j<3; j++){
                if(board[i][j] !== '' && winCheck == false ){
                    alert('Draw')
                    return true;
                }else{
                    return false;
                }
            }
        }
    }
    const gameOverCheck = () => {
        if(winCheck == true && drawCheck == true){
            alert('Game over');
            return true;
        }else {
            return false;
        }

    }
    const getCurrentPlayer = () => {
        playerManager.getCurrentPlayer;
    }

    return {makeMove, gameboard}

}


gameState();
