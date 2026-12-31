/* ==========================================================================
   JUSTE NOUS — Musée photo & lightbox
   ========================================================================== */
window.JNModules = window.JNModules || {};

window.JNModules.gallery = function initGallery() {
  const JN = window.JN;
  const data = JN.content.gallery;
  const grid = document.getElementById('memory-grid');
  const lightbox = document.getElementById('lightbox');
  if (!grid || !lightbox) return;

  const memories = Array.isArray(data.memories) ? data.memories : [];
  const failed = new Set();
  let current = 0;
  let lastFocused = null;

  const lbImage = document.getElementById('lightbox-image');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDate = document.getElementById('lightbox-date');
  const lbDesc = document.getElementById('lightbox-description');
  const lbCounter = document.getElementById('lightbox-counter');

  function placeholder(label) {
    const div = document.createElement('div');
    div.className = 'memory-card__placeholder';
    const star = document.createElement('span');
    star.setAttribute('aria-hidden', 'true');
    star.textContent = '✦';
    const text = document.createElement('span');
    text.textContent = label || data.fallbackText || 'Souvenir à venir';
    div.append(star, text);
    return div;
  }

  function render() {
    grid.innerHTML = '';
    memories.forEach((m, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'memory-card';
      card.setAttribute('aria-label', `Agrandir le souvenir : ${m.title || 'Souvenir'}`);
      card.dataset.index = String(index);

      const frame = document.createElement('span');
      frame.className = 'memory-card__frame';
      if (failed.has(index) || !m.image) {
        frame.appendChild(placeholder(m.title));
      } else {
        const img = document.createElement('img');
        img.src = m.image;
        img.alt = m.description || m.caption || m.title || 'Souvenir partagé';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('error', () => {
          failed.add(index);
          frame.innerHTML = '';
          frame.appendChild(placeholder(m.title));
        }, { once: true });
        frame.appendChild(img);
      }

      const zoom = document.createElement('span');
      zoom.className = 'memory-card__zoom';
      zoom.setAttribute('aria-hidden', 'true');
      zoom.innerHTML = JN.icon('maximize-2');

      const caption = document.createElement('span');
      caption.className = 'memory-card__caption';
      const hand = document.createElement('span');
      hand.className = 'memory-card__hand';
      hand.textContent = m.caption || m.title || 'Un souvenir';
      const date = document.createElement('span');
      date.className = 'memory-card__date';
      date.textContent = m.date || '';
      caption.append(hand, date);

      card.append(frame, zoom, caption);
      card.addEventListener('click', () => open(index, card));
      grid.appendChild(card);
    });

    if (!memories.length) {
      const empty = document.createElement('p');
      empty.className = 'section-subtitle';
      empty.textContent = 'Ajoute tes photos dans js/content.js pour remplir ce musée.';
      grid.appendChild(empty);
    }
    JN.refreshIcons();
  }

  function fillLightbox(index) {
    const m = memories[index];
    if (!m) return;
    current = (index + memories.length) % memories.length;
    lbTitle.textContent = m.title || 'Un souvenir';
    lbDate.textContent = m.date || '';
    lbDesc.textContent = m.description || '';
    lbCounter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(memories.length).padStart(2, '0')}`;

    // Cache l'ancienne image pour éviter tout clignotement / icône cassée
    lbImage.hidden = true;
    const oldPlaceholder = lightbox.querySelector('.lightbox__placeholder');
    if (oldPlaceholder) oldPlaceholder.remove();

    if (!m.image || failed.has(current)) {
      lbImage.removeAttribute('src');
      lbImage.hidden = true;
      const ph = placeholder(m.title);
      ph.classList.add('lightbox__placeholder');
      ph.style.height = 'min(62svh, 520px)';
      ph.style.width = 'min(82vw, 560px)';
      ph.style.border = '1px solid rgba(214,183,122,0.25)';
      document.querySelector('.lightbox__media').insertBefore(ph, lbImage.nextSibling);
      return;
    }

    lbImage.onload = () => { lbImage.hidden = false; };
    lbImage.onerror = () => {
      failed.add(current);
      lbImage.hidden = true;
      lbImage.removeAttribute('src');
      const ph = placeholder(m.title);
      ph.classList.add('lightbox__placeholder');
      ph.style.height = 'min(62svh, 520px)';
      ph.style.width = 'min(82vw, 560px)';
      ph.style.border = '1px solid rgba(214,183,122,0.25)';
      const existing = lightbox.querySelector('.lightbox__placeholder');
      if (existing) existing.remove();
      document.querySelector('.lightbox__media').insertBefore(ph, lbImage.nextSibling);
    };
    lbImage.src = m.image;
    lbImage.alt = m.description || m.caption || m.title || 'Souvenir partagé';
    if (lbImage.complete && lbImage.naturalWidth) lbImage.hidden = false;
  }

  function open(index, trigger) {
    if (!memories.length) return;
    lastFocused = trigger || document.activeElement;
    fillLightbox(index);
    lightbox.hidden = false;
    document.body.classList.add('is-locked');
    document.getElementById('lightbox-close').focus();
    JN.playChime('soft');
  }

  function close() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('is-locked');
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function step(delta) {
    if (!memories.length) return;
    fillLightbox(current + delta);
  }

  document.getElementById('lightbox-close').addEventListener('click', close);
  document.getElementById('lightbox-prev').addEventListener('click', () => step(-1));
  document.getElementById('lightbox-next').addEventListener('click', () => step(1));
  lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => el.addEventListener('click', close));

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'Tab') {
      const focusables = Array.from(lightbox.querySelectorAll('button:not([disabled])'));
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Balayage tactile dans la lightbox
  let touchX = 0;
  lightbox.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  render();
};
