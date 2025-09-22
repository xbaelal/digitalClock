const clockNav = document.querySelector(".clockLink");
const timerNav = document.querySelector(".timerLink");

clockNav.addEventListener("click", () => {
  document.querySelector(".clockSection").style.display = "flex";
  document.querySelector(".timerSection").style.display = "none";
});

timerNav.addEventListener("click", () => {
  document.querySelector(".clockSection").style.display = "none";
  document.querySelector(".timerSection").style.display = "flex";
});

// CLOCK

const timeDisplay = document.querySelector(".timeDisplay");

setInterval(() => {
  const now = new Date();
  const time = now.toLocaleTimeString();
  timeDisplay.textContent = time;
}, 1000);

// TIMER
document.querySelector(".timerSection").style.display = "none";

const timerInp = document.querySelector("#timerInp");
const start = document.querySelector(".start");
const pause = document.querySelector(".pause");
const reset = document.querySelector(".reset");
const timerDisplay = document.querySelector(".timer h1");

let time = 0; // in seconds
let timerInterval = null; // to store setInterval reference
let isPaused = false;

// Format function stays same
const formatTime = (seconds) => {
  let mins = Math.floor(seconds / 60);
  let secs = seconds % 60;
  mins = mins < 10 ? "0" + mins : mins;
  secs = secs < 10 ? "0" + secs : secs;
  return `${mins}:${secs}`;
};

// ---------------- START ----------------
start.addEventListener("click", () => {
  if (timerInterval) return; // prevent multiple intervals

  const minutes = Number(timerInp.value);
  if (!minutes || minutes <= 0) {
    alert('Please Add Valid Number for Minutes - Example: "12"');
    return;
  }

  time = minutes * 60;
  timerInp.value = "";
  timerDisplay.textContent = formatTime(time);

  timerInterval = setInterval(() => {
    if (!isPaused) {
      time--;
      timerDisplay.textContent = formatTime(time);
      if (time <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        console.log("TIME'S UP!");
      }
    }
  }, 1000);
});

// ---------------- PAUSE / RESUME ----------------
pause.addEventListener("click", () => {
  if (!timerInterval) return; // no timer running

  if (!isPaused) {
    isPaused = true;
    pause.textContent = "Resume";
  } else {
    isPaused = false;
    pause.textContent = "Pause";
  }
});

// ---------------- RESET ----------------
reset.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  time = 0;
  isPaused = false;
  pause.textContent = "Pause"; // reset button text
  timerDisplay.textContent = "00:00";
});
