// var score = 0;
// function increase() {
//   score += 10;
//   document.querySelector("#scoreval").textContent = score;
// }

// var hitrn = 0;
// function getNewHit() {
//   hitrn = Math.floor(Math.random() * 10);
//   document.querySelector("#hitval").textContent = hitrn;
// }

// function makeBall() {
//   var clutter = "";
//   for (var i = 1; i <= 114; i++) {
//     var rn = Math.floor(Math.random() * 10);
//     clutter += ` <div class="ball">${rn}</div>`;
//   }
//   document.querySelector("#pbtm").innerHTML = clutter;
// }

// var timer = 6;
// function runTimer() {
//   var timerint = setInterval(function () {
//     if (timer > 0) {
//       timer--;
//       document.querySelector("#timerval").textContent = timer;
//     } else {
//       clearInterval(timerint);
//       document.querySelector("#pbtm").innerHTML = `<h1>Game Over<h1>`;
//     }
//   }, 1000);
// }

// document.querySelector("#pbtm").addEventListener("click", function (dets) {
//   var clicknum = Number(dets.target.textContent);
//   if (clicknum === hitrn) {
//     increase();
//     makeBall();
//     getNewHit();
//   }
// });

// runTimer();
// makeBall();
// getNewHit();

//new code
let score = 0;
let hitrn = 0;
let timer = 60;
let gameActive = true;

function increase() {
  score += 10;
  document.querySelector("#scoreval").textContent = score;
}

function getNewHit() {
  hitrn = Math.floor(Math.random() * 10);
  document.querySelector("#hitval").textContent = hitrn;
}

function makeBall() {
  const clutter = Array.from({ length: 114 }, () => {
    const rn = Math.floor(Math.random() * 10);
    return `<div class="ball">${rn}</div>`;
  }).join("");
  document.querySelector("#pbtm").innerHTML = clutter;
}

function runTimer() {
  const timerint = setInterval(function () {
    if (timer > 0) {
      timer--;
      document.querySelector("#timerval").textContent = timer;
    } else {
      clearInterval(timerint);
      endGame();
    }
  }, 1000);
}

function endGame() {
  gameActive = false;
  document.querySelector("#pbtm").innerHTML = "";
  document.querySelector("#finalScore").textContent = score;
  document.querySelector("#gameOverScreen").classList.add("show");
}

function resetGame() {
  score = 0;
  hitrn = 0;
  timer = 60;
  gameActive = true;
  document.querySelector("#scoreval").textContent = score;
  document.querySelector("#gameOverScreen").classList.remove("show");
  makeBall();
  getNewHit();
  runTimer();
}

document.querySelector("#pbtm").addEventListener("click", function (dets) {
  if (!gameActive || dets.target.classList.contains("ball")) {
    const clicknum = Number(dets.target.textContent);
    if (clicknum === hitrn) {
      dets.target.classList.add("correct");
      increase();
      setTimeout(() => {
        makeBall();
        getNewHit();
      }, 300);
    }
  }
});

document.querySelector("#restartBtn").addEventListener("click", resetGame);

makeBall();
getNewHit();
runTimer();
