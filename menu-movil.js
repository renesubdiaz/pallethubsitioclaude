/* Menú móvil para páginas sin menú hamburguesa propio.
   Muestra un botón ☰ cuando el CSS de la página oculta .menu-links (pantallas chicas). */
(function () {
  var nav = document.querySelector('nav');
  var menu = nav && nav.querySelector('.menu-links');
  if (!menu || nav.querySelector('.menu-toggle')) return; // index.html ya tiene su propio menú

  var css = document.createElement('style');
  css.textContent =
    '.mm-boton{display:none;background:none;border:0;padding:8px;cursor:pointer;flex-direction:column;gap:5px}' +
    '.mm-boton span{display:block;width:26px;height:3px;background:#0c0d0e;border-radius:2px}' +
    'nav.mm-movil{flex-wrap:wrap}' +
    'nav.mm-movil .mm-boton{display:flex}' +
    'nav.mm-movil .menu-links.mm-abierto{display:flex!important;flex-direction:column;align-items:flex-start;gap:18px;width:100%;padding:20px 0 8px;margin:0}';
  document.head.appendChild(css);

  var boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'mm-boton';
  boton.setAttribute('aria-label', 'Abrir menú');
  boton.setAttribute('aria-expanded', 'false');
  boton.innerHTML = '<span></span><span></span><span></span>';
  nav.insertBefore(boton, menu);

  boton.addEventListener('click', function () {
    var abierto = menu.classList.toggle('mm-abierto');
    boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
  });

  function revisar() {
    var estabaAbierto = menu.classList.contains('mm-abierto');
    menu.classList.remove('mm-abierto');
    var oculto = getComputedStyle(menu).display === 'none';
    nav.classList.toggle('mm-movil', oculto);
    if (oculto && estabaAbierto) menu.classList.add('mm-abierto');
    if (!oculto) boton.setAttribute('aria-expanded', 'false');
  }
  window.addEventListener('resize', revisar);
  revisar();
})();
