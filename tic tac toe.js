//variables assigned 

// display player is the elemnt that shows the current player
const displayPlayer = document.querySelector(".display-player");

// to announce the result of the game
const announcer = document.querySelector(".announcer");

// to store all the tiles in an array
const tiles = Array.from(document.querySelectorAll(".tile"));

const resetButton = document.querySelector(".reset");

const xWinsOutput = document.getElementById("xWins");
const oWinsOutput = document.getElementById("oWins");
const tiesOutput = document.getElementById("ties");

let xWins = 0;
let oWins = 0;
let ties = 0;

/*
currentPlayer is a variable that holds the value for the currentPlayer.

changePlayer is a function that changes the value of currentPlayer to the other player.

userAction is a function that takes in the tile and index as parameters, sets the innerText of the tile to the currentPlayer, adds a class to the tile for styling, and then calls changePlayer to switch to the other player.

The tiles are mapped over, and an event listener is added to each tile that calls userAction when the tile is clicked.
*/


let currentPlayer = "X";

// this board array will hold the current state of the game
// it will be updated every time a player make a move
let board = ["", "", "", "", "", "", "", "", ""];


/*
winning condition is an array of arrays that holds the index of the tile
that need to be occupied by the same player to win the game.

store all the combinations where player can win the game.
*/
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let isGameActive = true;

/*
handleResultValidation is a function that checks if the current player has won the game 
or if the game is a tie.
*/
const handleResultValidation = () => {
    let roundWon = false;
    // loop through the winning conditions
    for (let i = 0; i< winningConditions.length; i++) {
        // get teh current winning condition and store in a,b,c variable
        const winCondition = winningConditions[i];
        const a = board[winCondition[0]];
        const b = board[winCondition[1]];
        const c = board[winCondition[2]];


        // if any one is empty then continue to the next 
        if (a === "" || b === "" || c === "") {
            continue;
        }
// if all the three are same then we have a winner
        if ( a===b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        isGameActive = false;
        announcer.innerText = "Player " + currentPlayer + " wins!";
        announcer.classList.remove("hide");
        if (currentPlayer === "X") {
            xWins++;
            xWinsOutput.innerText = xWins;
        }
        if (currentPlayer === "O") {
            oWins++;
            oWinsOutput.innerText = oWins;
        }
    }

    // if there is no winner and the board is full then its a tie
    if (!board.includes("")) {
        isGameActive = false;
        ties++;
        tiesOutput.innerText = ties;
        announcer.innerText = "It's a tie!";
        announcer.classList.remove("hide");
    }
}

const changePlayer = () => {
    displayPlayer.classList.remove("player" + currentPlayer);
    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }
    displayPlayer.innerText = currentPlayer;
    displayPlayer.classList.add("player" + currentPlayer);
}

const userAction = (tile, index) => {
    if (isGameActive) {
        tile.innerText = currentPlayer;
        tile.classList.add("player" + currentPlayer);
        board[index] = currentPlayer;
        handleResultValidation();
        changePlayer();
    }
}

tiles.map((tile, index) => {
    tile.addEventListener("click", () => userAction(tile, index));
})
resetButton.addEventListener("click", () =>{
    board = ["", "", "", "", "", "", "", "", ""];

    isGameActive = true;
    if (currentPlayer === "O") {
        changePlayer();
    }
    tiles.forEach(tile => {
        tile.innerText = "";
        tile.classList.remove("playerX");
        tile.classList.remove("playerO");
    });
    announcer.classList.add("hide");
});


//create a function
const myfunc = () => {
    console.log("Hello World");
}
const calculate = (a,b, operator) => {
    if (operator === "+") {
        console.log("Sum of 2 numbers are" + (a + b));
    }
    if (operator === "-") {
        console.log("Difference of 2 numbers are" + (a - b));
    }
    if (operator === "*") {
        console.log("Product of 2 numbers are" + (a * b));
    }
     if (operator === "/") {
        console.log("Quotient of 2 numbers are" + (a / b));
    }
}
// call the function
myfunc();
/*
const a = 10;
const b = 20;
console.log(a + b);
const c = 20;
const d = 40;
console.log(c + d);


calculate(20, 40, "+");
calculate(20, 40, "-");

*/
/*
localStorage.setItem("name", "John");
localStorage.setItem("a", 10);
*/
console.log(localStorage.getItem("name"));

let a = 1;
if (localStorage.getItem("a") === null) {
    localStorage.setItem("a", a);
} else {
    a = parseInt(localStorage.getItem("a")) + 1;
    localStorage.setItem("a", a);
}
console.log(localStorage.getItem("a"));

setInterval(() => {
    a = parseInt(localStorage.getItem("a")) + 1;
    localStorage.setItem("a", a);

    if (a > 100) {
        alert(" your time is up");
        localStorage.removeItem("a");
        
    }
}, 1000);

setTimeout(() => {
    alert("10 seconds have passed");
}, 10000);

//localStorage.clear();

console.log("PI:" + Math.PI);
console.log("SQRT2:" + Math.SQRT2);
console.log("SQRT1_2:" + Math.SQRT1_2);
console.log("SQRT HALF WITH FIXED "+ Math.SQRT1_2.toFixed(2));
console.log("Round: "+Math.round(4.6666)); // 5
console.log("CBRT : "+ Math.cbrt(2));
console.log("CEIL: "+ Math.ceil(4.6666)); // highest integer no
console.log("FLOOR: "+ Math.floor(4.6666)); // lowest integer no
console.log("Random: "+ Math.random());
console.log("Truncate: "+ Math.trunc(4.6666)); // remove decimal part and return only integer part
console.log("SIGN: "+ Math.sign(-5)); // 1 for positive, -1 for negative, 0 for zero
console.log("Absolute: "+ Math.abs(-5)); // 5
console.log("Min: " + Math.min(5, 10, 2, 8)); // 2
console.log("Max: " + Math.max(5, 10, 2, 8));