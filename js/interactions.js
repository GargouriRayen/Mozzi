/* ==========================================================================
   JUSTE NOUS — Interactions : enveloppes, cartes, vœux & secrets
   ========================================================================== */
window.JNModules = window.JNModules || {};

window.JNModules.interactions = function initInteractions() {
  const JN = window.JN;
  const C = JN.content;

  initIntroEnvelope(JN, C);
  initRereadLetter(JN);
  initWishes(JN, C);
  initFinaleSecret(JN, C);
  initFooterSecret(JN, C);
  initFinalQuestion(JN, C);
};

/* --------------------------------------------------------------------------
   SECTION 01 — Enveloppe d'introduction
   -------------------------------------------------------------------------- */
function initIntroEnvelope(JN, C) {
  const stage = document.querySelector('.envelope-stage');
  const envelope = document.getElementById('intro-envelope');
  const cta = document.getElementById('intro-cta');
  const ctaLabel = cta && cta.querySelector('.btn__label');
  const scrollHint = document.getElementById('intro-scroll');
  if (!envelope || !cta) return;

  let isOpening = false;
  let hasOpened = false;

  if (ctaLabel) ctaLabel.textContent = C.intro.cta;
  const letterLabel = envelope.querySelector('.intro-envelope__letter-label');
  if (letterLabel) letterLabel.textContent = `Pour ${C.config.recipient.main}`;
  if (scrollHint) scrollHint.querySelector('.intro-scroll__text').textContent = JN.content.ui.scroll;

  function open() {
    if (isOpening || hasOpened) return;
    isOpening = true;
    hasOpened = true;
    envelope.disabled = true;
    cta.disabled = true;
    envelope.classList.add('is-open');
    stage.classList.add('is-open');
    envelope.setAttribute('aria-label', 'Enveloppe ouverte');
    JN.sparkleBurst(envelope.querySelector('.intro-envelope__sparkles'), 18, { spread: 130 });
    JN.playChime('open');

    setTimeout(() => {
      if (scrollHint) scrollHint.hidden = false;
      JN.scrollTo('letter');
    }, JN.reducedMotion ? 60 : 1550);

    setTimeout(() => {
      isOpening = false;
      envelope.disabled = false;
      cta.disabled = false;
      if (ctaLabel) ctaLabel.textContent = 'Lire ma lettre';
      cta.onclick = () => JN.scrollTo('letter');
    }, JN.reducedMotion ? 100 : 2600);
  }

  envelope.addEventListener('click', open);
  cta.addEventListener('click', open);
}

/* --------------------------------------------------------------------------
   SECTION 02 — Relire la lettre
   -------------------------------------------------------------------------- */
function initRereadLetter(JN) {
  const btn = document.getElementById('reread-letter');
  if (!btn) return;
  btn.addEventListener('click', () => {
    JN.scrollTo('letter-paper');
    setTimeout(() => JN.revealLetter && JN.revealLetter(), JN.reducedMotion ? 0 : 250);
    JN.playChime('soft');
  });
}

/* --------------------------------------------------------------------------
   SECTION 05 — Cartes de vœux
   -------------------------------------------------------------------------- */
function initWishes(JN, C) {
  const grid = document.getElementById('wishes-grid');
  if (!grid) return;

  (C.wishes.cards || []).forEach((wish, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'wish-card';
    card.dataset.reveal = '';
    card.style.setProperty('--reveal-delay', `${(i % 3) * 0.08}s`);
    card.setAttribute('aria-expanded', 'false');
    card.innerHTML = `
      <span class="wish-card__icon" aria-hidden="true">${JN.icon(wish.icon || 'sparkles')}</span>
      <h3 class="wish-card__title">${JN.escapeHTML(wish.title)}</h3>
      <span class="wish-card__extra"><span>${JN.escapeHTML(wish.extra || '')}</span></span>
      <span class="wish-card__cue" aria-hidden="true">✦</span>
    `;
    card.addEventListener('click', () => {
      const open = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', String(open));
      if (open) {
        JN.sparkleBurst(card, 7, { spread: 70 });
        JN.playChime('soft');
      }
    });
    grid.appendChild(card);
  });

  JN.refreshIcons();
  JN.observeReveals && JN.observeReveals(grid);
}

/* --------------------------------------------------------------------------
   SECTION 06 — Message final caché
   -------------------------------------------------------------------------- */
function initFinaleSecret(JN, C) {
  const btn = document.getElementById('finale-reveal-btn');
  const secret = document.getElementById('finale-secret');
  const content = document.getElementById('finale-secret-content');
  const signature = document.getElementById('finale-secret-signature');
  const finale = document.getElementById('finale');
  if (!btn || !secret || !content) return;

  (C.finale.hiddenMessage || []).forEach((line, i) => {
    const p = document.createElement('p');
    p.textContent = line;
    p.style.animationDelay = `${0.15 + i * 0.45}s`;
    content.appendChild(p);
  });
  if (signature) signature.textContent = C.finale.signature;

  btn.addEventListener('click', () => {
    btn.hidden = true;
    finale.classList.add('is-dimmed');
    secret.hidden = false;
    JN.sparkleBurst(btn.parentElement, 22, { spread: 220, origin: 'center' });
    JN.playChime('open');
    if (JN.celebrate) setTimeout(JN.celebrate, 160);
    JN.scrollTo('finale-secret');
  });
}

/* --------------------------------------------------------------------------
   Pied de page — petit secret caché
   -------------------------------------------------------------------------- */
function initFooterSecret(JN, C) {
  const btn = document.getElementById('footer-secret');
  const msg = document.getElementById('footer-secret-message');
  if (!btn || !msg) return;
  btn.addEventListener('click', () => {
    msg.hidden = !msg.hidden;
    btn.setAttribute('aria-expanded', String(!msg.hidden));
    if (!msg.hidden) {
      msg.textContent = C.finale.secret.message;
      JN.sparkleBurst(btn.parentElement, 10, { spread: 80, origin: 'center' });
      JN.playChime('sparkle');
    }
  });
}

/* --------------------------------------------------------------------------
   SECTION 07 — « Nzidou na3mlou memories sme7? »
   Le bouton « Non » esquive systématiquement le curseur, le doigt et le clavier.
   -------------------------------------------------------------------------- */
function initFinalQuestion(JN, C) {
  const yesBtn = document.getElementById('question-yes');
  const noBtn = document.getElementById('question-no');
  const stage = document.getElementById('question-stage');
  const taunt = document.getElementById('question-taunt');
  const answer = document.getElementById('question-answer');
  if (!yesBtn || !noBtn || !stage) return;

  const cfg = C.finalQuestion;
  const taunts = Array.isArray(cfg.noTaunts) && cfg.noTaunts.length ? cfg.noTaunts : ['Essaye encore 😌'];
  let dodges = 0;
  let lastDodge = 0;
  let placed = false;
  let prev = null;

  function overlaps(a, b, pad) {
    return !(a.right + pad < b.left || a.left - pad > b.right || a.bottom + pad < b.top || a.top - pad > b.bottom);
  }

  function dodge() {
    const now = performance.now();
    if (now - lastDodge < 220) return;
    lastDodge = now;

    const w = noBtn.offsetWidth || 110;
    const h = noBtn.offsetHeight || 48;
    const margin = 14;
    const maxX = Math.max(margin, window.innerWidth - w - margin);
    const maxY = Math.max(margin, window.innerHeight - h - 86);

    if (!placed) {
      // Garde la place du bouton dans la mise en page pour ne pas déplacer « Oui »
      const ghost = document.createElement('span');
      ghost.className = 'question-no-ghost';
      ghost.style.width = `${w}px`;
      ghost.style.height = `${h}px`;
      ghost.setAttribute('aria-hidden', 'true');
      noBtn.parentNode.insertBefore(ghost, noBtn);
      placed = true;
      noBtn.classList.add('is-roaming');
    }

    const avoid = [yesBtn.getBoundingClientRect()];
    const heading = document.getElementById('last-question-heading');
    if (heading) avoid.push(heading.getBoundingClientRect());
    const controls = document.querySelector('.floating-controls');
    if (controls) avoid.push(controls.getBoundingClientRect());

    let chosen = null;
    for (let attempt = 0; attempt < 45; attempt++) {
      const x = margin + Math.random() * (maxX - margin);
      const y = margin + Math.random() * (maxY - margin);
      const rect = { left: x, top: y, right: x + w, bottom: y + h };
      if (avoid.some((r) => overlaps(rect, r, 18))) continue;
      if (prev && Math.hypot(x - prev.x, y - prev.y) < 110) continue;
      chosen = rect;
      break;
    }
    if (!chosen) {
      // Repli : coin le plus éloigné du bouton « Oui »
      const yesRect = yesBtn.getBoundingClientRect();
      chosen = yesRect.left < window.innerWidth / 2
        ? { left: maxX, top: margin, right: maxX + w, bottom: margin + h }
        : { left: margin, top: margin, right: margin + w, bottom: margin + h };
    }
    prev = { x: chosen.left, y: chosen.top };

    noBtn.classList.remove('is-darting');
    void noBtn.offsetWidth; // redémarre la transition
    noBtn.style.left = `${Math.round(chosen.left)}px`;
    noBtn.style.top = `${Math.round(chosen.top)}px`;
    noBtn.style.transform = `rotate(${(Math.random() * 20 - 10).toFixed(1)}deg)`;
    noBtn.classList.add('is-darting');
    JN.playChime('sparkle');

    dodges++;
    if (taunt) {
      taunt.textContent = taunts[(dodges - 1) % taunts.length];
      taunt.classList.remove('is-visible');
      void taunt.offsetWidth;
      taunt.classList.add('is-visible');
    }
  }

  ['pointerenter', 'mouseenter', 'focus', 'touchstart', 'click'].forEach((evt) => {
    noBtn.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dodge();
    }, { passive: false });
  });
  noBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      dodge();
    }
  });

  window.addEventListener('resize', () => {
    if (!placed) return;
    const r = noBtn.getBoundingClientRect();
    const maxX = Math.max(14, window.innerWidth - (noBtn.offsetWidth || 110) - 14);
    const maxY = Math.max(14, window.innerHeight - (noBtn.offsetHeight || 48) - 86);
    noBtn.style.left = `${Math.round(Math.min(Math.max(14, r.left), maxX))}px`;
    noBtn.style.top = `${Math.round(Math.min(Math.max(14, r.top), maxY))}px`;
  }, { passive: true });

  yesBtn.addEventListener('click', () => {
    yesBtn.hidden = true;
    noBtn.hidden = true;
    const ghost = stage.querySelector('.question-no-ghost');
    if (ghost) ghost.remove();
    if (taunt) taunt.textContent = '';
    if (answer) answer.hidden = false;
    JN.sparkleBurst(yesBtn.parentElement, 26, { spread: 240, origin: 'center' });
    JN.playChime('open');
    if (JN.celebrate) setTimeout(JN.celebrate, 140);
    if (answer) JN.scrollTo(answer);
  });
}
