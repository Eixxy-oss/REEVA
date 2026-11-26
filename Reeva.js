// Navbar: fondo al hacer scroll
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menu hamburguesa (movil)
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const setMenu = open => {
  burger.classList.toggle('open', open);
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Logo del footer: reutiliza la imagen del header
document.getElementById('footLogo').src = document.querySelector('header .logo-mark').src;

// Contadores animados (data-to, data-dec)
const animateCount = el => {
  const to = parseFloat(el.dataset.to);
  const dec = parseInt(el.dataset.dec || '0', 10);
  const start = performance.now();
  const dur = 1800;
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    const val = to * (1 - Math.pow(1 - p, 3));
    el.textContent = val.toLocaleString('es', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

// Aparicion al hacer scroll (.reveal -> .show) y disparo de contadores
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('show');
    e.target.querySelectorAll('.count').forEach(animateCount);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Formulario de contacto: mensaje de confirmacion
const form = document.getElementById('form');
const ok = document.getElementById('ok');
form.addEventListener('submit', e => {
  e.preventDefault();
  ok.style.display = 'block';
  form.reset();
  setTimeout(() => { ok.style.display = 'none'; }, 5000);
});
