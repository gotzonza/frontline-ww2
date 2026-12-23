// La escena de fondo cambia con el texto que se está leyendo, y solo se descarga y se mueve el vídeo que se ve.
const planos = [...document.querySelectorAll('.plano')], quieto = matchMedia('(prefers-reduced-motion: reduce)');
let actual = null;
function ver(id, dentro) {
  for (const p of planos) {
    const si = p.dataset.plano === id, v = p.querySelector('video');
    p.classList.toggle('vivo', si);
    if (si && dentro && !quieto.matches) v.play().catch(() => {}); else v.pause();
  }
}
let dentro = false;
new IntersectionObserver(e => { dentro = e.at(-1).isIntersecting; ver(actual ?? planos[0].dataset.plano, dentro); }).observe(document.querySelector('.pelicula'));
const pasos = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { actual = e.target.dataset.paso; ver(actual, dentro); } }, { rootMargin: '-50% 0px -50% 0px' });
document.querySelectorAll('.paso').forEach(p => pasos.observe(p));
