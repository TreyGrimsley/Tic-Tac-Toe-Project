// A Tic-Tac-Toe Project for the Odin Project by Trey Grimsley...


function Cell() {
  let value = 0;

  // Accept a player's marker to change the value of the cell
  const addMarker = (player) => {
    value = player;
  };

  // How we will retrieve the current value of this cell through closure
  const getValue = () => value;

  return {
    addMarker,
    getValue,
  };
}


function GameBoard(){
    const rows = 3;
    const columns = 3;
    const board = [];

    for(let i = 0; i < rows; i++){
        board[i] = [];
        for(let j = 0; j < columns; j++){
            board[i].push(Cell());
        }
    }

    const getBoard = () => board;

    const placeMarker = (row, column, player) => {
        if(board[row][column].getValue() === 0){
            board[row][column].addMarker(player);
            return true;
        }  
        return false;
    };

    const printBoard = () => {
        const rendered = board.map(row => row.map(cell => cell.getValue()));
        console.table(rendered);
    };

    return {getBoard, placeMarker, printBoard}
}


function GameController(onMoveMade){
    
    const board = GameBoard()
    const players = [
        {name: "Player", marker: "X"},
        {name: "Computer", marker: "O"}
    ];

    let activePlayer = players[0];

const statusMSG = document.querySelector("#status-msg");
const statusDiv = document.querySelector("#status-div");
    //.....PlayRound Function......
    const playRound = (row, column) => {
        
        
        
        
        // Check bounds...
        if (row < 0 || row > 2 || column < 0 || column > 2){
            console.log("Invalid Coordinates! Choose between 0 and 2")
            return;
        }
        // Attempt to place marker
        if (board.placeMarker(row, column, activePlayer.marker)) {
            board.printBoard();
            statusDiv.append(statusMSG);
            // if a player wins
            if (checkWin()){
                console.log(`${activePlayer.name} wins!`);
                statusMSG.textContent = `${activePlayer.name} wins!`
            }

            // If its a tie
            if (checkTie()){
                console.log("Its a tie. Nobody wins!")
                statusMSG.textContent = "Its a tie. Nobody wins!"
            }
            // Switch turn only if move was valid and no win
            activePlayer = players[1];
            setTimeout(makeAIMove, 1000);
            
        } else {
            statusMSG.textContent = "That spot is already taken! Try another square"
            console.log("That spot is already taken! Try another square");
        }
        
    };

    // Reset Game Function //
    const resetGame = () => {
       const resetBoard = board.getBoard()
       resetBoard.forEach(row =>{ row.forEach(cell => {cell.addMarker(0);
       });
       statusMSG.textContent = " "
    });
        activePlayer = players[0];
    }



    //.....getAvailableMoves Function.....//
    const getAvailableMoves = () => {
        const currentBoard = board.getBoard().map(row => row.map(cell => cell.getValue()));
        const moves = [];

        for(let r = 0; r < 3; r++){
            for (let c = 0; c < 3; c++){
                if (currentBoard[r][c] === 0) moves.push({row: r, col: c });
            }
        }
        return moves;
    };


    //......checkWin Function.....
    const checkWin = () => {
        // Convert a 2D array of cell objects into a 2D array of values 
        const currentBoard = board.getBoard().map(row => row.map(cell => cell.getValue()));
        const size = 3;

        for (let i = 0; i < size; i++){
            if(currentBoard[i].every(val => val === activePlayer.marker)) return true;
            if (currentBoard.map(row => row[i]).every(val => val === activePlayer.marker)) return true;
        }
        if (currentBoard.map((row, i) => row[i]).every(val => val === activePlayer.marker)) return true;
        if (currentBoard.map((row, i) => row[size - 1 - i]).every(val => val === activePlayer.marker)) return true;
    }


    //....checkTie Function....
    const checkTie = () => {
        const currentBoard = board.getBoard().map(row => row.map(cell => cell.getValue()))
        // Returns true if every cell constains a marker that is not 0
        return currentBoard.flat().every(val => val !== 0);
    }

    //....MakeAIMove Function....//
    const makeAIMove = () => {
        const available = getAvailableMoves();
        

        
        if (available.length === 0) return;

        const randomMove = available[Math.floor(Math.random() * available.length)];
        console.log(`AI has selected position: (${randomMove.row}, ${randomMove.col})`)
        
        if (board.placeMarker(randomMove.row, randomMove.col, activePlayer.marker)){
            board.printBoard();


            if (onMoveMade) onMoveMade();
            
           
        }
        if (checkTie()){
            console.log("Its a tie. Nobody wins!")
            return;}

        if (checkWin()){
            console.log(`${activePlayer.name} wins!`)
            statusMSG.textContent = `${activePlayer.name} wins!`
            return;}

            
        activePlayer = players[0];          
    }


    return {playRound, getBoard: board.getBoard, resetGame};
    return players;
    

}




function DisplayBoard(){
    
    const game = GameController(() => updateScreen());

    const boardDiv = document.querySelector("#board");
    const statusText = document.querySelector(".status-msg");
    const resetBtn = document.querySelector("#reset-btn");
    const gameContainer = document.querySelector(".game-container")

    const updateScreen = () => {
        boardDiv.textContent = "";

        const currentBoard = game.getBoard();
     
        currentBoard.forEach((row, rowIndex) => {
            row.forEach((cell, columnIndex) => {
                const cellBtn = document.createElement("button");
                cellBtn.classList.add("cell");
                
                cellBtn.dataset.row = rowIndex;
                cellBtn.dataset.cell = columnIndex;

                const cellValue = cell.getValue();
                cellBtn.textContent = cellValue === 0 ? "" : cellValue;
                boardDiv.append(cellBtn);
                
                if(cellValue === "X"){
                    cellBtn.style.color = 'Red';
                }
                if(cellValue === "O"){
                    cellBtn.style.color = "Blue"
                }
                
            });
        });
        
    };
    
    const handleClick = (e) => {
        
        if (!e.target.classList.contains('cell')) return;

       

        const row = parseInt(e.target.dataset.row);
        const column = parseInt(e.target.dataset.cell);
        console.log(row,column);

        game.playRound(row, column);
        updateScreen();
    };

    boardDiv.addEventListener("click", handleClick);
    resetBtn.addEventListener("click", () => {
        game.resetGame();
        updateScreen();
        
    });

    updateScreen();
    gameContainer.append(boardDiv);

    return { updateScreen };
    
}

DisplayBoard();
