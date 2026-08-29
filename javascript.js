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

        //check availability 
     if(board[row][column] == 0) 
        {
            board[row][column] = playerToken;
            printBoard()
        }
     else
        {
            console.log("unavailable")
        }
    }

    return { getBoard, printBoard, playToken };

}

function GameController(){


}






const game = Gameboard().printBoard()
Gameboard().playToken(1,1,'X')