/* ==========================================================================
   JUSTE NOUS — Page « Toutes nos photos » : grille complète & lightbox
   ========================================================================== */
(function () {
  const C = window.JUSTE_NOUS_CONTENT || {};
  const photos = Array.isArray(window.JUSTE_NOUS_ALL_PHOTOS) ? window.JUSTE_NOUS_ALL_PHOTOS : [];
  const grid = document.getElementById('all-photos-grid');
  const lightbox = document.getElementById('lightbox');
  if (!grid || !lightbox || !photos.length) return;

  const lbImage = document.getElementById('lightbox-image');
  const lbTitle = document.getElementById('lightbox-title');
  const lbName = document.getElementById('lightbox-name');
  const lbCounter = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const subtitle = document.getElementById('all-photos-subtitle');

  // Textes liés à content.js
  document.querySelectorAll('[data-bind]').forEach((el) => {
    const val = String(el.dataset.bind).split('.').reduce((acc, k) => (acc ? acc[k] : undefined), C);
    if (val != null) el.textContent = val;
  });
  closeBtn.setAttribute('aria-label', C.ui ? C.ui.close : 'Fermer');
  prevBtn.setAttribute('aria-label', C.ui ? C.ui.previous : 'Photo précédente');
  nextBtn.setAttribute('aria-label', C.ui ? C.ui.next : 'Photo suivante');
  if (subtitle) subtitle.textContent = `${photos.length} souvenirs à revoir, un par un.`;

  let current = 0;
  let lastFocused = null;

  photos.forEach((photo, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'all-photo';
    btn.setAttribute('aria-label', `Agrandir la photo ${i + 1} sur ${photos.length} : ${photo.label}`);
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = `Souvenir ${i + 1} — ${photo.label}`;
    img.loading = i < 8 ? 'eager' : 'lazy';
    img.decoding = 'async';
    const index = document.createElement('span');
    index.className = 'all-photo__index';
    index.setAttribute('aria-hidden', 'true');
    index.textContent = String(i + 1).padStart(2, '0');
    btn.append(img, index);
    btn.addEventListener('click', () => open(i, btn));
    grid.appendChild(btn);
  });

  function fill(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    lbImage.hidden = true;
    lbImage.onload = () => { lbImage.hidden = false; };
    lbImage.src = photo.src;
    lbImage.alt = `Souvenir ${current + 1} — ${photo.label}`;
    if (lbImage.complete && lbImage.naturalWidth) lbImage.hidden = false;
    lbTitle.textContent = `Souvenir ${String(current + 1).padStart(2, '0')}`;
    lbName.textContent = photo.name;
    lbCounter.textContent = `${current + 1} / ${photos.length}`;
  }

  function open(index, trigger) {
    lastFocused = trigger || document.activeElement;
    fill(index);
    lightbox.hidden = false;
    document.body.classList.add('is-locked');
    closeBtn.focus();
  }

  function close() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('is-locked');
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => fill(current - 1));
  nextBtn.addEventListener('click', () => fill(current + 1));
  lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => el.addEventListener('click', close));

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') fill(current - 1);
    else if (e.key === 'ArrowRight') fill(current + 1);
    else if (e.key === 'Tab') {
      const focusables = Array.from(lightbox.querySelectorAll('button:not([disabled])'));
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  let touchX = 0;
  lightbox.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 55) fill(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  if (window.lucide && window.lucide.createIcons) window.lucide.createIcons();
})();
