document.documentElement.classList.add('js');

// Year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// Sticky nav border
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const menu = document.getElementById('menu');
const links = document.getElementById('nav-links');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('open', open);
});
links.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', 'false');
    links.classList.remove('open');
  })
);

// Reveal on scroll
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }),
    { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('in'));
}

// Loom: load the player only when clicked, so the page stays fast
document.querySelectorAll('.video[data-loom]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.loom;
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.loom.com/embed/${id}?autoplay=1&hide_owner=true&hide_share=true`;
    iframe.allow = 'autoplay; fullscreen';
    iframe.allowFullscreen = true;
    iframe.title = btn.getAttribute('aria-label') || 'Loom video';
    const frame = document.createElement('div');
    frame.className = btn.className;
    frame.appendChild(iframe);
    btn.replaceWith(frame);
  }, { once: true });
});
