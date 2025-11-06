console.log("Tic Tac Toe");
let boxes =document.querySelectorAll(".box");
let resBtn =document.querySelector("#reset-btn");
let newBtn =document.querySelector("#new-btn")
let Mscont =document.querySelector(".messageCon");
let msg =document.querySelector("#msg");

let turn0 =true;


const winPattern= [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
console.log(winPattern);
//functions 
const disablBox = ()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerHTML=null;
        // newBtn.innerText="";
        
    }
}
const resetGame = () =>{
    turn0 = true;
    enableBoxes();
    Mscont.classList.add("hide");
    
}

//All collection

boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        console.log("was box clicked");
        if(turn0===true){  //player1
            box.innerHTML = "T";
            turn0=false;
        }else{ //player 2
            box.innerHTML = "A";
            turn0 = true;
        }
        box.disabled = true;//one Time click Only
        //call fun 
        checkwinner();
    });
    
});
const showWinner =(winner)=>{
    msg.innerText=`Congratulations, Winner is ${winner}`;
    Mscont.classList.remove("hide")
    disablBox();
}
const checkwinner=()=>{
    for(let pattern of winPattern){
      
        let pos1Val =boxes[pattern[0]].innerText;
        let pos2Val =boxes[pattern[1]].innerText;
        let pos3Val =boxes[pattern[2]].innerText;
        
        if(pos1Val != "" && pos2Val !="" && pos3Val !=""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log(pos1Val+" is "+"Winner");
               
                showWinner(pos1Val);
            }
        }
    }
   
};
 newBtn.addEventListener("click",resetGame);
 resBtn.addEventListener("click",resetGame);
