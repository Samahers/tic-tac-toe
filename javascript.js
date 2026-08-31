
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

function GameController(
playerOneName = "Player One",
playerTwoName = "Player Two"
){

    const board = Gameboard();

    const players = [
    {
      name: playerOneName,
      token: 'X',
    },
    {
      name: playerTwoName,
      token: 'O',
    },
    ];

    let activePlayer = players[0];

    const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];};

    const getActivePlayer = () => activePlayer;

    const printNewRound = () => {
        board.printBoard();
        console.log(`it's ${getActivePlayer().name}'s turn.`);
    };


    let winCondition;
    let cellsAvailable;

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

        //check if there is still any cells left
       cellsAvailable = board.getBoard().some(row => row.includes(0));

    switchPlayerTurn();
    printNewRound();
  };

  const getWinCondition = () => winCondition;

  const getCellsAvailable = () => cellsAvailable;

    printNewRound();

  return {
    playRound,
    getActivePlayer,
    getBoard: board.getBoard,
    getWinCondition,
    getCellsAvailable
  };
}


function ScreenController() {
    const startBtn = document.querySelector(".startBtn");
    const intro = document.querySelector(".intro");
    const player1inputName = document.getElementById("player1");
    const player2inputName = document.getElementById("player2");
    let player1;
    let player2;


    startBtn.addEventListener("click", () => {

        player1 = player1inputName.value;
        player2 = player2inputName.value;
        intro.classList.add("hidden")


    let game = GameController(player1, player2);
    const playerTurnDiv = document.querySelector(".turn");
    const boardDiv = document.querySelector(".board");
    let win;
    let cellsAvailable;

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
            if(board[i][j] == 0){
                cellButton.textContent = " ";
            }
            else{
            cellButton.textContent = board[i][j];

            }
            cellButton.dataset.column = j;
            cellButton.dataset.row = i;
            cellButton.classList.add("cell")
            row.appendChild(cellButton)
        }
        boardDiv.appendChild(row)
    }
    win = game.getWinCondition();
    if(win){
        playerTurnDiv.textContent = `${activePlayer.name} won!!`
        boardDiv.style.pointerEvents = "none";

    }

    cellsAvailable =game.getCellsAvailable();
    console.log(cellsAvailable)
    if(cellsAvailable== false){
        playerTurnDiv.textContent = `it's a tie`
        boardDiv.style.pointerEvents = "none";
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


    function restartHandler() {
        // Overwrite the game variable with a brand new, clean game instance
        game = GameController(player1,player2); 
        boardDiv.style.pointerEvents = "auto";
        // Re-render the fresh, empty board to the DOM
        updateScreen(); 
    }

    const parent = document.body;
    const restartBtn = document.createElement("button");
    restartBtn.classList.add("restartBtn")
    restartBtn.textContent= "restart";
    restartBtn.addEventListener("click", restartHandler);
    parent.appendChild(restartBtn)


        // Initial render
        updateScreen();
    })


  

}




ScreenController();







