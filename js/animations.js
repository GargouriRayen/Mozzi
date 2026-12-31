/* ==========================================================================
   JUSTE NOUS — Animations, étoiles, révélations au défilement & compte à rebours
   ========================================================================== */
window.JNModules = window.JNModules || {};

window.JNModules.animations = function initAnimations() {
  const JN = window.JN;
  const reduced = JN.reducedMotion;

  /* --- Champ d'étoiles & poussière dorée ---------------------------------- */
  const canvas = document.getElementById('starfield');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, dpr = 1;
    let stars = [], motes = [];
    let rafId = null;
    let lastTime = 0;

    function buildParticles() {
      const area = width * height;
      const density = Math.min(1, Math.max(0.45, area / (1440 * 900)));
      const starCount = Math.round((JN.isMobile ? 46 : 95) * density);
      const moteCount = Math.round((JN.isMobile ? 10 : 22) * density);

      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.15 + 0.35,
        a: Math.random() * 0.5 + 0.15,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.6 + 0.25
      }));
      motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.7 + 0.8,
        vy: -(Math.random() * 0.12 + 0.04),
        vx: (Math.random() - 0.5) * 0.07,
        a: Math.random() * 0.35 + 0.12,
        phase: Math.random() * Math.PI * 2
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
      if (reduced) draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;

      for (const s of stars) {
        const twinkle = reduced ? 1 : 0.7 + 0.3 * Math.sin(t * s.speed + s.phase);
        ctx.beginPath();
        ctx.fillStyle = `rgba(250, 244, 237, ${(s.a * twinkle).toFixed(3)})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const m of motes) {
        const glow = reduced ? 1 : 0.65 + 0.35 * Math.sin(t * 0.7 + m.phase);
        ctx.beginPath();
        ctx.fillStyle = `rgba(214, 183, 122, ${(m.a * glow).toFixed(3)})`;
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(time) {
      const dt = Math.min(48, time - lastTime || 16);
      lastTime = time;
      for (const m of motes) {
        m.x += m.vx * dt * 0.06;
        m.y += m.vy * dt * 0.06;
        if (m.y < -8) { m.y = height + 8; m.x = Math.random() * width; }
        if (m.x < -8) m.x = width + 8;
        if (m.x > width + 8) m.x = -8;
      }
      draw(time);
      rafId = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener('resize', JN.debounce(resize, 220), { passive: true });

    if (!reduced) {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(loop);
        }
      });
      rafId = requestAnimationFrame(loop);
    }
  }

  /* --- Halo discret suivant le curseur (desktop uniquement) ---------------- */
  const glow = document.getElementById('cursor-glow');
  if (glow && !reduced && window.matchMedia('(pointer: fine)').matches) {
    let targetX = -500, targetY = -500, curX = -500, curY = -500, active = false, running = false;
    const move = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) { active = true; glow.style.opacity = '1'; }
      if (!running) { running = true; requestAnimationFrame(tick); }
    };
    function tick() {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      glow.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      if (Math.abs(targetX - curX) > 0.5 || Math.abs(targetY - curY) > 0.5) {
        requestAnimationFrame(tick);
      } else {
        running = false;
      }
    }
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', () => { glow.style.opacity = '0'; active = false; });
  }

  /* --- Révélations au défilement ------------------------------------------- */
  let revealIO = null;
  if ('IntersectionObserver' in window && !reduced) {
    revealIO = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }
  JN.observeReveals = function observeReveals(scope) {
    const els = (scope || document).querySelectorAll('[data-reveal]');
    if (!revealIO) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    els.forEach((el) => { if (!el.classList.contains('is-visible')) revealIO.observe(el); });
  };
  JN.observeReveals(document);

  /* --- Lettre : révélation progressive paragraphe par paragraphe ------------ */
  const letterPaper = document.getElementById('letter-paper');
  const paragraphs = Array.from(document.querySelectorAll('#letter-body p'));
  const signoff = document.getElementById('letter-signoff');
  let letterTimers = [];

  function clearLetterTimers() {
    letterTimers.forEach(clearTimeout);
    letterTimers = [];
  }

  function revealLetterSequentially() {
    clearLetterTimers();
    paragraphs.forEach((p, i) => {
      p.classList.remove('is-revealed');
      letterTimers.push(setTimeout(() => p.classList.add('is-revealed'), reduced ? 0 : 130 + i * 210));
    });
    if (signoff) {
      signoff.classList.remove('is-revealed');
      letterTimers.push(setTimeout(() => signoff.classList.add('is-revealed'), reduced ? 0 : 180 + paragraphs.length * 210));
    }
  }

  if (letterPaper && paragraphs.length) {
    if ('IntersectionObserver' in window) {
      const letterIO = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealLetterSequentially();
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.16 });
      letterIO.observe(letterPaper);
    } else {
      revealLetterSequentially();
    }
  }
  JN.revealLetter = revealLetterSequentially;

  /* --- Compteur de temps depuis le début de notre relation ----------------- */
  initTogetherCounter(JN);

  /* --- Célébration de particules dorées ------------------------------------ */
  JN.celebrate = function celebrate() { runCelebration(JN, reduced); };
};

function initTogetherCounter(JN) {
  const daysEl = document.getElementById('finale-year');
  const captionEl = document.getElementById('finale-year-caption');
  const labelEl = document.getElementById('finale-countdown-label');
  const countdownEl = document.getElementById('countdown');
  if (!daysEl || !countdownEl) return;

  const parts = String(JN.content.config.relationshipStart || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    countdownEl.hidden = true;
    return;
  }
  // Date locale (00:00) pour éviter tout décalage de fuseau horaire.
  const start = new Date(parts[0], parts[1] - 1, parts[2], 0, 0, 0);
  if (Number.isNaN(start.getTime())) {
    countdownEl.hidden = true;
    return;
  }

  countdownEl.innerHTML = `
    <div class="countdown__unit"><span class="countdown__value" data-cd="hours">00</span><span class="countdown__name">Heures</span></div>
    <div class="countdown__unit"><span class="countdown__value" data-cd="minutes">00</span><span class="countdown__name">Minutes</span></div>
    <div class="countdown__unit"><span class="countdown__value" data-cd="seconds">00</span><span class="countdown__name">Secondes</span></div>
  `;
  if (labelEl) labelEl.textContent = JN.content.finale.countdownLabel;
  if (captionEl) captionEl.textContent = JN.content.finale.daysUnitLabel;

  const fields = {
    hours: countdownEl.querySelector('[data-cd="hours"]'),
    minutes: countdownEl.querySelector('[data-cd="minutes"]'),
    seconds: countdownEl.querySelector('[data-cd="seconds"]')
  };

  function update() {
    const diff = Math.max(0, Date.now() - start.getTime());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    daysEl.textContent = String(days);
    fields.hours.textContent = String(hours).padStart(2, '0');
    fields.minutes.textContent = String(minutes).padStart(2, '0');
    fields.seconds.textContent = String(seconds).padStart(2, '0');
  }
  update();
  setInterval(update, 1000);
}

function runCelebration(JN, reduced) {
  const canvas = document.getElementById('celebration-canvas');
  if (!canvas || reduced) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth, h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const palette = ['#D6B77A', '#FAF4ED', '#D8A0AA', '#C98A9B'];
  const particles = Array.from({ length: 95 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4.2 + 1.2;
    return {
      x: w * (0.2 + Math.random() * 0.6),
      y: h * (0.35 + Math.random() * 0.25),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.5,
      size: Math.random() * 2.6 + 1,
      life: 1,
      decay: Math.random() * 0.008 + 0.006,
      color: palette[Math.floor(Math.random() * palette.length)],
      spin: Math.random() * 0.2
    };
  });

  let raf;
  function frame() {
    ctx.clearRect(0, 0, w, h);
    let alive = false;
    for (const p of particles) {
      if (p.life <= 0) continue;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.vx *= 0.992;
      p.life -= p.decay;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (alive) raf = requestAnimationFrame(frame);
    else { ctx.clearRect(0, 0, w, h); cancelAnimationFrame(raf); }
  }
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(frame);
}
