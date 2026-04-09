function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1400;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }

  requestAnimationFrame(step);
}

document.querySelectorAll('.big-num').forEach(el => animateCounter(el));
document.querySelectorAll('.small-num').forEach(el => {
  const target = parseFloat(el.dataset.target);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const isFloat = !Number.isInteger(target);
  const duration = 1600;
  const start = performance.now();

  const animate = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const val = target * ease;
    el.textContent = prefix + (isFloat ? val.toFixed(2) : Math.round(val)) + suffix;
    if (progress < 1) requestAnimationFrame(animate);
  };

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      requestAnimationFrame(animate);
      observer.disconnect();
    }
  }, { threshold: 0.3 });
  observer.observe(el);
});

let timerInterval;
let startTime = localStorage.getItem('presentationStart') 
                ? parseInt(localStorage.getItem('presentationStart')) 
                : null;

const display = document.getElementById('timer-display');
const startBtn = document.getElementById('timer-start');

function formatTime(sec) {
  const min = Math.floor(sec / 60);
  const s = sec % 60;
  return `${min.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
}

function updateTimer() {
  const now = Date.now();
  const elapsed = Math.floor((now - startTime) / 1000);
  display.textContent = formatTime(elapsed);
}

function startTimer() {
  if (!startTime) {
    startTime = Date.now();
    localStorage.setItem('presentationStart', startTime);
  }
  timerInterval = setInterval(updateTimer, 1000);
  startBtn.textContent = 'Reset';
}

function resetTimer() {
  clearInterval(timerInterval);
  startTime = null;
  localStorage.removeItem('presentationStart');
  display.textContent = '00:00';
  startBtn.textContent = 'Start';
}

startBtn.addEventListener('click', () => {
  if (!startTime) {
    startTimer();
  } else {
    resetTimer();
  }
});

if (startTime) {
  startTimer();
}