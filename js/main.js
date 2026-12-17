// Academia Impetu - toda la web se arma con el contenido de content/sitio.json
// (ese archivo es el que edita el panel /admin). No hace falta tocar este código para cambiar textos.
(async () => {
  'use strict';
  const $ = id => document.getElementById(id);
  const $$ = sel => document.querySelectorAll(sel);
  // Escapa texto antes de meterlo en HTML (evita inyección de código desde el contenido)
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Solo permite imágenes locales o https, y enlaces http(s)
  const safeImg = v => /^(\/?img\/|https:\/\/)/.test(String(v || '')) ? String(v) : '';
  const safeUrl = v => /^https?:\/\//.test(String(v || '')) ? String(v) : '#';
  const digits = n => String(n || '').replace(/\D/g, '');
  const pe = n => { const d = digits(n); return d.length === 9 ? '51' + d : d; };
  const get = (o, path) => path.split('.').reduce((a, k) => (a == null ? a : a[k]), o);

  let S;
  try {
    const r = await fetch('content/sitio.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    S = await r.json();
  } catch (e) {
    S = window.SITIO_RESPALDO || {};
  }
  const C = S.contacto || {};
  const waNum = pe(C.whatsapp_matricula || (C.telefonos || [])[0]?.numero);

  // Textos simples
  $$('[data-k]').forEach(el => { const v = get(S, el.dataset.k); if (v != null) el.textContent = v; });
  $$('[data-img]').forEach(el => { const v = safeImg(get(S, el.dataset.img)); if (v) el.src = v; });
  $$('[data-anio]').forEach(el => el.textContent = new Date().getFullYear());

  // Teléfonos: cada número con icono de WhatsApp y de llamada
  const tels = (C.telefonos || []).map(t => {
    const d = digits(t.numero);
    if (!d) return '';
    return `<span class="ph"><b>${esc(t.numero)}</b>` +
      (t.whatsapp ? `<a class="w" href="https://wa.me/${pe(d)}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp al ${esc(t.numero)}" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.2-.1z"/></svg></a>` : '') +
      (t.llamada ? `<a class="c" href="tel:+${pe(d)}" aria-label="Llamar al ${esc(t.numero)}" title="Llamar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></a>` : '') + '</span>';
  }).join('');
  $$('[data-telefonos]').forEach(el => el.innerHTML = tels);
  $$('[data-correo]').forEach(el => { if (C.correo) { el.textContent = C.correo; el.href = 'mailto:' + C.correo; } });
  $$('[data-facebook]').forEach(el => el.href = safeUrl(C.facebook));
  $$('[data-wa-flotante]').forEach(el => el.href = `https://wa.me/${waNum}?text=${encodeURIComponent('Hola Impetu, quiero información sobre los ciclos')}`);
  $$('a[target=_blank]').forEach(a => a.rel = 'noopener noreferrer');

  const ini = S.inicio || {};
  if ($('datos')) $('datos').innerHTML = (ini.datos || []).map(d => `<div><b>${esc(d.valor)}</b>${esc(d.texto)}</div>`).join('');

  const ciclos = S.ciclos || [];
  if ($('cycles')) $('cycles').innerHTML = ciclos.map(c => `<article class="card"><img src="${esc(safeImg(c.imagen))}" alt="" loading="lazy" style="aspect-ratio:4/3;object-fit:cover;width:100%"><div class="bd"><span class="pill">${esc(c.etiqueta)}</span><h3>${esc(c.nombre)}</h3><div class="price">${esc(c.precio)} <small>${esc(c.periodo)}</small></div><ul>${(c.puntos || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn r" href="matricula.html?ciclo=${encodeURIComponent(c.nombre)}">Matricularme</a></div></article>`).join('');
  if ($('planes')) $('planes').innerHTML = (S.planes || []).map(p => `<div class="plan"><span>${esc(p.meses)}</span><b>${esc(p.precio)}</b>${p.nota ? `<small>${esc(p.nota)}</small>` : ''}</div>`).join('');
  if ($('horas')) $('horas').innerHTML = (S.horarios || []).map(h => `<div><b>${esc(h.turno)}</b>${esc(h.hora)}</div>`).join('');
  if ($('courses')) $('courses').innerHTML = (S.cursos || []).map(c => `<span>${esc(c)}</span>`).join('');
  if ($('res')) { const r = S.recursos || []; const max = +$('res').dataset.max || r.length;
    $('res').innerHTML = r.slice(0, max).map(x => `<a href="${esc(safeUrl(x.enlace))}" target="_blank" rel="noopener noreferrer"><img src="${esc(safeImg(x.imagen))}" alt="" loading="lazy"><p>${esc(x.titulo)}</p></a>`).join(''); }
  if ($('valores')) $('valores').innerHTML = (S.conocenos?.valores || []).map(v => `<div><b>${esc(v.titulo)}</b>${esc(v.texto)}</div>`).join('');
  if ($('virtual-puntos')) $('virtual-puntos').innerHTML = (S.virtual?.puntos || []).map(v => `<div><b>${esc(v.titulo)}</b>${esc(v.texto)}</div>`).join('');

  // Carrusel de promociones
  const s = $('slides');
  if (s) {
    const promos = (ini.promociones || []).filter(p => safeImg(p.imagen));
    s.innerHTML = promos.map(p => `<img src="${esc(safeImg(p.imagen))}" alt="${esc(p.descripcion)}">`).join('');
    const dots = $('dots'), n = promos.length;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    dots.innerHTML = promos.map((_, i) => `<button type="button" aria-label="Promoción ${i + 1}"></button>`).join('');
    const go = i => s.scrollTo({ left: s.clientWidth * ((i + n) % n), behavior: reduce ? 'auto' : 'smooth' });
    const cur = () => Math.round(s.scrollLeft / s.clientWidth);
    const mark = () => [...dots.children].forEach((b, i) => b.setAttribute('aria-current', i === cur()));
    dots.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => go(i)));
    s.addEventListener('scroll', mark, { passive: true }); mark();
    s.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur() + 1); if (e.key === 'ArrowLeft') go(cur() - 1); });
    let pause = false;
    ['pointerenter', 'focusin'].forEach(ev => s.addEventListener(ev, () => pause = true));
    ['pointerleave', 'focusout'].forEach(ev => s.addEventListener(ev, () => pause = false));
    if (!reduce && n > 1) setInterval(() => { if (!pause && !document.hidden) go(cur() + 1); }, 5000);
  }

  // Formulario de matrícula: arma el mensaje y abre WhatsApp (no guarda datos en ningún servidor)
  const f = $('f');
  if (f) {
    const opt = arr => arr.map(v => `<option>${esc(v)}</option>`).join('');
    $('ciclo').innerHTML = opt(ciclos.map(c => c.nombre));
    $('meses').innerHTML = opt((S.planes || []).map(p => `${p.meses} (${p.precio})`));
    $('turno').innerHTML = opt((S.horarios || []).map(h => h.turno).filter(t => !/domingo/i.test(t)));
    const q = new URLSearchParams(location.search).get('ciclo');
    if (q && ciclos.some(c => c.nombre === q)) $('ciclo').value = q;
    $('nombre').maxLength = 80; $('cel').maxLength = 15; $('cel').pattern = '[0-9 +]{9,15}';
    f.addEventListener('submit', e => {
      e.preventDefault();
      const v = id => $(id).value.trim().slice(0, 80);
      const msg = `Hola Impetu, quiero matricularme.\nNombre: ${v('nombre')}\nCelular: ${v('cel')}\nCiclo: ${v('ciclo')}\nTurno: ${v('turno')}\nPlan: ${v('meses')}`;
      const url = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener');
      const note = $('fnote'); note.textContent = 'Si WhatsApp no se abrió, ';
      const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'toca aquí'; a.style.cssText = 'color:#d3121b;font-weight:700';
      note.append(a, '.');
    });
  }
})();
