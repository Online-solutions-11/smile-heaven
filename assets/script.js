const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const nav = $('.site-nav');
const onScroll = () => nav.classList.toggle('solid', scrollY > 30);
addEventListener('scroll', onScroll, {passive: true}); onScroll();

// close mobile menu after a tap
$$('#menu a').forEach(a => a.addEventListener('click', () => {
  if ($('#menu.show')) bootstrap.Collapse.getOrCreateInstance('#menu').hide();
}));

// broken image fallback
$$('img').forEach(img => {
  const fail = () => { img.removeAttribute('src'); img.alt = ''; img.parentElement.classList.add('broken'); };
  img.complete && !img.naturalWidth ? fail() : img.addEventListener('error', fail);
});

$$('[data-treatment]').forEach(a => a.addEventListener('click', () => $('#treatment').value = a.dataset.treatment));
$('.compare input').addEventListener('input', e => $('.compare').style.setProperty('--pos', e.target.value + '%'));

const form = $('#booking'), now = new Date();
$('#date').min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
form.addEventListener('submit', e => {
  e.preventDefault();
  form.classList.add('was-validated');
  $('#success').hidden = !form.checkValidity();
  if (form.checkValidity()) { form.reset(); form.classList.remove('was-validated'); }
});

if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.timeline({defaults: {ease: 'power3.out', duration: .8}})
    .from('.site-nav', {y: -40, opacity: 0, clearProps: 'all'})
    .from('.hero-copy > *', {y: 45, opacity: 0, stagger: .13, clearProps: 'all'}, '-=.4')
    .from('.arch', {clipPath: 'inset(100% 0 0 0)', duration: 1.3, clearProps: 'all'}, .3)
    .from('.float-card', {scale: .7, opacity: 0, stagger: .2, clearProps: 'all'}, '-=.5');
  gsap.utils.toArray('.reveal, .title').forEach(el =>
    gsap.from(el, {y: 45, opacity: 0, duration: .9, clearProps: 'all', scrollTrigger: {trigger: el, start: 'top 88%'}}));
  gsap.utils.toArray('.cards').forEach(row =>
    gsap.from(row.children, {y: 55, opacity: 0, stagger: .12, clearProps: 'all', scrollTrigger: {trigger: row, start: 'top 85%'}}));
  gsap.utils.toArray('[data-count]').forEach(el =>
    gsap.from(el, {textContent: 0, snap: {textContent: 1}, duration: 1.5, scrollTrigger: {trigger: el, start: 'top 90%'}}));
  gsap.to('.arch img', {yPercent: 8, scale: 1.16, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
}
