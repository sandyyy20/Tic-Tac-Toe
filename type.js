let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#btn-reset");
let msgcontain = document.querySelector(".msg-contain");
let startbtn = document.querySelector("#btn-start");
let msg = document.querySelector("#msg");


let turn0 = true;
let count = 0;
const winPattern= [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];
const resetGame = () =>{
    turn0 = true;
    count = 0;
    enableBoxes();
    msgcontain.classList.add("hide");
};
boxes.forEach((box) => {
    box.addEventListener("Click", () => {
        console.log("box was clicked");
        if(turn0) {
            box.innerText = "0";
            turn0 = false;
        }else{
            box.innerText = "X";
            turn0 = true;
        }
        box.disabled = true;
        count++;
        let isWinner = checkWinner();
        if(count === 9 && !isWinner){
            gameDraw();
        }
    })
});
const gameDraw = ()=>{
    msg.innerText =`Game was a Draw.`;
    msgcontain.classList.remove("hide");
    disableboxes();
};
const disableboxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
};
const enableBoxes = ()=>{
    for(let box of boxes){
        box.enabled= false;
        box.innerText = "";
    }
};
const showWinner = (winner)=>{
    msg.innerText=`Congrats, Winner is ${winner}`;
    msgcontain.classList.remove("hide");
    disableboxes();
};
const checkWinner = ()=>{
    for(let pattern of winPattern){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if(pos1Val != "" && pos2Val != "" &&  pos3Val != "" ){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                showWinner(pos1Val);
                return true;
            }
        }
    }
};
startbtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);
