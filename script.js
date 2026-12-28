const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const lapBtn = document.getElementById("lap");
const resetBtn = document.getElementById("reset");
const lapsBody = document.getElementById("laps");

let startTime = 0;     // when the current run began
let elapsed = 0;       // total time in milliseconds
let lastLap = 0;       // total time at the previous lap
let lapCount = 0;
let timerId = null;    // null means the stopwatch is not running

function format(ms) {
  const total = Math.floor(ms / 10); // hundredths of a second
  const hours = Math.floor(total / 360000);
  const minutes = Math.floor(total / 6000) % 60;
  const seconds = Math.floor(total / 100) % 60;
  const hundredths = total % 100;
  const pad = (n) => String(n).padStart(2, "0");
  const time = `${pad(minutes)}:${pad(seconds)}.${pad(hundredths)}`;
  return hours > 0 ? `${hours}:${time}` : time;
}

function update() {
  // Using the clock difference keeps the time accurate
  elapsed = performance.now() - startTime;
  display.textContent = format(elapsed);
}

function start() {
  startTime = performance.now() - elapsed; // resume from paused time
  timerId = setInterval(update, 10);
  startPauseBtn.textContent = "Pause";
  lapBtn.disabled = false;
  resetBtn.disabled = false;
}

function pause() {
  clearInterval(timerId);
  timerId = null;
  update();
  startPauseBtn.textContent = "Resume";
  lapBtn.disabled = true;
}

function reset() {
  clearInterval(timerId);
  timerId = null;
  elapsed = lastLap = lapCount = 0;
  display.textContent = format(0);
  lapsBody.innerHTML = "";
  startPauseBtn.textContent = "Start";
  lapBtn.disabled = true;
  resetBtn.disabled = true;
}

function recordLap() {
  update();
  lapCount++;
  const row = lapsBody.insertRow(0); // newest lap on top
  [lapCount, format(elapsed - lastLap), format(elapsed)].forEach((value) => {
    row.insertCell().textContent = value;
  });
  lastLap = elapsed;
}

startPauseBtn.addEventListener("click", () => (timerId === null ? start() : pause()));
lapBtn.addEventListener("click", recordLap);
resetBtn.addEventListener("click", reset);