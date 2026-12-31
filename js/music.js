/* ==========================================================================
   JUSTE NOUS — Lecteur de musique (sans lecture automatique)
   ========================================================================== */
window.JNModules = window.JNModules || {};

window.JNModules.music = function initMusic() {
  const JN = window.JN;
  const cfg = JN.content.config;
  const player = document.getElementById('music-player');
  const toggle = document.getElementById('music-toggle');
  const muteBtn = document.getElementById('music-mute');
  const tooltip = document.getElementById('music-tooltip');
  if (!player || !toggle) return;

  const audio = new Audio();
  audio.preload = 'none';
  audio.loop = true;
  audio.volume = 0.55;

  const sources = [cfg.audioPrimary, cfg.audioFallback].filter(Boolean);
  let sourceIndex = -1;
  // Si `audioAvailable === false`, on ne tente aucun chargement (évite une erreur 404).
  let unavailable = cfg.audioAvailable === false;
  let muted = false;
  let tooltipTimer = null;

  const trackLabel = cfg.trackTitle || 'Musique';

  function showTooltip(text, persistent) {
    if (!tooltip) return;
    clearTimeout(tooltipTimer);
    tooltip.textContent = text;
    tooltip.classList.add('is-visible');
    if (!persistent) {
      tooltipTimer = setTimeout(() => tooltip.classList.remove('is-visible'), 3200);
    }
  }

  function syncUI() {
    const playing = !audio.paused && !audio.ended;
    player.classList.toggle('is-playing', playing);
    player.classList.toggle('is-muted', muted);
    player.classList.toggle('is-unavailable', unavailable);
    toggle.setAttribute('aria-pressed', String(playing));
    toggle.setAttribute('aria-label', playing ? JN.content.ui.musicPause : JN.content.ui.musicPlay);
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.setAttribute('aria-label', muted ? 'Réactiver le son' : 'Couper le son');
    if (muteBtn) muteBtn.innerHTML = JN.icon(muted ? 'volume-x' : 'volume-2');
    toggle.innerHTML = playing && muted
      ? JN.icon('volume-x')
      : JN.icon('music-2') + (playing ? '<span class="music-player__bars" aria-hidden="true"><i></i><i></i><i></i></span>' : '');
    JN.refreshIcons();
  }

  function loadNext() {
    sourceIndex++;
    if (sourceIndex >= sources.length) {
      unavailable = true;
      showTooltip(`${JN.content.ui.musicUnavailable} (${cfg.audioPrimary})`, true);
      syncUI();
      return false;
    }
    audio.src = sources[sourceIndex];
    audio.load();
    return true;
  }

  audio.addEventListener('error', () => {
    // Tente une éventuelle source de repli, puis affiche un état clair.
    if (sourceIndex + 1 < sources.length) {
      loadNext();
      audio.play().catch(() => {});
    } else {
      unavailable = true;
      audio.pause();
      showTooltip(`${JN.content.ui.musicUnavailable} (${cfg.audioPrimary})`, true);
      syncUI();
    }
  });

  audio.addEventListener('play', syncUI);
  audio.addEventListener('pause', syncUI);

  toggle.addEventListener('click', () => {
    if (unavailable) {
      showTooltip(`${JN.content.ui.musicUnavailable} (${cfg.audioPrimary})`, false);
      return;
    }
    if (!audio.src && !loadNext()) return;

    if (!audio.paused) {
      audio.pause();
      showTooltip(`${trackLabel} — en pause`);
    } else {
      audio.play().then(() => {
        showTooltip(muted ? `${trackLabel} — son coupé` : `${trackLabel} ✦`);
      }).catch((err) => {
        if (audio.error || err?.name === 'NotSupportedError') {
          unavailable = true;
          showTooltip(`${JN.content.ui.musicUnavailable} (${cfg.audioPrimary})`, true);
          syncUI();
        } else {
          showTooltip('Re-clique pour lancer la musique ✦');
        }
      });
    }
  });

  muteBtn.addEventListener('click', () => {
    muted = !muted;
    audio.muted = muted;
    showTooltip(muted ? 'Son coupé' : `${trackLabel} — son réactivé`);
    syncUI();
  });

  // Exposé pour que les petits effets sonores respectent le bouton muet
  JN.music = {
    isMuted: () => muted || unavailable,
    toggle: () => toggle.click()
  };

  syncUI();
};
