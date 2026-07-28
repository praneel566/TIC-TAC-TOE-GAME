let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");
let newgame=document.querySelector("#new-btn");
let mssgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=true;
let count = 0;

const sucPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () =>{
    turnO = true;
    count = 0;
    enableBoxes();
    mssgcontainer.classList.add("hide");
    
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
    if (turnO){
        box.innerText = "O";
        box.classList.add("o");
        turnO=false;
    }else{
        box.innerText = "X";
        box.classList.add("x");
        turnO = true;
    }
    box.disabled=true;
    count++;

    let isWinner = checkWinner();
     
    if(count === 9 && !isWinner){
        gameDraw();
    }
  });
});

const gameDraw = () =>{
    msg.innerText = `~Game was a draw~`;
    mssgcontainer.classList.remove("hide");
    disableBoxes();
};
const disableBoxes = () =>{
      for(let box of boxes){
        box.disabled = true;
      }
};

const enableBoxes = () =>{
      for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
      }
};

const showWinner = (winner) =>{
    msg.innerText = `Congratulations!!,winner is ${(winner)}`;
    mssgcontainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () =>{
    for(let pattern of sucPatterns){
        let pos1val= boxes[pattern[0]].innerText;
        let pos2val= boxes[pattern[1]].innerText;
        let pos3val= boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
                return true;
            }
        }
    }
};

newgame.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
