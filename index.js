let timer = 60;
let timerint = null;
const bubblePop=new Audio("bubblepop.mp3");
const startBubble=new Audio("startbubble.mp3");
const gameOver=new Audio("gameover.mp3");
const wrongBubble=new Audio("wrongbubble.mp3");
const bgm=new Audio("backgroungmusic.mp3");
function MakeBubble() {
    let bubble = "";

    for (let i = 1; i <= 168; i++) {
        bubble += `<div class="bubble">${Math.floor(Math.random() * 10)}</div>`;
    }

    document.querySelector('#pbtm').innerHTML = bubble;
}


function clock() {
    const time = document.getElementById('timer');
    clearInterval(timerint);
    timer = 60;
    time.textContent = timer;

    timerint = setInterval(
        function () {

            if (timer > 0) {
                timer--;

                time.textContent = timer;
            }
            else {
                clearInterval(timerint);
                bgm.pause();
                gameOver.play();
                document.getElementById('pbtm').innerHTML = "<h1 >Game Over<h1>";
            }

        }, 1000
    )
}

let rn = 0;

function RandomHit() {
    rn = Math.floor(Math.random() * 10);
    document.getElementById('hit').textContent = rn;



}

let score = 0;

function Score() {
    score += 10;
    document.getElementById('score').textContent = score;


}
const pbtm = document.getElementById('pbtm');

pbtm.addEventListener('click', (e) => {
    if (rn == Number(e.target.textContent)) {
        bubblePop.currentTime = 0; 
            bubblePop.play();

        Score();
        RandomHit();
        MakeBubble();
    }
    else{ wrongBubble.currentTime=0;
        wrongBubble.play();
    }

})


document.getElementById('start').addEventListener('click', () => {
    bgm.pause();
    clearInterval(timerint);
    
    score = 0;
        document.getElementById('score').textContent = score;
        startBubble.play();
        bgm.play();
    RandomHit();
    MakeBubble();
    clock();

})


