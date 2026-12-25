import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const source = readFileSync(new URL('../orft1-classic-grid-barcodes.js', import.meta.url), 'utf8');
function fixture(hash, hostname = 'jong.knack.com') {
  const el = () => ({ attrs: {}, style: {}, setAttribute(k,v) { this.attrs[k]=v; }, getAttribute(k) { return this.attrs[k]; }, appendChild(child) { this.child=child; } });
  const cell = textContent => ({ textContent, querySelector() { return this.svg; }, prepend(svg) { this.svg=svg; svg.remove=()=>{ delete this.svg; }; } });
  const grid = () => ({ cells: [cell('0RUT11049VS3BLKM'), cell(''), cell('é')], querySelector: () => true, querySelectorAll() { return this.cells; } });
  const grids = { view_7013: grid(), view_6998: grid() };
  let handler;
  const events = { off: () => events, on: (_, cb) => { handler=cb; } };
  const window = { location: { hostname, pathname: '/orchid-republic-flower-ticket', hash }, jQuery: () => events };
  vm.runInNewContext(source, { window, document: { getElementById: id => grids[id], createElementNS: el }, console });
  return { window, grids, run: () => handler?.() };
}

test('only the matching live grid is rendered; values and blank cells are preserved', () => {
  const f = fixture('#inventory-scanner-pilot/?page=2');
  const [coded, blank, invalid] = f.grids.view_7013.cells;
  assert.equal(coded.svg.getAttribute('data-code'), '0RUT11049VS3BLKM');
  assert.equal(coded.textContent, '0RUT11049VS3BLKM');
  assert.match(coded.svg.child.getAttribute('d'), /^M10 0h2v36h-2Z/);
  assert.equal(blank.svg, undefined);
  assert.equal(invalid.svg, undefined);
  assert.equal(f.grids.view_6998.cells[0].svg, undefined);
  const firstSvg = coded.svg;
  f.run();
  assert.equal(coded.svg, firstSvg);
  coded.textContent = '';
  f.run();
  assert.equal(coded.svg, undefined);
  f.window.location.hash = '#vase-inventory-list/';
  f.run();
  assert.ok(f.grids.view_6998.cells[0].svg);
});

test('other pages and hosts do not receive barcodes', () => {
  assert.equal(fixture('#orders/').grids.view_7013.cells[0].svg, undefined);
  assert.equal(fixture('#inventory-scanner-pilot/', 'apps.knack.com').grids.view_7013.cells[0].svg, undefined);
});
