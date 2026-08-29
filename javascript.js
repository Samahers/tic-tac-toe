//make the board and then print it 


function Gameboard(){

    board = [];
    rows = 3;
    columns =3;

    //fill the board with zeros 
    // zero = available
    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for (let j = 0; j < columns; j++) {
            board[i].push(0);
        }
    }

    const printBoard = () => {
        // const boardWithCellValues = board.map((row) =>
        //     row.map((cell) => cell));
        // console.log(boardWithCellValues);

        // tic tac toe format 
        for( let i = 0 ; i < 3 ; i++){
            console.log(`${board[i][0]} ${board[i][1]} ${board[i][2]}`)
        }
        console.log("\n")
    };

    const getBoard = () => board;

    const playToken = (row, column, playerToken) => {

        let d = board[row][column] ;
        console.log(d)
        //check availability 
     if(board[row][column] == 0) 
        {
            board[row][column] = playerToken;
            return true;
        }
     else
        {

            console.log("unavailable")
            return false;
        }

    }

    return { getBoard, printBoard, playToken };

}

function GameController(){

    const board = Gameboard();

    const players = [
    {
      name: 'player One',
      token: 'X',
    },
    {
      name: 'player Two',
      token: 'O',
    },
    ];

    let activePlayer = players[0];

    const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];};

    const getActivePlayer = () => activePlayer;

    const printNewRound = () => {
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn.`);
    };

    const playRound = (row, column) => {
    // Drop a token for the current player
        console.log(
            `${getActivePlayer().name} played `
        );
        
        do{
            played = board.playToken(row, column, getActivePlayer().token);
        }
        while(!played)

    switchPlayerTurn();
    printNewRound();
  };

  printNewRound();

  return {
    playRound,
    getActivePlayer,
  };
}

const game = GameController()
game.playRound(1,1)
game.playRound(2,1)
game.playRound(0,0)
game.playRound(0,2)
game.playRound(2,2)


