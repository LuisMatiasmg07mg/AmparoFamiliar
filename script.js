// Contacto: reemplazar por el número real del estudio.
const WHATSAPP = '56912345678';
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

document.querySelectorAll('.js-wa').forEach((a) => { a.href = waLink('Hola, quisiera orientación sobre un tema de familia.'); });
document.getElementById('year').textContent = new Date().getFullYear();

// Menú móvil
const navbar = document.getElementById('navbar');
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
  navbar.classList.toggle('menu-open', open);
};
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navbar.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); }
});

// Formulario: validación y envío por WhatsApp
const form = document.getElementById('consulta');
const showError = (input, show) => {
  const err = document.getElementById('e-' + input.name);
  input.setAttribute('aria-invalid', String(show));
  err.hidden = !show;
  if (show) input.setAttribute('aria-describedby', err.id); else input.removeAttribute('aria-describedby');
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { nombre, telefono, tema, mensaje } = form.elements;
  const badName = !nombre.value.trim();
  const badPhone = telefono.value.replace(/\D/g, '').length < 8;
  showError(nombre, badName);
  showError(telefono, badPhone);
  if (badName || badPhone) { (badName ? nombre : telefono).focus(); return; }

  const texto = [
    `Hola, soy ${nombre.value.trim()}. Quisiera orientación${tema.value ? ` sobre ${tema.value.toLowerCase()}` : ''}.`,
    mensaje.value.trim(),
    `Mi teléfono: ${telefono.value.trim()}`,
  ].filter(Boolean).join('\n');

  window.open(waLink(texto), '_blank', 'noopener');
  const ok = form.querySelector('.form-ok');
  ok.textContent = 'Abrimos WhatsApp con tu mensaje. Si prefieres, llámanos al +56 2 2222 3333.';
  ok.hidden = false;
  form.reset();
});
