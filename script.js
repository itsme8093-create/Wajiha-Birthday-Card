(() => {
  const pages = [...document.querySelectorAll('.page')];
  const dots = [...document.querySelectorAll('.dot')];
  const number = document.getElementById('pageNumber');
  const fill = document.getElementById('progressFill');
  const previous = document.getElementById('prevButton');
  const next = document.getElementById('nextButton');
  const audio = document.getElementById('birthdayAudio');
  const music = document.querySelector('.music-control');
  const musicToggle = document.getElementById('musicToggle');
  const musicLabel = document.getElementById('musicLabel');
  const swipeHint = document.getElementById('swipeHint');
  let current = 0;
  let soundStarted = false;
  let touchStart = null;

  function showPage(index) {
    const target = Math.max(0, Math.min(pages.length - 1, index));
    if (target === current) return;
    if (!(current === 0 && target === 1)) swipeHint.classList.add('dismissed');
    pages[current].classList.remove('active');
    current = target;
    pages[current].classList.add('active');
    number.textContent = String(current + 1).padStart(2, '0');
    fill.style.width = `${((current + 1) / pages.length) * 100}%`;
    dots.forEach((dot, i) => dot.classList.toggle('current', i === current));
    previous.disabled = current === 0;
    next.disabled = current === pages.length - 1;
  }

  function confettiBurst(amount = 90) {
    const layer = document.getElementById('confettiLayer');
    const colors = ['#d894a9', '#e9c6d1', '#b7a6d0', '#f0c9a9', '#d9bd77', '#fff1e4'];
    for (let i = 0; i < amount; i++) {
      const bit = document.createElement('i');
      bit.className = 'confetti';
      bit.style.left = `${Math.random() * 100}%`;
      bit.style.background = colors[Math.floor(Math.random() * colors.length)];
      bit.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
      bit.style.animationDelay = `${Math.random() * .7}s`;
      bit.style.animationDuration = `${2 + Math.random() * 1.5}s`;
      if (Math.random() > .5) bit.style.borderRadius = '50%';
      layer.appendChild(bit);
      window.setTimeout(() => bit.remove(), 4300);
    }
  }

  document.getElementById('openCard').addEventListener('click', async () => {
    document.querySelector('.stage').classList.add('page-flash');
    window.setTimeout(() => document.querySelector('.stage').classList.remove('page-flash'), 750);
    confettiBurst(110);
    if (!soundStarted) {
      soundStarted = true;
      try {
        await audio.play();
        music.classList.remove('paused');
        musicToggle.setAttribute('aria-label', 'Pause birthday music');
        musicLabel.textContent = 'BIRTHDAY SOUNDTRACK';
      } catch (_) {
        musicLabel.textContent = 'TAP ♪ TO PLAY';
        musicToggle.setAttribute('aria-label', 'Play birthday music');
        music.classList.add('paused');
      }
    }
    showPage(1);
  });

  previous.addEventListener('click', () => showPage(current - 1));
  next.addEventListener('click', () => showPage(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => showPage(i)));

  musicToggle.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        music.classList.remove('paused');
        musicToggle.setAttribute('aria-label', 'Pause birthday music');
        musicLabel.textContent = 'BIRTHDAY SOUNDTRACK';
        soundStarted = true;
      } catch (_) {
        musicLabel.textContent = 'AUDIO UNAVAILABLE';
      }
    } else {
      audio.pause();
      music.classList.add('paused');
      musicToggle.setAttribute('aria-label', 'Play birthday music');
      musicLabel.textContent = 'MUSIC PAUSED';
    }
  });
  audio.addEventListener('error', () => {
    music.classList.add('paused');
    musicLabel.textContent = 'AUDIO UNAVAILABLE';
    musicToggle.setAttribute('aria-label', 'Audio unavailable');
  });

  document.getElementById('wishButton').addEventListener('click', () => {
    document.querySelector('.candles').classList.add('out');
    document.getElementById('wishMessage').classList.add('show');
    confettiBurst(65);
    document.querySelector('.cake-scene').classList.add('page-flash');
    window.setTimeout(() => document.querySelector('.cake-scene').classList.remove('page-flash'), 750);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showPage(current + 1);
    if (event.key === 'ArrowLeft') showPage(current - 1);
  });

  document.querySelector('.stage').addEventListener('touchstart', event => {
    const touch = event.changedTouches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  document.querySelector('.stage').addEventListener('touchend', event => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) < 55 || Math.abs(dx) <= Math.abs(dy)) return;
    showPage(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
