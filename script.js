/* ===== 1. 슬라이더 ===== */
const slidesBox = document.getElementById("slides");
const dots = document.querySelectorAll(".dot");
const total = dots.length;

let current = 0;

function showSlide(index) {
  current = (index + total) % total;
  slidesBox.style.transform = "translateX(-" + (current * 100) + "%)";

  dots.forEach(function (dot, i) {
    dot.classList.toggle("active", i === current);
  });
}

let timer = setInterval(function () {
  showSlide(current + 1);
}, 3500);

function resetTimer() {
  clearInterval(timer);
  timer = setInterval(function () {
    showSlide(current + 1);
  }, 3500);
}

document.getElementById("next").addEventListener("click", function () {
  showSlide(current + 1);
  resetTimer();
});

document.getElementById("prev").addEventListener("click", function () {
  showSlide(current - 1);
  resetTimer();
});

dots.forEach(function (dot, i) {
  dot.addEventListener("click", function () {
    showSlide(i);
    resetTimer();
  });
});

/* ===== 2. 숫자 올라가는 효과 (화면에 보일 때 시작) ===== */
const counter = document.getElementById("counter");
let counted = false;

function startCount() {
  const target = Number(counter.dataset.target);
  const duration = 2000;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    counter.textContent = Math.floor(target * progress).toLocaleString();
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

const observer = new IntersectionObserver(function (entries) {
  if (entries[0].isIntersecting && !counted) {
    counted = true;
    startCount();
  }
}, { threshold: 0.5 });

observer.observe(counter);

/* ===== 3. MBTI 학과 필터 ===== */
const mbtiSelect = document.getElementById("mbti");
const cards = document.querySelectorAll(".card");

mbtiSelect.addEventListener("change", function () {
  const picked = mbtiSelect.value;

  cards.forEach(function (card) {
    const list = card.dataset.mbti.split(" ");
    const match = picked === "" || list.includes(picked);
    card.classList.toggle("dim", !match);
  });
});