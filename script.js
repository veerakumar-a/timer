let totalSeconds = 0;
let timer = null;

const timeDisplay = document.getElementById("time");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");
const message = document.getElementById("message");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function updateDisplay() {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  timeDisplay.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

startBtn.addEventListener("click", function () {
  if (timer !== null) return;

  if (totalSeconds === 0) {
    const minutes = Number(minutesInput.value) || 0;
    const seconds = Number(secondsInput.value) || 0;

    if (
      minutes < 0 || seconds < 0 || seconds > 59 ||
      !Number.isInteger(minutes) || !Number.isInteger(seconds) ||
      minutes > 999
    ) {
      message.textContent = "Please enter a valid time!";
      return;
    }

    totalSeconds = minutes * 60 + seconds;
  }

  if (totalSeconds <= 0) {
    message.textContent = "Enter a time greater than zero!";
    return;
  }

  message.textContent = "Timer is running...";
  updateDisplay();

  timer = setInterval(function () {
    totalSeconds--;
    updateDisplay();

    if (totalSeconds <= 0) {
      clearInterval(timer);
      timer = null;
      message.textContent = "Time's Up! 🎉";
      alert("⏰ Time's Up!");
    }
  }, 1000);
});

pauseBtn.addEventListener("click", function () {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
    message.textContent = "Timer Paused ⏸";
  }
});

resetBtn.addEventListener("click", function () {
  clearInterval(timer);
  timer = null;
  totalSeconds = 0;

  minutesInput.value = "";
  secondsInput.value = "";
  timeDisplay.textContent = "00:00";
  message.textContent = "Enter time and press Start";
});
