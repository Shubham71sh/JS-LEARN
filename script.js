var timer = 60;
var score = 0;
var hitrn = 0;
let timerint = null;

var high = localStorage.getItem("highscore") || 0;
document.querySelector("#highscore").textContent = high;

function makeBubble(){
    let clutter = "";
    for(var i=1; i<=128; i++){
        var rn = Math.floor(Math.random()*10);
        clutter += `<div class="bubble">${rn}</div>`;
    }

    document.querySelector("#trial-botm").innerHTML = clutter;
}

function getNewHit(){
    hitrn = Math.floor(Math.random()*10);
    document.querySelector("#hitval").textContent = hitrn;
}

function runTimer(){
    if(timerint !== null){
        clearInterval(timerint);
    }

    timerint = setInterval(function (){
        if(timer > 0){
            timer --;
            document.querySelector("#timerval").textContent = timer;
        }
        else{
            clearInterval(timerint);
            if(score > high){
                localStorage.setItem("highscore", score);
            }
            document.querySelector("#trial-botm").innerHTML = `<h1>Game Over</h1>`;
        }
    },1000);
}

function increaseScore(){
    score += 10;
    document.querySelector("#scoreval").textContent = score;
}

function decreaseScore(){
    score = -5;
    if(score < 0) score = 0;
    document.querySelector("#scoreval").textContent = score;
}


var wrong = document.querySelector("#wrongSound");
var pop = document.querySelector("#popSound");

document.querySelector("#trial-botm").addEventListener("click", function(dets){
    
    if(dets.target.classList.contains("bubble") === false){
        return;
    }

    var clickednum = Number(dets.target.textContent);
    if(clickednum === hitrn){
        pop.currentTime = 0;
        pop.play();

        increaseScore();
        makeBubble();
        getNewHit();
    }
    else{
        wrong.currentTime = 0;
        wrong.play();

        score -= 5; 
        if(score < 0) score = 0;

        document.querySelector("#scoreval").textContent = score;
    }
});


document.querySelector("#restartBtn").addEventListener("click", function(){
    timer = 60;
    score = 0;
    document.querySelector("#timerval").textContent = timer;
    document.querySelector("#scoreval").textContent = score;

    high = localStorage.getItem("highscore") || 0;
    document.querySelector("#highscore").textContent = high;
    runTimer();
    makeBubble();
    getNewHit();
});

runTimer();
makeBubble();
getNewHit();
increaseScore();


