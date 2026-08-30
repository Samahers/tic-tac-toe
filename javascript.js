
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
        console.log(board)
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
      name: 'Player One',
      token: 'X',
    },
    {
      name: 'Player Two',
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


    let winCondition;

    const playRound = (row, column) => {
        
            played = board.playToken(row, column, getActivePlayer().token);
        
        if(!played){
            printNewRound()
            return;
        }

        //check win
        for(let i = 0; i < 3; i++){
            let playerToken = getActivePlayer().token;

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




  const getWinCondition = () => winCondition;

    printNewRound();

  return {
    playRound,
    getActivePlayer,
    getBoard: board.getBoard,
    getWinCondition,
  };
}


function ScreenController() {
    const game = GameController();
    const playerTurnDiv = document.querySelector(".turn");
    const boardDiv = document.querySelector(".board");
    let win;


    const updateScreen = () => {
    // clear the board
    boardDiv.textContent = "";

    // get the newest version of the board and player turn
    const board = game.getBoard();
    const activePlayer = game.getActivePlayer();
        console.log(activePlayer)

    // Display player's turn
    playerTurnDiv.textContent = `${activePlayer.name}'s turn...`;

    //render board
    for(let i = 0 ; i < 3; i++){
        const row = document.createElement("div");
        row.classList.add("row");
        for(let j = 0 ; j < 3; j++){
            const cellButton = document.createElement("button");
            cellButton.textContent = board[i][j];
            cellButton.dataset.column = j;
            cellButton.dataset.row = i;
            row.appendChild(cellButton)
        }
        boardDiv.appendChild(row)
    }
    win = game.getWinCondition();
    if(win){
        playerTurnDiv.textContent = `${activePlayer.name} won!!`
    }

  };

  // Add event listener for the board
  function clickHandlerBoard(e) {
    const selectedColumn = e.target.dataset.column;
    const selectedRow = e.target.dataset.row;

    // Make sure I've clicked a column and not the gaps in between
    if (!selectedColumn) return;

    game.playRound(selectedRow,selectedColumn);
    updateScreen();
  }
  boardDiv.addEventListener("click", clickHandlerBoard);

  // Initial render
  updateScreen();

}

ScreenController();







