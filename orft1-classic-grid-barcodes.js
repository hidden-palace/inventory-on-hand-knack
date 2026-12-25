/* ORFT1 inventory grid barcodes — start */
;(function (win, doc, $) {
  'use strict';
  if (win.location.hostname !== 'jong.knack.com' ||
      win.location.pathname.replace(/\/$/, '') !== '/orchid-republic-flower-ticket' ||
      typeof $ !== 'function') return;
  const routes = { 'inventory-scanner-pilot': 'view_7013', 'vase-inventory-list': 'view_6998' };
  const patterns = ('212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112').split(' ');
  const ns = 'http://www.w3.org/2000/svg';
  function draw(value) {
    const codes = Array.from(value, c => c.charCodeAt(0) - 32);
    const check = (104 + codes.reduce((sum, code, i) => sum + code * (i + 1), 0)) % 103;
    let x = 10, path = '';
    for (const code of [104, ...codes, check, 106]) {
      Array.from(patterns[code], Number).forEach((width, i) => {
        if (i % 2 === 0) path += 'M' + x + ' 0h' + width + 'v36h-' + width + 'Z';
        x += width;
      });
    }
    const width = x + 10;
    const svg = doc.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'orft1-grid-code128');
    svg.setAttribute('viewBox', '0 0 ' + width + ' 36');
    svg.setAttribute('height', '36');
    svg.setAttribute('width', String(width * 2));
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'display:block;background:#fff;margin-bottom:4px;min-width:' + width * 2 + 'px;height:36px;pointer-events:none';
    const bars = doc.createElementNS(ns, 'path');
    bars.setAttribute('fill', '#000');
    bars.setAttribute('d', path);
    svg.appendChild(bars);
    return svg;
  }
  function render() {
    const slug = win.location.hash.split('?')[0].replace(/\/$/, '').slice(1);
    if (!Object.prototype.hasOwnProperty.call(routes, slug)) return;
    const view = doc.getElementById(routes[slug]);
    if (!view || !view.querySelector('thead th.field_1543')) return;
    view.querySelectorAll('tbody td.field_1543').forEach(cell => {
      const prior = cell.querySelector('svg.orft1-grid-code128');
      const value = cell.textContent.trim();
      if (prior && prior.getAttribute('data-code') === value) return;
      if (prior) prior.remove();
      if (!/^[\x20-\x7E]{1,64}$/.test(value)) return;
      const svg = draw(value);
      svg.setAttribute('data-code', value);
      cell.prepend(svg);
    });
  }
  function safeRender() { try { render(); } catch (error) { console.warn('ORFT1 inventory barcode display unavailable', error); } }
  $(doc).off('.orftGridCodes').on('knack-view-render.view_7013.orftGridCodes knack-view-render.view_6998.orftGridCodes', safeRender);
  safeRender();
})(window, document, typeof $ === 'function' ? $ : window.jQuery);
/* ORFT1 inventory grid barcodes — end */
