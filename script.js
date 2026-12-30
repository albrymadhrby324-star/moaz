// تاريخ بداية تعارفكم (أواخر تانية ثانوي - مايو 2025)
const RELATIONSHIP_START_DATE = new Date("2025-05-01T00:00:00");

// الصور الخمس بالترتيب مع الكلام تحت كل صورة
const GALLERY_IMAGES = [
  { src: "1000211262.jpg", caption: "خطواتنا دايماً سوا ❤️" },
  { src: "1000211261.jpg", caption: "أحلى ضحكة في حياتي كلها 🥰" },
  { src: "1000211260.jpg", caption: "ربنا يخليكي ليا وما يحرمنيش منك ✨" },
  { src: "1000211270.jpg", caption: "8 ساعات ونص ومبنزهقش من بعض أبداً 📞❤️" },
  { src: "1000211265.jpg", caption: "و6 ساعات كمان وأحلى رغي في الدنيا 🙈" }
];

// العناصر
const enterBtn = document.getElementById("enterBtn");
const mainContent = document.getElementById("mainContent");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
const musicIcon = document.getElementById("musicIcon");
const backTopBtn = document.getElementById("backTopBtn");

// تشغيل / إيقاف الموسيقى
let isPlaying = false;

function toggleMusic() {
  if (isPlaying) {
    bgMusic.pause();
    isPlaying = false;
    musicBtn.classList.remove("playing");
    musicIcon.textContent = "♫";
  } else {
    bgMusic.play().then(() => {
      isPlaying = true;
      musicBtn.classList.add("playing");
      musicIcon.textContent = "❚❚";
    }).catch(() => {
      alert("عشان الأغنية تشتغل، اتأكد إن ملف song.mp3 موجود في نفس فولدر الصفحة.");
    });
  }
}

musicBtn.addEventListener("click", toggleMusic);

// زر الدخول من شاشة البداية
enterBtn.addEventListener("click", () => {
  mainContent.classList.remove("hidden");
  mainContent.scrollIntoView({ behavior: "smooth" });
  if (!isPlaying) {
    bgMusic.play().then(() => {
      isPlaying = true;
      musicBtn.classList.add("playing");
      musicIcon.textContent = "❚❚";
    }).catch(() => {
      // لو المتصفح منع التشغيل التلقائي أو الملف غير موجود
    });
  }
});

// زر الرجوع للأعلى
backTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// فتح كروت الهدايا
document.querySelectorAll(".gift-card").forEach((card) => {
  const msg = card.getAttribute("data-msg");
  card.querySelector(".gift-msg").textContent = msg;
  card.addEventListener("click", () => {
    card.classList.add("opened");
  });
});

// عداد الوقت الحي
function updateCounter() {
  const now = new Date();
  let years = now.getFullYear() - RELATIONSHIP_START_DATE.getFullYear();
  let months = now.getMonth() - RELATIONSHIP_START_DATE.getMonth();
  let days = now.getDate() - RELATIONSHIP_START_DATE.getDate();
  let hours = now.getHours() - RELATIONSHIP_START_DATE.getHours();
  let minutes = now.getMinutes() - RELATIONSHIP_START_DATE.getMinutes();
  let seconds = now.getSeconds() - RELATIONSHIP_START_DATE.getSeconds();

  if (seconds < 0) { seconds += 60; minutes--; }
  if (minutes < 0) { minutes += 60; hours--; }
  if (hours < 0) { hours += 24; days--; }
  if (days < 0) {
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
    months--;
  }
  if (months < 0) { months += 12; years--; }

  document.getElementById("years").textContent = Math.max(0, years);
  document.getElementById("months").textContent = Math.max(0, months);
  document.getElementById("days").textContent = Math.max(0, days);
  document.getElementById("hours").textContent = String(Math.max(0, hours)).padStart(2, "0");
  document.getElementById("minutes").textContent = String(Math.max(0, minutes)).padStart(2, "0");
  document.getElementById("seconds").textContent = String(Math.max(0, seconds)).padStart(2, "0");
}

updateCounter();
setInterval(updateCounter, 1000);

// سلايدر الصور
let currentSlide = 0;
const sliderImage = document.getElementById("sliderImage");
const sliderCaption = document.getElementById("sliderCaption");
const slideCounter = document.getElementById("slideCounter");

function renderSlide(index) {
  const item = GALLERY_IMAGES[index];
  sliderImage.src = item.src;
  sliderCaption.textContent = item.caption;
  slideCounter.textContent = `${index + 1} / ${GALLERY_IMAGES.length}`;
}

document.getElementById("prevBtn").addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
  renderSlide(currentSlide);
});

document.getElementById("nextBtn").addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % GALLERY_IMAGES.length;
  renderSlide(currentSlide);
});

// حركة ظهور الأقسام عند التمرير
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// أنيميشن الألعاب النارية في شاشة البداية
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * (canvas.height * 0.55);
  const colors = ["#ff85a2", "#ffd166", "#f4a261", "#ffccd5", "#ffffff"];
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 36; i++) {
    const angle = (Math.PI * 2 * i) / 36;
    const speed = Math.random() * 3.5 + 1.2;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color,
      size: Math.random() * 2.5 + 1.5
    });
  }
}

function animateFireworks() {
  ctx.fillStyle = "rgba(20, 10, 24, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, idx) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.03;
    p.alpha -= 0.015;

    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();

    if (p.alpha <= 0) particles.splice(idx, 1);
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}

setInterval(createFirework, 1100);
createFirework();
animateFireworks();
