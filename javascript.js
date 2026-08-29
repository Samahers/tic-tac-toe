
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
        for( let i = 0 ; i < 3 ; i++){
            console.log(`${board[i][0]} ${board[i][1]} ${board[i][2]}`)
        }
        console.log("\n")
    };

    const getBoard = () => board;

    const playToken = (row, column, playerToken) => {

        //check availability 
     if(board[row][column] == 0) 
        {
            board[row][column] = playerToken;
            return true;
        }
     else
        {
            console.log("invalid play- try again")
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
        
        //loop if invalid action
        
            played = board.playToken(row, column, getActivePlayer().token);
        
        if(!played){
            printNewRound()
            return;
        }


        //check win
        for(let i = 0; i < 3; i++){
            let playerToken = getActivePlayer().token;
            let winCondition;

            //check horizontal
             if( board.getBoard()[i][0]== playerToken &&  board.getBoard()[i][1]== playerToken && board.getBoard()[i][2]== playerToken
            ||
            board.getBoard()[0][i]== playerToken &&  board.getBoard()[1][i]== playerToken && board.getBoard()[2][i]== playerToken
            ||
            board.getBoard()[0][0]== playerToken &&  board.getBoard()[1][1]== playerToken && board.getBoard()[2][2]== playerToken
            ||
            board.getBoard()[2][0]== playerToken &&  board.getBoard()[1][1]== playerToken && board.getBoard()[0][2]== playerToken
            )
            { 
                winCondition = true
            }
            
            if(winCondition)
            {
                console.log(`${getActivePlayer().name} won !`)
                board.printBoard();

                return;
            }
        }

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




