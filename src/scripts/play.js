// The player loads only after a click, so YouTube sets nothing before that.
document.addEventListener('click', (e) => {
  const b = e.target.closest('.play'); if (!b) return;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0`;
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin'; f.title = b.getAttribute('aria-label'); f.className = 'player';
  b.replaceWith(f); f.focus();
});
