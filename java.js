let $ = document
let container = $.querySelector(".container")
let isTurn = $.querySelector(".isTurn")
let num1 = $.getElementById("num1")
let num2 = $.getElementById("num2")
let num3 = $.getElementById("num3")
let num4 = $.getElementById("num4")
let num5 = $.getElementById("num5")
let num6 = $.getElementById("num6")
let num7 = $.getElementById("num7")
let num8 = $.getElementById("num8")
let num9 = $.getElementById("num9")
let gameBox = $.querySelectorAll(".gamebox")
let resetBtn = $.getElementById("reset")


let boardValues = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""]
];

let turn = "X"
isTurn.innerHTML = turn

gameBox.forEach(box => box.addEventListener("click", game))

function game(event) {

  if (event.target.innerHTML !== "") return;

  // شماره خونه (مثلا num5)
  let cellId = event.target.id.replace("num", "")
  let row = Math.floor((cellId - 1) / 3)
  let col = (cellId - 1) % 3

  // تغییر در DOM
  event.target.innerHTML = turn

  // تغییر در آرایه
  boardValues[row][col] = turn

  console.log(boardValues) // برای تست



  turn = (turn === "X") ? "O" : "X";

  isTurn.innerHTML = turn

  winner()
}

function winner() {
  for (let r = 0; r < 3; ++r) {
    if (
      boardValues[r][0] !== "" &&
      boardValues[r][0] === boardValues[r][1] &&
      boardValues[r][1] === boardValues[r][2]
    ) {
      alert(` ${boardValues[r][0]} is winner`)
      reset()
      return;
    }
  }
  for (let c = 0; c < 3; ++c) {
    if (
      boardValues[0][c] !== "" &&
      boardValues[0][c] === boardValues[1][c] &&
      boardValues[1][c] === boardValues[2][c]
    ) {
      alert(` ${boardValues[0][c]} is winner`)
      reset()
      return;
    }
  }

  if (
    boardValues[0][0] !== "" &&
    boardValues[0][0] === boardValues[1][1] &&
    boardValues[1][1] === boardValues[2][2]
  ) {
    alert(` ${boardValues[0][0]} is winner`)
    reset()
    return;
  } else if (
    boardValues[0][2] !== "" &&
    boardValues[0][2] === boardValues[1][1] &&
    boardValues[1][1] === boardValues[2][0]
  ) {
    alert(` ${boardValues[0][2]} is winner`)
    reset()
    return;
  }
  
    let isFull = boardValues.every(row => row.every(cell => cell !== ""));
  if (isFull) {
    alert("It's a tie! Try again.");
    reset();
  }

}

resetBtn.addEventListener("click",reset)

function reset() {
  gameBox.forEach(box => box.innerHTML = "");

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      boardValues[r][c] = "";
    }
  }

  turn = "X";
  isTurn.innerHTML = turn


}