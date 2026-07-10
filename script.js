// =========================================================
// NAV: scroll state, mobile toggle, active link highlight
// =========================================================
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

burger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  });
});

const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => a.classList.toggle('active', a.dataset.nav === id));
    }
  });
}, { rootMargin: '-45% 0px -45% 0px' });

sections.forEach(s => navObserver.observe(s));

// =========================================================
// TYPEWRITER — hero role cycling
// =========================================================
const roles = [
  'IT Support Specialist',
  'Network Engineer',
  'System Administrator',
  'Teknisi Jaringan'
];
const twEl = document.getElementById('typewriter');
let roleIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIdx];
  if (!deleting) {
    charIdx++;
    twEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIdx--;
    twEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 60);
}
typeLoop();

// =========================================================
// SCROLL REVEAL
// =========================================================
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      observer.unobserve(entry.target); // hanya animasi sekali
    }
  });
}, {
  threshold: 0.15
});

reveals.forEach(el => observer.observe(el));


// =========================================================
// NETWORK NODE SVG — signature hero visual
// =========================================================
(function buildNetSvg() {
  const svg = document.getElementById('netSvg');
  if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg';
  const W = 500, H = 500;
  const nodeCount = 16;
  const nodes = [];

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 1.5
    });
  }

  // connect each node to its 2 nearest neighbours
  const lines = [];
  nodes.forEach((n, i) => {
    const dists = nodes
      .map((m, j) => ({ j, d: (n.x - m.x) ** 2 + (n.y - m.y) ** 2 }))
      .filter(o => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    dists.forEach(o => lines.push([i, o.j]));
  });

  lines.forEach(([a, b]) => {
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', nodes[a].x);
    line.setAttribute('y1', nodes[a].y);
    line.setAttribute('x2', nodes[b].x);
    line.setAttribute('y2', nodes[b].y);
    svg.appendChild(line);
  });

  nodes.forEach((n, i) => {
    const circle = document.createElementNS(NS, 'circle');
    circle.setAttribute('cx', n.x);
    circle.setAttribute('cy', n.y);
    circle.setAttribute('r', n.r);
    circle.style.animation = `nodePulse ${3 + Math.random() * 3}s ease-in-out infinite`;
    circle.style.animationDelay = `${Math.random() * 2}s`;
    svg.appendChild(circle);
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes nodePulse {
      0%, 100% { opacity: 0.35; r: ${1.5}; }
      50% { opacity: 1; }
    }
  `;
  document.head.appendChild(style);
})();

// =========================================================
// CERTIFICATE LIGHTBOX
// =========================================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.cert-card img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxImg.src = '';
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// =========================================================
// COPY TO CLIPBOARD (email / phone)
// =========================================================
const toast = document.getElementById('toast');
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const value = btn.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(value);
      showToast('Disalin: ' + value);
    } catch {
      showToast('Gagal menyalin, coba salin manual');
    }
  });
});

const themeBtn = document.getElementById("themeToggle");

if (themeBtn) {

  themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

      themeBtn.textContent = "☀️";

    } else {

      themeBtn.textContent = "🌙";

    }

  });

}
window.addEventListener("scroll", () => {

  const winScroll = document.documentElement.scrollTop;

  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

  const scrolled = (winScroll / height) * 100;

  document.getElementById("progressBar").style.width = scrolled + "%";

});
document.addEventListener("mousemove", (e) => {

  document.body.style.setProperty("--x", e.clientX + "px");

  document.body.style.setProperty("--y", e.clientY + "px");

});
document.addEventListener("mousemove", (e) => {

  document.body.style.setProperty("--x", e.clientX + "px");

  document.body.style.setProperty("--y", e.clientY + "px");

});