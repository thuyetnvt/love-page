/* ===================================================
   LOVE PAGE — script.js
   =================================================== */

// ─────────────────────────────────────────────
//  CONFIG — Tùy chỉnh tại đây
// ─────────────────────────────────────────────

const messages = [
  { type: 'him',   text: 'Em ơi... anh có điều muốn nói với em 💕' },
  { type: 'her',   text: 'Gì vậy anh? 🥺' },
  { type: 'him',   text: 'Từ ngày có em, mỗi buổi sáng thức dậy anh đều thấy ý nghĩa hơn rất nhiều...' },
  { type: 'him',   text: 'Em biết không, có những lúc anh nhìn em mà tim cứ đập loạn hết cả lên 💗' },
  { type: 'her',   text: 'Anh... 🥺❤️' },
  { type: 'emoji', text: '💝' },
  { type: 'him',   text: 'Anh chỉ muốn em biết rằng... em là điều tuyệt vời nhất từng xảy ra trong cuộc đời anh.' },
  { type: 'him',   text: 'Cảm ơn em vì đã luôn ở đây bên anh. Anh yêu em nhiều lắm! 💕' },
  { type: 'her',   text: 'Em yêu anh nhiều hơn anh nghĩ đó 🌹' },
  { type: 'emoji', text: 'HAHA đồ điên' },
];

// Ảnh và chú thích
const photos = [
  { src: 'photos/anh1.jpg', caption: 'Khoảnh khắc tuyệt vời nhất 💕' },
  { src: 'photos/anh.jpg', caption: 'Cùng nhau đến mãi mãi 🌅' },
  { src: 'photos/anh.jpg', caption: 'Nơi anh muốn cùng em tới ✨' },
  { src: 'photos/anh1.jpg', caption: 'Những buổi hẹn hò đáng nhớ ☕' },
  { src: 'photos/anh.jpg', caption: 'Em là bông hoa đẹp nhất của anh 🌹' },
];

// ─────────────────────────────────────────────
//  PARTICLES BACKGROUND
// ─────────────────────────────────────────────

(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const HEART_CHAR = '♥';
  const CHARS = ['♥', '✦', '•', '✿'];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = H + 20;
      this.size = Math.random() * 14 + 6;
      this.speedY = Math.random() * .8 + .3;
      this.speedX = (Math.random() - .5) * .4;
      this.opacity = Math.random() * .5 + .1;
      this.char = CHARS[Math.floor(Math.random() * CHARS.length)];
      this.hue = Math.random() * 60 + 320; // pink-red range
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.opacity -= .001;
      if (this.y < -20 || this.opacity <= 0) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = `hsl(${this.hue}, 90%, 70%)`;
      ctx.font = `${this.size}px serif`;
      ctx.fillText(this.char, this.x, this.y);
      ctx.restore();
    }
  }

  for (let i = 0; i < 60; i++) {
    const p = new Particle();
    p.y = Math.random() * H; // scatter initially
    particles.push(p);
  }

  (function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  })();
})();

// ─────────────────────────────────────────────
//  SCREEN TRANSITIONS
// ─────────────────────────────────────────────

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.classList.add('fade-out');
  });
  setTimeout(() => {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('fade-out'));
    const target = document.getElementById(id);
    target.classList.add('active');
  }, 500);
}

// ─────────────────────────────────────────────
//  SCREEN 1 — INTRO
// ─────────────────────────────────────────────

document.getElementById('btn-start').addEventListener('click', () => {
  showScreen('screen-messages');
  setTimeout(startMessages, 700);
});

// ─────────────────────────────────────────────
//  SCREEN 2 — MESSAGES
// ─────────────────────────────────────────────

function startMessages() {
  const box = document.getElementById('messages-box');
  const typing = document.getElementById('typing-indicator');
  const continueDiv = document.getElementById('msg-continue');
  box.innerHTML = '';
  let i = 0;

  function showNext() {
    if (i >= messages.length) {
      typing.classList.add('hidden');
      continueDiv.classList.remove('hidden');
      // scroll to bottom
      document.querySelector('.messages-container').scrollTop = 99999;
      return;
    }

    const msg = messages[i++];

    if (msg.type === 'emoji') {
      typing.classList.add('hidden');
      const el = document.createElement('div');
      el.className = 'msg-emoji';
      el.textContent = msg.text;
      box.appendChild(el);
      document.querySelector('.messages-container').scrollTop = 99999;
      setTimeout(showNext, 1200);
      return;
    }

    // Show typing
    typing.classList.remove('hidden');
    box.appendChild(typing); // move to end
    document.querySelector('.messages-container').scrollTop = 99999;

    const delay = 900 + msg.text.length * 22;

    setTimeout(() => {
      typing.classList.add('hidden');
      const bubble = document.createElement('div');
      bubble.className = `msg-bubble from-${msg.type === 'him' ? 'him' : 'her'}`;
      bubble.textContent = msg.text;
      box.appendChild(bubble);
      document.querySelector('.messages-container').scrollTop = 99999;
      setTimeout(showNext, 600);
    }, Math.min(delay, 2800));
  }

  setTimeout(showNext, 400);
}

document.getElementById('btn-to-heart').addEventListener('click', () => {
  showScreen('screen-heart');
  setTimeout(buildHeart3D, 600);
  setTimeout(buildOrbit, 700);
});

// ─────────────────────────────────────────────
//  SCREEN 3 — 3D HEART OF CUBES
// ─────────────────────────────────────────────

function heartPoints() {
  const pts = [];
  const scale = 14;
  const offsetX = 160, offsetY = 120;

  for (let t = 0; t <= Math.PI * 2; t += 0.18) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    pts.push({ x: x * scale + offsetX, y: y * scale + offsetY });
  }

  // Interior fill — grid of points inside heart
  for (let gx = -16; gx <= 16; gx += 3.5) {
    for (let gy = -13; gy <= 10; gy += 3.5) {
      // Heart parametric check (is point inside heart?)
      const fx = gx / 16;
      const fy = gy / 16;
      // Rough heart boundary check
      const inside = Math.pow(fx * fx + fy * fy - 1, 3) - fx * fx * fy * fy * fy <= 0;
      if (inside) {
        pts.push({ x: gx * scale * 0.062 * 16 + offsetX, y: -gy * scale * 0.062 * 16 + offsetY });
      }
    }
  }

  return pts;
}

function buildHeart3D() {
  const container = document.getElementById('heart-3d');
  container.innerHTML = '';
  const pts = heartPoints();

  const colors = [
    ['#ff0040', '#ff3366'],
    ['#ff3366', '#ff6b8a'],
    ['#ff6b8a', '#ffb3c1'],
    ['#c44dff', '#ff6b8a'],
    ['#ff3366', '#c44dff'],
  ];

  // Multiple Z-depth layers so heart looks solid when rotating Y-axis
  const zLayers = [-48, -24, 0, 24, 48];

  pts.forEach((pt, idx) => {
    zLayers.forEach((tz, li) => {
      const cube = document.createElement('div');
      cube.className = 'cube';

      const spinDur = (2.5 + Math.random() * 2.5).toFixed(2);
      const spinDelay = (Math.random() * -4).toFixed(2);
      // Vary color by Z layer for depth effect
      const colIdx = (idx + li) % colors.length;
      const col = colors[colIdx];

      // Dim outer layers slightly for depth feel
      const layerOpacity = 0.6 + 0.08 * (zLayers.length - Math.abs(li - 2));

      cube.style.cssText = `
        --tx: ${pt.x - 9}px;
        --ty: ${pt.y - 9}px;
        --tz: ${tz}px;
        --spin-dur: ${spinDur}s;
        --spin-delay: ${spinDelay}s;
        left: 0; top: 0;
        opacity: ${layerOpacity.toFixed(2)};
      `;

      const faces = ['front','back','left','right','top','bottom'];
      faces.forEach(f => {
        const face = document.createElement('div');
        face.className = `face ${f}`;
        face.style.background = `linear-gradient(135deg, ${col[0]}cc, ${col[1]}bb)`;
        cube.appendChild(face);
      });

      container.appendChild(cube);
    });
  });
}

// ─────────────────────────────────────────────
//  SCREEN 3 — ORBIT PHOTOS
// ─────────────────────────────────────────────

function buildOrbit() {
  const ring = document.getElementById('orbit-ring');
  ring.innerHTML = '';

  photos.forEach((photo, idx) => {
    const startDeg = (idx / photos.length) * 360;
    const orbitDur = 10 + idx * 1.5; // varied speeds, faster inside heart

    const item = document.createElement('div');
    item.className = 'orbit-item';
    item.style.cssText = `
      --start-deg: ${startDeg}deg;
      --orbit-dur: ${orbitDur}s;
    `;

    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.caption;
    img.draggable = false;

    item.appendChild(img);
    ring.appendChild(item);

    // Lightbox on click
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(photo.src, photo.caption);
    });
  });
}

// ─────────────────────────────────────────────
//  LIGHTBOX
// ─────────────────────────────────────────────

function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption;
  lb.classList.remove('hidden');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.getElementById('lightbox-img').src = '';
}

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
document.getElementById('lightbox-backdrop').addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
