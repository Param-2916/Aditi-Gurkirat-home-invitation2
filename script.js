(() => {
  const data = window.INVITATION;
  document.getElementById('events').innerHTML = data.events.map((e, i) => `
    <article class="event ${e.style} reveal" aria-labelledby="${e.style}-title">
      <p class="event__number">Event ${String(i + 1).padStart(2, '0')}</p>
      <h3 id="${e.style}-title">${e.name}</h3>
      <p class="date" aria-label="${e.day} ${e.month} ${e.year}">
        <b>${e.day}</b>
        <span>${e.month}<br>${e.year}</span>
      </p>
      <p class="place">${data.location}</p>
    </article>`).join('');

  const opening = document.getElementById('opening');
  const rest = [document.getElementById('invitation'), document.querySelector('footer')];
  const music = document.getElementById('background-music');
  const musicControl = document.getElementById('music-control');
  let musicUnavailable = false;
  rest.forEach(el => el.inert = true);
  document.body.classList.add('locked');

  function syncMusicControl() {
    if (musicUnavailable) {
      musicControl.classList.remove('is-playing');
      musicControl.setAttribute('aria-pressed', 'false');
      musicControl.setAttribute('aria-label', 'Background music unavailable');
      return;
    }

    const playing = !music.paused && !music.ended;
    musicControl.classList.toggle('is-playing', playing);
    musicControl.setAttribute('aria-pressed', String(playing));
    musicControl.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
  }

  function startMusic() {
    music.play().catch(syncMusicControl);
  }

  music.addEventListener('play', syncMusicControl);
  music.addEventListener('pause', syncMusicControl);
  music.addEventListener('ended', syncMusicControl);
  music.addEventListener('error', () => {
    musicUnavailable = true;
    musicControl.disabled = true;
    syncMusicControl();
    musicControl.title = 'Add public/music.mp3 to enable background music';
  });

  musicControl.addEventListener('click', () => {
    if (music.paused) startMusic();
    else music.pause();
  });

  document.getElementById('open').addEventListener('click', () => {
    scrollTo(0, 0);
    opening.classList.add('gone');
    document.body.classList.remove('locked');
    rest.forEach(el => el.inert = false);
    musicControl.hidden = false;
    startMusic();
    document.querySelector('.couple').focus({ preventScroll: true });
    setTimeout(() => opening.hidden = true, 1100);
    watch();
  }, { once: true });

  function watch() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) return items.forEach(el => el.classList.add('in'));
    const io = new IntersectionObserver(list => list.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    }), { threshold: 0.12 });
    items.forEach(el => io.observe(el));
  }
})();
