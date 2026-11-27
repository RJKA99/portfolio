// Turns <div data-carousel> with several <figure>s into one frame that slides
// between them every INTERVAL ms. Dots on the image show which one is showing
// (filled = current) and switch to it when clicked. Pauses while hovered,
// focused, off-screen or in a background tab, and never auto-advances for people
// who ask for reduced motion.
const INTERVAL = 5000;

export function initCarousels() {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const slides = [...root.querySelectorAll(':scope > figure')];
    if (slides.length < 2) return;

    const captions = slides.map((s) => s.querySelector('figcaption')?.textContent.trim() ?? '');
    slides.forEach((s) => s.querySelector('figcaption')?.remove());

    const viewport = document.createElement('div');
    viewport.className = 'car-viewport';
    const track = document.createElement('div');
    track.className = 'car-track';
    slides.forEach((s) => track.append(s));

    const dots = document.createElement('div');
    dots.className = 'car-dots';
    const buttons = slides.map((slide, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'car-dot';
      const fi = document.documentElement.lang === 'fi';
      b.setAttribute('aria-label', `${fi ? 'Kuva' : 'Screenshot'} ${i + 1} ${fi ? '/' : 'of'} ${slides.length}: ${slide.dataset.label || captions[i]}`);
      b.addEventListener('click', () => go(i));
      dots.append(b);
      return b;
    });

    const caption = document.createElement('p');
    caption.className = 'car-caption';
    caption.setAttribute('aria-live', 'polite');

    viewport.append(track, dots);
    root.append(viewport, caption);

    let index = 0;
    let timer = null;
    let hovered = false;
    let focused = false;
    let visible = false;

    function running() {
      return !reduceMotion && !hovered && !focused && visible && !document.hidden;
    }

    function render() {
      track.style.transform = `translateX(${-index * 100}%)`;
      slides.forEach((s, i) => {
        s.setAttribute('aria-hidden', String(i !== index));
        s.inert = i !== index;
      });
      buttons.forEach((b, i) => b.setAttribute('aria-current', String(i === index)));
      caption.textContent = captions[index];
    }

    function schedule() {
      clearTimeout(timer);
      if (running()) timer = setTimeout(() => go((index + 1) % slides.length), INTERVAL);
      render();
    }

    function go(i) {
      index = i;
      schedule();
    }

    viewport.addEventListener('mouseenter', () => { hovered = true; schedule(); });
    viewport.addEventListener('mouseleave', () => { hovered = false; schedule(); });
    root.addEventListener('focusin', () => { focused = true; schedule(); });
    root.addEventListener('focusout', (e) => {
      if (!root.contains(e.relatedTarget)) { focused = false; schedule(); }
    });
    document.addEventListener('visibilitychange', schedule);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }, { threshold: 0.4 }).observe(root);

    schedule();
  });
}
