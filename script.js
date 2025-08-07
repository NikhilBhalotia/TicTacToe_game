let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let winner = document.querySelector(".winner");
let turnO = true;
let newBtn = document.querySelector(".new-btn");

let countClick = 0;
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

newBtn.addEventListener("click", () => {
  resetGame();
});

resetBtn.addEventListener("click", () => {
  resetGame();
});

const resetGame = () => {
  turnO = true;
  enableBoxes();
  winner.classList.add("hide");
};

boxes.forEach((box) => {
  // let count =0;
  box.addEventListener("click", () => {
    if (turnO == true) {
      box.innerHTML = "O";
      box.style.color = "red";
      turnO = false;
      countClick++;
    } else {
      box.innerHTML = "X";
      box.style.color = "green";
      turnO = true;
      countClick++;
    }
    box.disabled = true;
    checkWinner(countClick);
  });
});

const disableBoxes = () => {
  for (const box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (const box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const draw = () => {
  winner.classList.remove("hide");
  winner.innerHTML = `Draw`;
};

const showWinner = (pos2Val) => {
  winner.classList.remove("hide");
  winner.innerHTML = `Winner is ${pos2Val}`;
};
const checkWinner = (count) => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val == pos2Val && pos2Val == pos3Val) {
        showWinner(pos2Val);
        disableBoxes();
      } else if (
        (pos1Val != pos2Val || pos2Val != pos3Val) &&
        countClick == 9
      ) {
        checkDraw();
      }
    }
  }
};

const checkDraw = () => {
  draw();
};
