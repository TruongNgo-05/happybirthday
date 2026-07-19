// ====== CHỈNH TÊN BẠN THÂN Ở ĐÂY ======
const FRIEND_NAME = "Bạn Lại Thị Phương";
// =======================================
document.getElementById("nameDisplay").textContent = FRIEND_NAME;
// ====== CHỈNH NGÀY SINH Ở ĐÂY (định dạng YYYY-MM-DD) ======
const BIRTHDAY_DATE = "2005-07-22"; // ví dụ: 15/08/2000
// =============================================================
function formatBirthday(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function calculateAge(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const birth = new Date(y, m - 1, d);
  const today = new Date();

  let age = today.getFullYear() - birth.getFullYear();
  const hasHadBirthdayThisYear =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() &&
      today.getDate() >= birth.getDate());

  if (!hasHadBirthdayThisYear) {
    age -= 1;
  }
  return age;
}

const birthdayEl = document.getElementById("birthdayDisplay");
if (birthdayEl) {
  const age = calculateAge(BIRTHDAY_DATE) + 1;
  birthdayEl.textContent =
    "Sinh nhật: " + formatBirthday(BIRTHDAY_DATE) + " · " + age + " tuổi";
}
// =======================================
// ====== CHỈNH ẢNH KỶ NIỆM Ở ĐÂY ======
// Đặt các file ảnh cùng thư mục với file HTML này, rồi điền tên file vào src.
// Chưa có ảnh thì cứ để nguyên, khung sẽ hiện màu placeholder dễ thương.
const PHOTOS = [
  { src: "assets/img/1.jpg", caption: "Khoảnh khắc đầu tiên" },
  { src: "assets/img/2.jpg", caption: "Khoảnh khắc đáng nhớ" },
  { src: "assets/img/3.jpg", caption: "Một ngày đặc biệt" },
  { src: "assets/img/4.jpg", caption: "Tựa như ước mơ" },
];
// =======================================

// ====== NHẠC NỀN (tùy chọn) ======
// Đặt file nhạc cùng thư mục, điền tên file vào đây. Không có nhạc thì nút sẽ tự ẩn.
const MUSIC_SRC = "HappyBirthday.mp3";
// =======================================

// ---------- Fairy lights ----------
const fairyColors = ["#FF4F9A", "#FFC93C", "#4ED0F1", "#8C4FE0", "#FF8FC7"];
const fairyEl = document.getElementById("fairyLights");
for (let i = 0; i < 26; i++) {
  const b = document.createElement("div");
  b.className = "bulb";
  const color = fairyColors[i % fairyColors.length];
  b.style.background = color;
  b.style.color = color;
  b.style.animationDelay = (Math.random() * 1.6).toFixed(2) + "s";
  fairyEl.appendChild(b);
}

// ---------- Gallery ----------
const galleryEl = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const placeholderSVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns='http://www.w3.org/2000/svg' width='300' height='260'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='#FFD9EC'/><stop offset='1' stop-color='#E4D3FF'/>
    </linearGradient></defs>
    <rect width='300' height='260' fill='url(#g)'/>
    <text x='50%' y='54%' font-size='42' text-anchor='middle' dominant-baseline='middle'>📷</text>
  </svg>`);

PHOTOS.forEach((photo, i) => {
  const fig = document.createElement("figure");
  fig.className = "photo-item";
  fig.style.setProperty("--d", (i * 0.12).toFixed(2) + "s");

  const orbit = document.createElement("div");
  orbit.className = "photo-orbit";
  orbit.style.setProperty(
    "--float-delay",
    (Math.random() * 2).toFixed(2) + "s",
  );

  const ring = document.createElement("div");
  ring.className = "ring";
  ring.style.setProperty(
    "--ring-dur",
    (10 + Math.random() * 8).toFixed(1) + "s",
  );
  ring.style.setProperty(
    "--spin-dir",
    Math.random() < 0.5 ? "normal" : "reverse",
  );

  const inner = document.createElement("div");
  inner.className = "photo-inner";
  inner.tabIndex = 0;
  inner.setAttribute("role", "button");
  inner.setAttribute("aria-label", "Xem ảnh: " + photo.caption);

  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = photo.caption;
  img.loading = "lazy";
  img.onerror = () => {
    img.onerror = null;
    img.src = placeholderSVG;
  };

  const cap = document.createElement("figcaption");
  cap.textContent = photo.caption;

  inner.appendChild(img);
  orbit.appendChild(ring);
  orbit.appendChild(inner);
  fig.appendChild(orbit);
  fig.appendChild(cap);

  const openLightbox = () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = photo.caption;
    if (lightboxCaption) {
      lightboxCaption.textContent = photo.caption;
    }
    lightbox.classList.add("open");
  };
  inner.addEventListener("click", openLightbox);
  inner.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox();
    }
  });
  galleryEl.appendChild(fig);
});

function closeLightbox() {
  lightbox.classList.remove("open");
}
lightbox.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// ---------- Balloons ----------
const balloonColors = ["#FF4F9A", "#FFC93C", "#4ED0F1", "#8C4FE0", "#FF8FC7"];
const balloonsContainer = document.getElementById("balloons");
function spawnBalloon() {
  const b = document.createElement("div");
  b.className = "balloon";
  const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
  b.style.background = `radial-gradient(circle at 30% 30%, ${color}dd, ${color})`;
  const left = Math.random() * 100;
  const duration = 9 + Math.random() * 7;
  const delay = Math.random() * 6;
  b.style.left = left + "vw";
  b.style.animationDuration = duration + "s";
  b.style.animationDelay = delay + "s";
  balloonsContainer.appendChild(b);
}
for (let i = 0; i < 10; i++) spawnBalloon();

// ---------- Floating hearts (ambient) ----------
const heartsContainer =
  document.getElementById("heartsField") ||
  (() => {
    const el = document.createElement("div");
    el.id = "heartsField";
    el.className = "hearts-field";
    document.body.appendChild(el);
    return el;
  })();
const heartGlyphs = ["❤", "💗", "💛", "💙"];
function spawnHeart() {
  if (!heartsContainer) return;
  const h = document.createElement("div");
  h.className = "heart-float";
  h.textContent = heartGlyphs[Math.floor(Math.random() * heartGlyphs.length)];
  const left = Math.random() * 100;
  const duration = 10 + Math.random() * 8;
  const size = 0.8 + Math.random() * 1.1;
  h.style.left = left + "vw";
  h.style.fontSize = size + "rem";
  h.style.animationDuration = duration + "s";
  heartsContainer.appendChild(h);
  setTimeout(() => h.remove(), duration * 1000 + 200);
}
for (let i = 0; i < 4; i++) setTimeout(spawnHeart, i * 1800);
setInterval(spawnHeart, 4200);

// ---------- Gentle parallax on scroll/mouse ----------
const orbs = document.querySelectorAll(".glow-orb");
let lastScroll = 0;
window.addEventListener(
  "scroll",
  () => {
    lastScroll = window.scrollY;
    orbs.forEach((orb, i) => {
      const depth = 0.02 + i * 0.015;
      orb.style.transform = `translateY(${lastScroll * depth}px)`;
    });
  },
  { passive: true },
);

if (!window.matchMedia("(pointer: coarse)").matches) {
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    orbs.forEach((orb, i) => {
      const strength = 0.4 + i * 0.3;
      orb.style.marginLeft = x * strength + "px";
      orb.style.marginTop = y * strength + "px";
    });
  });
}

// ---------- Candles ----------
const candleCount = 5;
const candlesEl = document.getElementById("candles");
for (let i = 0; i < candleCount; i++) {
  const c = document.createElement("div");
  c.className = "candle";
  const f = document.createElement("div");
  f.className = "flame";
  c.appendChild(f);
  candlesEl.appendChild(c);
}
const flames = candlesEl.querySelectorAll(".flame");
const blowBtn = document.getElementById("blowBtn");
const hint = document.getElementById("hint");
const wishPanel = document.getElementById("wishPanel");
const wishName = document.getElementById("wishName");

blowBtn.addEventListener("click", () => {
  const remaining = Array.from(flames).filter(
    (f) => !f.classList.contains("out"),
  );
  if (remaining.length === 0) return;
  const target = remaining[0];
  target.classList.add("out");

  const stillRemaining = Array.from(flames).filter(
    (f) => !f.classList.contains("out"),
  ).length;
  if (stillRemaining > 0) {
    hint.textContent = `Còn ${stillRemaining} ngọn nến nữa thôi, cố lên!`;
  } else {
    hint.textContent = "Ước đã thành, nến đã tắt hết rồi! 🌟";
    blowBtn.disabled = true;
    wishName.textContent = `Gửi ${FRIEND_NAME},`;
    wishPanel.classList.add("show");
    wishPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    burstConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 160);
  }
});

// ---------- Confetti ----------
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
function resizeConfetti() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resizeConfetti();
addEventListener("resize", resizeConfetti);

let particles = [];
const confettiColors = ["#FF4F9A", "#FFC93C", "#4ED0F1", "#8C4FE0", "#FFFFFF"];

function burstConfetti(x, y, count) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 7;
    const isHeart = Math.random() < 0.18;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: isHeart ? 14 + Math.random() * 8 : 5 + Math.random() * 5,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      life: 0,
      maxLife: 90 + Math.random() * 40,
      heart: isHeart,
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.vy += 0.12;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life++;
    const alpha = Math.max(0, 1 - p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    if (p.heart) {
      ctx.font = `${p.size}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("❤", 0, 0);
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  });
  particles = particles.filter((p) => p.life < p.maxLife);
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

document.body.addEventListener("click", (e) => {
  if (
    e.target.closest("#blowBtn") ||
    e.target.closest(".photo-item") ||
    e.target.closest(".music-toggle")
  )
    return;
  burstConfetti(e.clientX, e.clientY, 24);
});

// ---------- Sparkle cursor trail (desktop only) ----------
const sparkleCanvas =
  document.getElementById("sparkle-canvas") ||
  (() => {
    const canvas = document.createElement("canvas");
    canvas.id = "sparkle-canvas";
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "0";
    document.body.appendChild(canvas);
    return canvas;
  })();
const sctx = sparkleCanvas.getContext("2d");
function resizeSparkle() {
  sparkleCanvas.width = innerWidth;
  sparkleCanvas.height = innerHeight;
}
resizeSparkle();
addEventListener("resize", resizeSparkle);

let sparkles = [];
const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

if (!isCoarsePointer) {
  let lastSpark = 0;
  window.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - lastSpark < 30) return;
    lastSpark = now;
    sparkles.push({
      x: e.clientX,
      y: e.clientY,
      size: 2 + Math.random() * 3,
      life: 0,
      maxLife: 40 + Math.random() * 20,
      hue: Math.random() < 0.5 ? "#FFC93C" : "#FF8FC7",
    });
  });
}

function animateSparkle() {
  sctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
  sparkles.forEach((s) => {
    s.life++;
    s.y -= 0.4;
    const alpha = Math.max(0, 1 - s.life / s.maxLife);
    sctx.save();
    sctx.globalAlpha = alpha;
    sctx.fillStyle = s.hue;
    sctx.beginPath();
    sctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    sctx.fill();
    sctx.restore();
  });
  sparkles = sparkles.filter((s) => s.life < s.maxLife);
  requestAnimationFrame(animateSparkle);
}
animateSparkle();

// ---------- Optional background music toggle ----------
const musicBtn =
  document.getElementById("musicToggle") ||
  (() => {
    const btn = document.createElement("button");
    btn.id = "musicToggle";
    btn.type = "button";
    btn.className = "music-toggle";
    btn.setAttribute("aria-label", "Tắt/bật nhạc nền");
    btn.textContent = "🎵";
    document.body.appendChild(btn);
    return btn;
  })();

const audio = document.getElementById("bgMusic") || new Audio(MUSIC_SRC);
const MUSIC_LOOP_START = 19;
audio.loop = false;
audio.volume = 0.4;
audio.preload = "auto";
let musicPlaying = false;

function setMusicButtonState(playing) {
  musicBtn.textContent = playing ? "🔊" : "🎵";
  musicBtn.classList.toggle("playing", playing);
}

function startMusic() {
  if (musicPlaying || !audio) return;

  if (audio.currentTime < MUSIC_LOOP_START) {
    audio.currentTime = MUSIC_LOOP_START;
  }

  const playPromise = audio.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        musicPlaying = true;
        setMusicButtonState(true);
      })
      .catch(() => {
        musicPlaying = false;
        setMusicButtonState(false);
      });
  } else {
    musicPlaying = true;
    setMusicButtonState(true);
  }
}

function stopMusic() {
  if (!audio) return;
  audio.pause();
  musicPlaying = false;
  setMusicButtonState(false);
}

audio.addEventListener("error", () => {
  musicBtn.style.display = "none";
});

audio.addEventListener("ended", () => {
  audio.currentTime = MUSIC_LOOP_START;
  if (musicPlaying) {
    audio.play().catch(() => {});
  }
});

musicBtn.addEventListener("click", () => {
  if (!musicPlaying) {
    startMusic();
  } else {
    stopMusic();
  }
});

window.addEventListener("load", () => {
  startMusic();
});

window.addEventListener(
  "pointerdown",
  () => {
    startMusic();
  },
  { once: true },
);

window.addEventListener(
  "keydown",
  () => {
    startMusic();
  },
  { once: true },
);
