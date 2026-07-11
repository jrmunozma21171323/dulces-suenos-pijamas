/* =========================================================
   DULCES SUEÑOS PIJAMAS — Comportamiento global
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loader ---------- */
  const loader = document.querySelector('.loader');
  if (loader) {
    window.addEventListener('load', () => setTimeout(() => loader.classList.add('oculto'), 250));
    setTimeout(() => loader.classList.add('oculto'), 900);
  }

  /* ---------- Header sticky + scroll ---------- */
  const header = document.querySelector('.header');
  if (header) {
    const onScroll = () => header.classList.toggle('header--scrolled', window.scrollY > 12);
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Menú móvil ---------- */
  const btnMenu = document.querySelector('.btn-menu-movil');
  const menuMovil = document.querySelector('.menu-movil');
  const overlay = document.querySelector('.overlay');
  const cerrarMenu = document.querySelector('.menu-movil__cierre');

  function abrirPanel(panel) {
    panel?.classList.add('activo');
    overlay?.classList.add('activo');
    document.body.style.overflow = 'hidden';
  }
  function cerrarPaneles() {
    document.querySelectorAll('.menu-movil, .drawer, .buscador-flotante').forEach(el => el.classList.remove('activo'));
    overlay?.classList.remove('activo');
    btnMenu?.classList.remove('menu-abierto');
    document.body.style.overflow = '';
  }
  btnMenu?.addEventListener('click', () => {
    const abierto = menuMovil.classList.contains('activo');
    if (abierto) { cerrarPaneles(); } else { abrirPanel(menuMovil); btnMenu.classList.add('menu-abierto'); }
  });
  cerrarMenu?.addEventListener('click', cerrarPaneles);
  overlay?.addEventListener('click', cerrarPaneles);

  /* ---------- Buscador ---------- */
  const btnBuscar = document.querySelector('[data-accion="buscar"]');
  const buscadorFlotante = document.querySelector('.buscador-flotante');
  btnBuscar?.addEventListener('click', () => {
    buscadorFlotante?.classList.toggle('activo');
    buscadorFlotante?.querySelector('input')?.focus();
  });

  /* ---------- Carrito (estado en localStorage) ---------- */
  const CLAVE_CARRITO = 'ds_carrito';
  const CLAVE_WISHLIST = 'ds_wishlist';

  const leer = (clave) => JSON.parse(localStorage.getItem(clave) || '[]');
  const guardar = (clave, valor) => localStorage.setItem(clave, JSON.stringify(valor));

  function agregarAlCarrito(prod) {
    const carrito = leer(CLAVE_CARRITO);
    const existente = carrito.find(p => p.id === prod.id && p.talla === prod.talla && p.color === prod.color);
    if (existente) existente.cant += prod.cant || 1;
    else carrito.push({ ...prod, cant: prod.cant || 1 });
    guardar(CLAVE_CARRITO, carrito);
    actualizarContadores();
    renderDrawer();
    mostrarToast(`${prod.nombre} se agregó al carrito`);
  }

  function actualizarContadores() {
    const carrito = leer(CLAVE_CARRITO);
    const wishlist = leer(CLAVE_WISHLIST);
    const totalCarrito = carrito.reduce((s, p) => s + p.cant, 0);
    document.querySelectorAll('[data-contador="carrito"]').forEach(el => { el.textContent = totalCarrito; el.style.display = totalCarrito ? 'grid' : 'none'; });
    document.querySelectorAll('[data-contador="wishlist"]').forEach(el => { el.textContent = wishlist.length; el.style.display = wishlist.length ? 'grid' : 'none'; });
  }

  function formatoCOP(valor) {
    return '$' + Math.round(valor).toLocaleString('es-CO');
  }

  function renderDrawer() {
    const cuerpo = document.querySelector('[data-drawer="cuerpo"]');
    const pie = document.querySelector('[data-drawer="pie"]');
    if (!cuerpo) return;
    const carrito = leer(CLAVE_CARRITO);
    if (!carrito.length) {
      cuerpo.innerHTML = `<p style="color:var(--gris-medio);text-align:center;padding-top:2rem;">Tu carrito está vacío. ¡Descubre nuestras colecciones! 🌙</p>`;
      if (pie) pie.style.display = 'none';
      return;
    }
    if (pie) pie.style.display = 'flex';
    cuerpo.innerHTML = carrito.map((p, i) => `
      <div class="item-carrito">
        <img src="${p.img}" alt="${p.nombre}">
        <div class="item-carrito__info">
          <h5>${p.nombre}</h5>
          <span>Talla: ${p.talla || '—'} · Color: ${p.color || '—'}</span>
          <div class="contador" data-i="${i}">
            <button data-accion="restar">−</button>
            <span>${p.cant}</span>
            <button data-accion="sumar">+</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:.6rem;">
          <button class="eliminar-item" data-i="${i}" aria-label="Eliminar">✕</button>
          <strong>${formatoCOP(p.precio * p.cant)}</strong>
        </div>
      </div>`).join('');

    cuerpo.querySelectorAll('.eliminar-item').forEach(btn => btn.addEventListener('click', () => {
      const carrito = leer(CLAVE_CARRITO);
      carrito.splice(+btn.dataset.i, 1);
      guardar(CLAVE_CARRITO, carrito);
      actualizarContadores(); renderDrawer();
    }));
    cuerpo.querySelectorAll('[data-accion="sumar"], [data-accion="restar"]').forEach(btn => btn.addEventListener('click', () => {
      const i = +btn.closest('.contador').dataset.i;
      const carrito = leer(CLAVE_CARRITO);
      carrito[i].cant += btn.dataset.accion === 'sumar' ? 1 : -1;
      if (carrito[i].cant <= 0) carrito.splice(i, 1);
      guardar(CLAVE_CARRITO, carrito);
      actualizarContadores(); renderDrawer();
    }));

    const subtotal = carrito.reduce((s, p) => s + p.precio * p.cant, 0);
    const totalEl = document.querySelector('[data-drawer="total"]');
    if (totalEl) totalEl.textContent = formatoCOP(subtotal);
  }

  const btnCarrito = document.querySelector('[data-accion="abrir-carrito"]');
  const drawer = document.querySelector('.drawer');
  const cerrarDrawer = document.querySelector('[data-accion="cerrar-carrito"]');
  btnCarrito?.addEventListener('click', (e) => { e.preventDefault(); renderDrawer(); abrirPanel(drawer); });
  cerrarDrawer?.addEventListener('click', cerrarPaneles);

  document.querySelectorAll('[data-agregar-carrito]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      let prod;
      try { prod = JSON.parse(btn.dataset.agregarCarrito); } catch { prod = null; }
      if (!prod) return;
      const tallaActiva = document.querySelector('.talla.activa');
      const colorActivo = document.querySelector('.chip-color.activo');
      if (tallaActiva) prod.talla = tallaActiva.textContent.trim();
      if (colorActivo) prod.color = colorActivo.dataset.color;
      const inputCant = document.querySelector('[data-cantidad-input]');
      if (inputCant) prod.cant = parseInt(inputCant.value, 10) || 1;
      agregarAlCarrito(prod);
    });
  });

  /* ---------- Wishlist ---------- */
  document.querySelectorAll('[data-wishlist]').forEach(btn => {
    let prod; try { prod = JSON.parse(btn.dataset.wishlist); } catch { prod = null; }
    const wishlist0 = leer(CLAVE_WISHLIST);
    if (prod && wishlist0.some(p => p.id === prod.id)) btn.classList.add('activo');
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!prod) return;
      let wishlist = leer(CLAVE_WISHLIST);
      const idx = wishlist.findIndex(p => p.id === prod.id);
      if (idx > -1) { wishlist.splice(idx, 1); btn.classList.remove('activo'); mostrarToast('Se quitó de tu lista de deseos'); }
      else { wishlist.push(prod); btn.classList.add('activo'); mostrarToast('Se guardó en tu lista de deseos ♡'); }
      guardar(CLAVE_WISHLIST, wishlist);
      actualizarContadores();
    });
  });

  actualizarContadores();

  /* ---------- Toasts ---------- */
  function mostrarToast(mensaje) {
    let cont = document.querySelector('.toasts');
    if (!cont) { cont = document.createElement('div'); cont.className = 'toasts'; document.body.appendChild(cont); }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg><span>${mensaje}</span>`;
    cont.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('mostrar'));
    setTimeout(() => { toast.classList.remove('mostrar'); setTimeout(() => toast.remove(), 400); }, 3200);
  }
  window.mostrarToast = mostrarToast;

  /* ---------- Cantidad stepper genérico ---------- */
  document.querySelectorAll('[data-stepper]').forEach(stepper => {
    const input = stepper.querySelector('input');
    stepper.querySelector('[data-paso="mas"]')?.addEventListener('click', () => input.value = Math.min(99, (+input.value || 1) + 1));
    stepper.querySelector('[data-paso="menos"]')?.addEventListener('click', () => input.value = Math.max(1, (+input.value || 1) - 1));
  });

  /* ---------- Selector de tallas / colores ---------- */
  document.querySelectorAll('.talla').forEach(t => t.addEventListener('click', () => {
    t.parentElement.querySelectorAll('.talla').forEach(o => o.classList.remove('activa'));
    t.classList.add('activa');
  }));
  document.querySelectorAll('.chip-color').forEach(c => c.addEventListener('click', () => {
    c.parentElement.querySelectorAll('.chip-color').forEach(o => o.classList.remove('activo'));
    c.classList.add('activo');
  }));

  /* ---------- Miniaturas de galería producto ---------- */
  document.querySelectorAll('.galeria-miniaturas img').forEach(mini => mini.addEventListener('click', () => {
    const principal = document.querySelector('.galeria-principal img');
    if (!principal) return;
    principal.src = mini.src;
    document.querySelectorAll('.galeria-miniaturas img').forEach(m => m.classList.remove('activa'));
    mini.classList.add('activa');
  }));

  /* ---------- Tabs producto ---------- */
  document.querySelectorAll('.tab-btn').forEach(tab => tab.addEventListener('click', () => {
    const grupo = tab.closest('.tabs-producto').parentElement;
    grupo.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('activo'));
    grupo.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('activo'));
    tab.classList.add('activo');
    grupo.querySelector(`#${tab.dataset.tab}`)?.classList.add('activo');
  }));

  /* ---------- Acordeón (FAQ / Políticas) ---------- */
  document.querySelectorAll('.acordeon-item').forEach(item => {
    const cabecera = item.querySelector('.acordeon-cabecera');
    const contenido = item.querySelector('.acordeon-contenido');
    cabecera?.addEventListener('click', () => {
      const abierto = item.classList.contains('abierto');
      item.parentElement.querySelectorAll('.acordeon-item').forEach(o => { o.classList.remove('abierto'); o.querySelector('.acordeon-contenido').style.maxHeight = null; });
      if (!abierto) { item.classList.add('abierto'); contenido.style.maxHeight = contenido.scrollHeight + 'px'; }
    });
  });

  /* ---------- Volver arriba ---------- */
  const volverArriba = document.querySelector('.volver-arriba');
  if (volverArriba) {
    document.addEventListener('scroll', () => volverArriba.classList.toggle('visible', window.scrollY > 700), { passive: true });
    volverArriba.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Carrusel de testimonios ---------- */
  const carrusel = document.querySelector('.carrusel-testimonios');
  if (carrusel) {
    document.querySelector('[data-carrusel="izq"]')?.addEventListener('click', () => carrusel.scrollBy({ left: -360, behavior: 'smooth' }));
    document.querySelector('[data-carrusel="der"]')?.addEventListener('click', () => carrusel.scrollBy({ left: 360, behavior: 'smooth' }));
  }

  /* ---------- Vista de grid/lista en categoría ---------- */
  document.querySelectorAll('.control-vista button').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.control-vista button').forEach(b => b.classList.remove('activo'));
    btn.classList.add('activo');
    document.querySelector('.grid-productos')?.classList.toggle('vista-lista', btn.dataset.vista === 'lista');
  }));

  /* ---------- Filtros móviles ---------- */
  document.querySelector('[data-accion="filtros"]')?.addEventListener('click', () => {
    document.querySelector('.panel-filtros')?.classList.toggle('activo-movil');
  });

  /* ---------- Scroll reveal ---------- */
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add('mostrar'); observador.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach(el => observador.observe(el));

  /* ---------- Parallax hero ---------- */
  const heroImg = document.querySelector('.hero__imagen img');
  if (heroImg) {
    document.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 900) heroImg.style.transform = `translateY(${y * 0.28}px) scale(1.06)`;
    }, { passive: true });
  }

  /* ---------- Newsletter / formularios: envío simulado ---------- */
  document.querySelectorAll('[data-form-simulado]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      mostrarToast(form.dataset.mensajeExito || '¡Listo! Hemos recibido tu información 💌');
      form.reset();
    });
  });

  /* ---------- Renderizar total del carrito en página /carrito y /checkout ---------- */
  function renderCarritoPagina() {
    const cuerpo = document.querySelector('[data-tabla-carrito]');
    const carrito = leer(CLAVE_CARRITO);
    if (cuerpo) {
      cuerpo.innerHTML = carrito.length ? carrito.map((p, i) => `
        <tr>
          <td><div class="producto-tabla"><img src="${p.img}" alt="${p.nombre}"><div><strong>${p.nombre}</strong><br><span style="color:var(--gris-medio);font-size:.85rem;">Talla: ${p.talla || '—'} · Color: ${p.color || '—'}</span></div></div></td>
          <td>${formatoCOP(p.precio)}</td>
          <td><div class="contador" data-i="${i}"><button data-accion="restar">−</button><span>${p.cant}</span><button data-accion="sumar">+</button></div></td>
          <td><strong>${formatoCOP(p.precio * p.cant)}</strong></td>
          <td><button class="eliminar-item" data-i="${i}">✕</button></td>
        </tr>`).join('') : `<tr><td colspan="5" style="text-align:center;padding:3rem 0;color:var(--gris-medio);">Tu carrito está vacío. <a href="categoria.html" style="color:var(--rosado-viejo-d);font-weight:600;">Ver colecciones →</a></td></tr>`;

      cuerpo.querySelectorAll('.eliminar-item').forEach(btn => btn.addEventListener('click', () => {
        const carrito = leer(CLAVE_CARRITO); carrito.splice(+btn.dataset.i, 1); guardar(CLAVE_CARRITO, carrito);
        actualizarContadores(); renderCarritoPagina();
      }));
      cuerpo.querySelectorAll('[data-accion="sumar"],[data-accion="restar"]').forEach(btn => btn.addEventListener('click', () => {
        const i = +btn.closest('.contador').dataset.i;
        const carrito = leer(CLAVE_CARRITO);
        carrito[i].cant += btn.dataset.accion === 'sumar' ? 1 : -1;
        if (carrito[i].cant <= 0) carrito.splice(i, 1);
        guardar(CLAVE_CARRITO, carrito);
        actualizarContadores(); renderCarritoPagina();
      }));
    }
    const carrito2 = leer(CLAVE_CARRITO);
    const subtotal = carrito2.reduce((s, p) => s + p.precio * p.cant, 0);
    const envio = subtotal > 150000 || subtotal === 0 ? 0 : 12000;
    document.querySelectorAll('[data-resumen="subtotal"]').forEach(el => el.textContent = formatoCOP(subtotal));
    document.querySelectorAll('[data-resumen="envio"]').forEach(el => el.textContent = envio === 0 ? 'Gratis' : formatoCOP(envio));
    document.querySelectorAll('[data-resumen="total"]').forEach(el => el.textContent = formatoCOP(subtotal + envio));
  }
  window.renderCarritoPagina = renderCarritoPagina;
  window.leerCarrito = () => leer(CLAVE_CARRITO);
  window.vaciarCarrito = () => guardar(CLAVE_CARRITO, []);

  const painelCarritoPagina = document.querySelector('[data-pagina="carrito"]');
  if (painelCarritoPagina) renderCarritoPagina();

  /* ---------- Cupón simulado ---------- */
  document.querySelector('[data-accion="aplicar-cupon"]')?.addEventListener('click', () => {
    const input = document.querySelector('[data-cupon-input]');
    if (input?.value.trim().toUpperCase() === 'DULCES10') mostrarToast('Cupón aplicado: 10% de descuento 🎉');
    else mostrarToast('Ese cupón no es válido, intenta de nuevo');
  });

  /* ---------- Checkout: finalizar compra simulado ---------- */
  document.querySelector('[data-form-checkout]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    vaciarCarrito(); actualizarContadores();
    document.querySelector('[data-confirmacion-pedido]')?.classList.add('activo-confirmacion');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    mostrarToast('¡Pedido confirmado! Te escribiremos por WhatsApp 🌙');
    e.target.reset();
  });

});
