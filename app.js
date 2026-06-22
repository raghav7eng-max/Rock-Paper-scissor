let pick=["rock", "paper", "scissor"];

let imgs=document.querySelectorAll(".img");
let rock=document.querySelector("#rock");
let paper=document.querySelector("#paper");
let scissor=document.querySelector("#scissor");
let user=document.querySelector("#Uscore");
let comp=document.querySelector("#Cscore");
let res=document.querySelector("#result");

let pointsU=0;
let pointsC=0;

function draw(){
    res.innerText="Draw";
}
function win(){
    user.innerText=++pointsU;
    res.innerText="You Won";
}
function lose(){
    comp.innerText=++pointsC;
    res.innerText="You Lost";  
}
function choose(){
    console.log("User:",this.id);
    let rand=Math.floor(Math.random()*3);
    let comp=pick[rand];
    console.log("Computer:",comp);
    if(this.id=="rock" && comp=="paper"){
        console.log("You Lost");
        lose();
    } else if(this.id=="rock" && comp=="scissor"){
        console.log("You Win");
        win();
    }else if(this.id=="paper" && comp=="scissor"){
        console.log("You Lost");
        lose();
    }else if(this.id=="paper" && comp=="rock"){
        console.log("You Win");
        win();
    }else if(this.id=="scissor" && comp=="rock"){
        console.log("You Lost");
        lose();
    }else if(this.id=="scissor" && comp=="paper"){
        console.log("You Win");
        win();
    }else if(this.id===comp){
        console.log("Draw");
        draw();
    }
}
rock.addEventListener("click",choose);
paper.addEventListener("click",choose);
scissor.addEventListener("click",choose);

