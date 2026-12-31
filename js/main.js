/* ==========================================================================
   JUSTE NOUS — Bootstrap, utilitaires partagés & navigation
   ========================================================================== */
(function () {
  const C = window.JUSTE_NOUS_CONTENT;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const JN = window.JN = {
    content: C,
    reducedMotion,
    isMobile: window.innerWidth <= 768,

    escapeHTML(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    resolve(path) {
      return String(path).split('.').reduce((acc, key) => (acc ? acc[key] : undefined), C);
    },

    icon(name) {
      return `<i data-lucide="${JN.escapeHTML(name)}" aria-hidden="true"></i>`;
    },

    refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    },

    debounce(fn, wait) {
      let timer;
      return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), wait);
      };
    },

    scrollTo(target) {
      const el = typeof target === 'string' ? document.getElementById(target) || document.querySelector(target) : target;
      if (!el) return;
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    },

    /* Étincelles dorées légères lors d'une interaction */
    sparkleBurst(container, count, options) {
      if (!container || reducedMotion) return;
      const opts = options || {};
      const spread = opts.spread || 110;
      const origin = opts.origin || 'center';
      for (let i = 0; i < count; i++) {
        const bit = document.createElement('span');
        bit.className = 'sparkle-bit';
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const dist = spread * (0.45 + Math.random() * 0.65);
        bit.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        bit.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
        if (origin === 'center') {
          bit.style.left = `${35 + Math.random() * 30}%`;
          bit.style.top = `${35 + Math.random() * 30}%`;
        }
        bit.style.animationDelay = `${Math.random() * 0.18}s`;
        bit.style.width = bit.style.height = `${3 + Math.random() * 3}px`;
        container.appendChild(bit);
        setTimeout(() => bit.remove(), 1400);
      }
    },

    /* Petit carillon synthétisé, uniquement après une action explicite */
    playChime(type) {
      if (JN.music && JN.music.isMuted()) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      try {
        if (!JN._audioCtx) JN._audioCtx = new AudioCtx();
        const ctx = JN._audioCtx;
        if (ctx.state === 'suspended') ctx.resume();
        const notes = type === 'open' ? [523.25, 659.25, 783.99]
          : type === 'sparkle' ? [783.99, 1046.5]
          : [659.25];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          const start = ctx.currentTime + i * 0.075;
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(0.035, start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65);
          osc.connect(gain).connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.7);
        });
      } catch (_) { /* Audio optionnel : jamais bloquant */ }
    }
  };

  function bindStaticText() {
    document.querySelectorAll('[data-bind]').forEach((el) => {
      const value = JN.resolve(el.dataset.bind);
      if (value != null) el.textContent = value;
    });

    const introEyebrow = document.getElementById('intro-eyebrow');
    if (introEyebrow) introEyebrow.textContent = C.intro.eyebrow;
    const introSubtitle = document.getElementById('intro-subtitle');
    if (introSubtitle) introSubtitle.textContent = C.intro.subtitle;
    const introSignature = document.getElementById('intro-signature');
    if (introSignature) introSignature.textContent = C.intro.signature;

    const heading = document.getElementById('intro-heading');
    if (heading) {
      const text = C.intro.heading;
      const name = C.config.recipient.main;
      const idx = name ? text.indexOf(name) : -1;
      if (idx > -1) {
        heading.innerHTML = `<span>${JN.escapeHTML(text.slice(0, idx))}</span> <em>${JN.escapeHTML(text.slice(idx))}</em>`;
      } else {
        heading.textContent = text;
      }
    }

    const letterBody = document.getElementById('letter-body');
    if (letterBody) {
      letterBody.innerHTML = '';
      (C.letter.paragraphs || []).forEach((line) => {
        const p = document.createElement('p');
        p.textContent = line;
        if (/^Mais au milieu|Et c’est justement|Je t’aime/.test(line)) p.classList.add('is-emphasis');
        letterBody.appendChild(p);
      });
    }

    const letterSignoff = document.getElementById('letter-signoff');
    if (letterSignoff) {
      letterSignoff.innerHTML = `<span>${JN.escapeHTML(C.letter.signoff)}</span><strong>${JN.escapeHTML(C.letter.signature)}</strong>`;
    }

    const lightboxClose = document.getElementById('lightbox-close');
    if (lightboxClose) lightboxClose.setAttribute('aria-label', C.ui.close);
    const lbPrev = document.getElementById('lightbox-prev');
    if (lbPrev) lbPrev.setAttribute('aria-label', C.ui.previous);
    const lbNext = document.getElementById('lightbox-next');
    if (lbNext) lbNext.setAttribute('aria-label', C.ui.next);
    const backTop = document.getElementById('back-to-top');
    if (backTop) backTop.setAttribute('aria-label', C.ui.backToTop);
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) musicToggle.setAttribute('aria-label', C.ui.musicPlay);
  }

  function buildChapterRail() {
    const rail = document.getElementById('chapter-rail');
    if (!rail) return;
    const sections = Array.from(document.querySelectorAll('.section[data-section]'));
    const label = document.createElement('span');
    label.className = 'chapter-rail__label';
    label.id = 'chapter-label';
    label.textContent = sections[0] ? `${sections[0].dataset.section} · ${sections[0].dataset.title}` : '';
    rail.appendChild(label);

    sections.forEach((sec) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'chapter-dot';
      dot.dataset.target = sec.id;
      dot.title = `${sec.dataset.section} — ${sec.dataset.title}`;
      dot.setAttribute('aria-label', `Aller à ${sec.dataset.title}`);
      dot.addEventListener('click', () => JN.scrollTo(sec.id));
      rail.appendChild(dot);
    });
  }

  function initNavigation() {
    const header = document.getElementById('site-header');
    const rail = document.getElementById('chapter-rail');
    const label = document.getElementById('chapter-label');
    const progressBar = document.getElementById('mobile-progress-bar');
    const backToTop = document.getElementById('back-to-top');
    const dots = Array.from(document.querySelectorAll('.chapter-dot'));
    const sections = Array.from(document.querySelectorAll('.section[data-section]'));

    function setActive(sec) {
      if (!sec) return;
      if (label) label.textContent = `${sec.dataset.section} · ${sec.dataset.title}`;
      dots.forEach((d) => d.classList.toggle('is-active', d.dataset.target === sec.id));
    }

    if ('IntersectionObserver' in window) {
      const sectionIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target); });
      }, { rootMargin: '-38% 0px -48% 0px', threshold: 0 });
      sections.forEach((s) => sectionIO.observe(s));

      const intro = document.getElementById('intro');
      if (intro && header) {
        const introIO = new IntersectionObserver((entries) => {
          header.classList.toggle('is-visible', !entries[0].isIntersecting);
        }, { threshold: 0.2 });
        introIO.observe(intro);
      }
    } else if (header) {
      header.classList.add('is-visible');
    }

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressBar) progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
      if (backToTop) backToTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { JN.isMobile = window.innerWidth <= 768; onScroll(); }, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        JN.scrollTo('intro');
        JN.playChime('soft');
      });
    }

    document.querySelector('.brand').addEventListener('click', (e) => {
      e.preventDefault();
      JN.scrollTo('intro');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindStaticText();
    buildChapterRail();
    JN.refreshIcons();

    const modules = window.JNModules;
    if (modules.animations) modules.animations();
    if (modules.gallery) modules.gallery();
    if (modules.interactions) modules.interactions();
    if (modules.music) modules.music();

    initNavigation();
    JN.refreshIcons();
  });
})();
