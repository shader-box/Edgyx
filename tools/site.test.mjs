import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = fileURLToPath(new URL('../website/', import.meta.url));
const read = path => readFileSync(join(site, path), 'utf8');
const paths = ['/', '/pricing/', '/features/', '/download/', '/compatibility/', '/faq/', '/dashboard/'];
const version = read('edgyx.user.js').match(/@version\s+(\S+)/)[1];
const home = read('index.html');

test('Each page has a canonical URL, working internal links and local icons', () => {
  for (const path of paths) {
    const html = read(path + 'index.html');
    assert.ok(html.includes('rel="canonical" href="https://edgyx.net'+path+'"'));
    assert.ok(html.includes('Version '+version));
    for (const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const url = new URL(ref, 'https://edgyx.net'+path);
      if (url.origin !== 'https://edgyx.net') continue;
      const file = url.pathname.endsWith('/') ? url.pathname+'index.html' : url.pathname;
      assert.ok(existsSync(join(site,file)),path+' links to missing '+file);
      if (url.hash) assert.ok(read(file).includes('id="'+url.hash.slice(1)+'"'),path+' links to missing '+ref);
    }
  }
  assert.ok(read('download/index.html').includes('/edgyx.user.js?v='+version));
});

test('Home and pricing have the same seven durations and both sets of prices', () => {
  const plans = html => [...html.matchAll(/data-term="([^"]+)" data-normal="([\d.]+)" data-service="([\d.]+)"/g)].map(m=>m.slice(1));
  assert.deepEqual(plans(home),plans(read('pricing/index.html')));
  assert.equal(new Set(plans(home).map(row=>row[0])).size,7);
  assert.deepEqual(plans(home).at(-1),['Lifetime','139.99','449.99']);
  for (const [,normal,service] of plans(home)) assert.ok(Number(service) > Number(normal) && Number(normal) > 0);
  assert.match(home,/Online checkout isn’t open yet/);
  assert.match(home,/https:\/\/discord\.gg\/WGvuBQnsE9/);
});

test('Preview uses a module entry and imports the real UI functions', async () => {
  const html=read('panel.html');
  assert.match(html,/<script type="module" src="preview\.js/);
  assert.doesNotMatch(html,/<script src="edgyx-panel\.js/);
  const sources=read('preview.js');
  assert.match(sources,/import \{ mountEdgyx, renderEdgyxToast \} from '\.\/edgyx-panel.js/);
  const api=await import('../website/edgyx-panel.js');
  assert.equal(typeof api.mountEdgyx,'function');
  assert.equal(typeof api.renderEdgyxToast,'function');
  assert.ok(html.includes('Interactive preview · v'+version));
  assert.equal(html.match(/class="feature(?: [^"]*)?"/g).length,14);
  assert.equal(read('features/index.html').match(/data-group=/g).length,14);
});
