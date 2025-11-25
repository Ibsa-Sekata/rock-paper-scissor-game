const score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
}

updateScoreElement();
let isPlaying = false;
let IntervalId;
function autoPlay() {
  if (!isPlaying) {
    IntervalId = setInterval(function () {
      const playerMove = pickComputerMove();
      
      playGame(playerMove);
    },1000);
    isPlaying = true;
  } else {
    clearInterval(IntervalId);
    isPlaying = false;
  }
}

document.querySelector('.js-rock-button').addEventListener('click',()=>{
  playGame('Rock');
})

document.querySelector('.js-paper-button').addEventListener('click',()=>{
  playGame('Paper');
})

document.querySelector('.js-scissor-button').addEventListener('click',()=>{
  playGame('Scissors');
})
document.body.addEventListener('keydown',(event)=>{
 if(event.key==='r'){
  playGame('Rock')
 }
 else if(event.key==='p'){
  playGame('Paper')
 }
 else if(event.key==='s'){
  playGame('Scissors')
 }

})

function playGame(playerMove) {
  const ComputerMove=pickComputerMove();
  let emoji = "";
  let result = "";
  let compemoji = "";
  if (playerMove === "Scissors") {
    emoji = "✌️";
      
    if (ComputerMove === "Rock") {
      result = "you loses";
      compemoji = "✊";
    } else if (ComputerMove === "Paper") {
      result = "you win";
      compemoji = "✋";
    } else if (ComputerMove === "Scissors") {
      result = "ties";
      compemoji = "✌️";
    }
  } else if (playerMove === "Paper") {
    emoji = "✋";
    if (ComputerMove === "Rock") {
      result = "you win";
      compemoji = "✊";
    } else if (ComputerMove === "Paper") {
      result = "ties";
      compemoji = "✋";
    } else if (ComputerMove === "Scissors") {
      result = "you loses";
      compemoji = "✌️";
    }
  } else if (playerMove === "Rock") {
    emoji = "✊";
    if (ComputerMove === "Rock") {
      result = "ties";
      compemoji = "✊";
    } else if (ComputerMove === "Paper") {
      result = "you loses";
      compemoji = "✋";
    } else if (ComputerMove === "Scissors") {
      result = "you win";
      compemoji = "✌️";
    }
  }

  document.querySelector(".js-result").innerHTML = result;
  document.querySelector(
    ".js-computer-result"
  ).innerHTML = `${emoji}  ${compemoji}`;

  if (result === "you win") {
    score.wins += 1;
  } else if (result === "you loses") {
    score.losses += 1;
  } else if (result === "ties") {
    score.ties += 1;
  }
  localStorage.setItem("score", JSON.stringify(score));
  updateScoreElement();
}
function updateScoreElement() {
  document.querySelector(
    ".js-score"
  ).innerHTML = `win:${score.wins}  losses:${score.losses}   ties: ${score.ties}`;
}

function pickComputerMove() {
  const RandomNumber = Math.random();

  if (RandomNumber >= 0 && RandomNumber < 1 / 3) {
    ComputerMove = "Rock";
  } else if (RandomNumber >= 1 / 3 && RandomNumber < 2 / 3) {
    ComputerMove = "Paper";
  } else if (RandomNumber >= 2 / 3 && RandomNumber < 1) {
    ComputerMove = "Scissors";
  }
  return ComputerMove;
}
