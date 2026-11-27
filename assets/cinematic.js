(() => {
  const story = document.querySelector('#story');
  const film = document.querySelector('#serumFilm');
  const frame = document.querySelector('#serumFrame');
  const frameCount = 16;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;

  // Preload the 16 photorealistic frames so scroll playback stays responsive.
  const frames = Array.from({length: frameCount}, (_, i) => {
    const img = new Image();
    img.src = `assets/serum-frames/frame-${String(i + 1).padStart(2, '0')}.webp`;
    return img;
  });

  function updateFilm() {
    if (story && film && frame && !reduceMotion) {
      const rect = story.getBoundingClientRect();
      const total = Math.max(story.offsetHeight - window.innerHeight, 1);
      const travelled = Math.min(Math.max(-rect.top, 0), total);
      const progress = travelled / total;
      const index = Math.min(frameCount - 1, Math.floor(progress * frameCount));
      if (frame.dataset.frame !== String(index)) {
        frame.src = frames[index].src;
        frame.dataset.frame = String(index);
      }
      film.style.opacity = (rect.bottom > 0 && rect.top < window.innerHeight) ? '1' : '0';
    }
    ticking = false;
  }
  function onScroll() {
    if (!ticking) { window.requestAnimationFrame(updateFilm); ticking = true; }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);
  updateFilm();

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), {threshold:.18});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();
