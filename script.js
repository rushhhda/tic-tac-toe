let boxes = document.querySelectorAll(".btn");
let container = document.querySelector(".container");
let newGame = document.querySelector(".new");
let msg = document.querySelector(".msg");
let msgcontainer = document.querySelector(".msg-container");

WinningPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let player0 = true;

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (player0) {
      box.innerText = "O";
      player0 = false;
    } else {
      box.innerText = "X";
      player0 = true;
    }
    box.disabled = true;
    checkWin();
    checkDraw();
  });
});

const disableBox = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const result = (winner) => {
  msg.innerText = `congratulations ${winner} has won the game!`;
  msgcontainer.classList.remove("hide");
};
const checkDraw = () => {
  let isDraw = true;

  for (let box of boxes) {
    if (box.innerText === "") {
      isDraw = false;
      break;
    }
  }

  if (isDraw) {
    msg.innerText = "It's a Draw!";
    msgcontainer.classList.remove("hide");
    disableBox();
  }
};

const checkWin = () => {
  for (let pattern of WinningPattern) {
    if (
      boxes[pattern[0]].innerText !== "" &&
      boxes[pattern[1]].innerText !== "" &&
      boxes[pattern[2]].innerText !== ""
    ) {
      if (
        boxes[pattern[0]].innerText === boxes[pattern[1]].innerText &&
        boxes[pattern[1]].innerText === boxes[pattern[2]].innerText
      ) {
        disableBox();
        result(boxes[pattern[0]].innerText);
      }
    }
  }
};

newGame.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  playerO = true;
  msgcontainer.classList.add("hide");
});
newGame.addEventListener("click", () => {
  console.log("clicked");
});
