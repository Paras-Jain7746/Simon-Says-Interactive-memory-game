let gamesequence=[];
let usersequence=[];

let btns=["yellow","red","purple","green"];


let start=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(start == false){
        console.log("Game Started");
        start=true;

        levelup()
    }
});

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },300);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },300);
}

function levelup(){
    usersequence=[];
    level++;
    h2.innerText=`Level ${level}`;

    let randomidx=Math.floor(Math.random()*4);
    let randomclr=btns[randomidx];
    let randbtn=document.querySelector(`.${randomclr}`);
    //random button chose;
    btnflash(randbtn);

    gamesequence.push(randomclr);

}


function checkAns(idx){
    if(usersequence[idx] === gamesequence[idx]){
        if(usersequence.length === gamesequence.length){
            setTimeout(levelup,1000);
        }
    } else {
        h2.innerHTML=`Game Over! Your score was <b>${level}</b> Press any key to Start.`;
        reset();
    }
}

function btnpress(){
    // console.log("button pressed");
    let btn=this;
    userflash(btn);  
    
    userColor=btn.getAttribute("id");
    usersequence.push(userColor);

    checkAns(usersequence.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}

function reset(){
    start=false;
    gamesequence=[];
    usersequence=[];
    level=0;

}