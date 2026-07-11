/* =========================================================
   Catálogo de productos (datos de ejemplo) + render de tarjetas
   ========================================================= */

window.PRODUCTOS = [
  { id:'p01', nombre:'Pijama Satín Corazones', categoria:'mujer', precio:89900, anterior:129900, lock:401, hoverLock:411, calif:4.8, resenas:52, colores:['#F5DCE1','#C48A93','#2B3247'], tallas:['S','M','L','XL'], material:'Satín premium', descripcion:'Un conjunto de dos piezas en satín ultra suave, con estampado exclusivo de corazones y terminaciones en encaje delicado. Perfecto para noches de máxima comodidad.' },
  { id:'p02', nombre:'Pijama Flores Primavera', categoria:'mujer', precio:79900, anterior:null, lock:402, hoverLock:412, calif:4.6, resenas:38, colores:['#F5DCE1','#EFE6DA'], tallas:['S','M','L'], material:'Algodón pima', descripcion:'Set liviano en algodón pima con estampado floral. Ideal para climas cálidos y noches frescas de descanso absoluto.' },
  { id:'p03', nombre:'Pijama Luneros', categoria:'mujer', precio:69900, anterior:94900, lock:403, hoverLock:413, calif:4.9, resenas:71, colores:['#2B3247','#C48A93'], tallas:['S','M','L','XL'], material:'Modal suave', descripcion:'Diseño en tela modal con estampado de lunas y estrellas. Corte relajado que se adapta a tu cuerpo sin apretar.' },
  { id:'p04', nombre:'Pijama Reyes Algodón', categoria:'hombre', precio:79900, anterior:null, lock:404, hoverLock:414, calif:4.7, resenas:29, colores:['#2B3247','#9A948C'], tallas:['M','L','XL','XXL'], material:'Algodón peinado', descripcion:'Conjunto clásico en algodón peinado, camisa de botones y pantalón largo. Elegancia y comodidad para él.' },
  { id:'p05', nombre:'Pijama Bata Suave', categoria:'hombre', precio:69900, anterior:89900, lock:405, hoverLock:415, calif:4.5, resenas:22, colores:['#9A948C','#2B3247'], tallas:['M','L','XL'], material:'Waffle térmico', descripcion:'Bata de tejido waffle térmico, ligera y abrigada. El complemento perfecto para las noches más frías.' },
  { id:'p06', nombre:'Pijama Franela Clásica', categoria:'hombre', precio:74900, anterior:null, lock:406, hoverLock:416, calif:4.6, resenas:34, colores:['#2B3247','#C7A76C'], tallas:['S','M','L','XL'], material:'Franela 100% algodón', descripcion:'Franela a cuadros clásica, cálida y transpirable, con bolsillo frontal y puños ajustados.' },
  { id:'p07', nombre:'Pijama Niña Estrellas', categoria:'ninos', precio:59900, anterior:null, lock:407, hoverLock:417, calif:4.9, resenas:46, colores:['#F5DCE1','#C48A93'], tallas:['4','6','8','10'], material:'Algodón hipoalergénico', descripcion:'Conjunto suave hipoalergénico con estampado de estrellas, pensado para la piel sensible de los más pequeños.' },
  { id:'p08', nombre:'Pijama Sweet Dreams', categoria:'ninos', precio:64900, anterior:84900, lock:408, hoverLock:418, calif:4.8, resenas:33, colores:['#EFE6DA','#F5DCE1'], tallas:['2','4','6','8'], material:'Algodón orgánico', descripcion:'Set en algodón orgánico certificado, costuras planas y elástico suave para un descanso sin molestias.' },
  { id:'p09', nombre:'Pijama Niño Dinosaurios', categoria:'ninos', precio:59900, anterior:null, lock:409, hoverLock:419, calif:4.7, resenas:27, colores:['#2B3247','#9A948C'], tallas:['4','6','8','10'], material:'Algodón suave', descripcion:'Diseño divertido con estampado de dinosaurios, tela transpirable ideal para todo el año.' },
  { id:'p10', nombre:'Pijama Encaje Rosado', categoria:'mujer', precio:99900, anterior:139900, lock:410, hoverLock:420, calif:4.9, resenas:64, colores:['#C48A93','#F5DCE1'], tallas:['S','M','L'], material:'Satín con encaje', descripcion:'Set exclusivo en satín con detalles de encaje francés. Elegancia pura para noches especiales.' },
  { id:'p11', nombre:'Set Short Verano', categoria:'mujer', precio:59900, anterior:null, lock:421, hoverLock:431, calif:4.5, resenas:18, colores:['#F5DCE1','#EFE6DA','#2B3247'], tallas:['S','M','L','XL'], material:'Algodón fresco', descripcion:'Short + top en algodón fresco, perfecto para climas cálidos y descanso ligero.' },
  { id:'p12', nombre:'Pijama Osos Polares', categoria:'ninos', precio:62900, anterior:79900, lock:422, hoverLock:432, calif:4.8, resenas:41, colores:['#EFE6DA','#9A948C'], tallas:['2','4','6'], material:'Polar suave', descripcion:'Tela polar extra suave con estampado de osos, ideal para las noches frías del año.' },
];

function formatoCOP(v){ return '$' + Math.round(v).toLocaleString('es-CO'); }

window.tarjetaProductoHTML = function(p){
  const descuento = p.anterior ? Math.round(100 - (p.precio/p.anterior)*100) : null;
  const datosCarrito = JSON.stringify({ id:p.id, nombre:p.nombre, precio:p.precio, img:`https://loremflickr.com/500/625/pajama,${p.categoria === 'ninos' ? 'kids' : p.categoria}/all?lock=${p.lock}` }).replace(/"/g,'&quot;');
  return `
  <article class="tarjeta-producto rv">
    <div class="tarjeta-producto__media">
      ${descuento ? `<span class="etiqueta-descuento">-${descuento}%</span>` : ''}
      <div class="acciones-flotantes">
        <button class="accion-flotante" data-wishlist="${datosCarrito}" aria-label="Guardar en lista de deseos">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
        </button>
      </div>
      <a href="producto.html?id=${p.id}">
        <img class="img-principal" src="https://loremflickr.com/500/625/pajama,${p.categoria === 'ninos' ? 'kids' : p.categoria}/all?lock=${p.lock}" alt="${p.nombre}" loading="lazy">
        <img class="img-hover" src="https://loremflickr.com/500/625/pajama,${p.categoria === 'ninos' ? 'kids' : p.categoria}/all?lock=${p.hoverLock}" alt="" loading="lazy">
      </a>
      <button class="btn-vista-rapida" data-vista-rapida="${p.id}">Vista rápida</button>
    </div>
    <div class="tarjeta-producto__cuerpo">
      <span class="tarjeta-producto__categoria">${p.categoria === 'ninos' ? 'Niños' : p.categoria.charAt(0).toUpperCase()+p.categoria.slice(1)}</span>
      <a href="producto.html?id=${p.id}" class="tarjeta-producto__nombre">${p.nombre}</a>
      <div class="estrellas">${'★'.repeat(Math.round(p.calif))}${'☆'.repeat(5-Math.round(p.calif))}</div>
      <div class="tarjeta-producto__precios">
        <span class="precio-actual">${formatoCOP(p.precio)}</span>
        ${p.anterior ? `<span class="precio-anterior">${formatoCOP(p.anterior)}</span>` : ''}
      </div>
      <div class="tarjeta-producto__cta">
        <a href="producto.html?id=${p.id}" class="btn btn-secundario btn-sm">Ver producto</a>
        <button class="btn btn-primario btn-sm" data-agregar-carrito="${datosCarrito}">Comprar</button>
      </div>
    </div>
  </article>`;
};
