var score = 0;
function increase() {
  score += 10;
  document.querySelector("#scoreval").textContent = score;
}

var hitrn = 0;
function getNewHit() {
  hitrn = Math.floor(Math.random() * 10);
  document.querySelector("#hitval").textContent = hitrn;
}

function makeBall() {
  var clutter = "";
  for (var i = 1; i <= 114; i++) {
    var rn = Math.floor(Math.random() * 10);
    clutter += ` <div class="ball">${rn}</div>`;
  }
  document.querySelector("#pbtm").innerHTML = clutter;
}

var timer = 6;
function runTimer() {
  var timerint = setInterval(function () {
    if (timer > 0) {
      timer--;
      document.querySelector("#timerval").textContent = timer;
    } else {
      clearInterval(timerint);
      document.querySelector("#pbtm").innerHTML = `<h1>Game Over<h1>`;
    }
  }, 1000);
}

document.querySelector("#pbtm").addEventListener("click", function (dets) {
  var clicknum = Number(dets.target.textContent);
  if (clicknum === hitrn) {
    increase();
    makeBall();
    getNewHit();
  }
});

runTimer();
makeBall();
getNewHit();
