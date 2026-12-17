import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createAccountLookups } from './account-lookups.js';
import { createNexusReview } from './loader.js';
const token = payload => 'header.' + Buffer.from(JSON.stringify(payload)).toString('base64url') + '.signature';

test('account ID uses TokenData first, then the access token, and rejects missing identity', async () => {
  const host = { window: {}, document: { cookie: 'TokenData={"UserId":"fixture"}' } };
  const lookups = createAccountLookups(host);
  assert.equal(await lookups.edgenuityId(), 'fixture');
  host.document.cookie = 'access_token=' + token({ userid: 'fixture-b' });
  assert.equal(await lookups.edgenuityId(), 'fixture-b');
  host.document.cookie = '';
  await assert.rejects(lookups.edgenuityId(), /Access token not found/);
});
test('EdgeEx profile tries endpoint fallbacks and preserves bearer and credentials', async () => {
  const calls = [], accessToken = token({ userid: 'fixture' });
  const host = { window: { location: { href: 'https://student.ex.edgenuity.com/' }, STUDENT_ENV: { STUDENT_API_URL: 'https://fixture.invalid' } }, document: { cookie: 'EdgeToken=' + accessToken }, async fetch(url, options) {
    calls.push({ url, options });
    if (calls.length === 1) throw Error('fixture unavailable');
    return { ok: true, json: async () => ({ id: 'fixture', name: 'Example' }) };
  } };
  assert.equal((await createAccountLookups(host).edgenuityProfile()).name, 'Example');
  assert.equal(calls[1].url, 'https://fixture.invalid/student/fixture');
  assert.equal(calls[1].options.headers.Authorization, 'Bearer ' + accessToken);
  assert.equal(calls[1].options.credentials, 'omit');
});
test('account adapters normalize URL-safe token characters before decoding', async () => {
  const accessToken = token({userid:'fixture', Realm:4, extra:'???~~~'});
  assert.match(accessToken.split('.')[1], /[-_]/);
  const decodedInputs = [];
  const host = {
    window: {location:{href:'https://core.learn.edgenuity.com/'}},
    document: {cookie:'access_token=' + accessToken},
    atob(value) { decodedInputs.push(value); return atob(value); },
    fetch: async () => ({ok:false}),
  };
  const lookups = createAccountLookups(host);
  assert.equal(await lookups.edgenuityId(), 'fixture');
  assert.deepEqual(await lookups.edgenuityProfile(), {id:'fixture'});
  assert.equal(decodedInputs.length, 2);
  for (const value of decodedInputs) {
    assert.doesNotMatch(value, /[-_]/);
    assert.equal(value.length % 4, 0);
  }
});
test('classic profile resolves realm and falls back to ID when profile transport fails', async () => {
  const calls = [];
  const host = { window: { location: { href: 'https://core.learn.edgenuity.com/' } }, document: { cookie: 'access_token=' + token({ userid: 'fixture', Realm: 4 }) }, async fetch(url, options) { calls.push({url,options}); return {ok:false}; } };
  assert.deepEqual(await createAccountLookups(host).edgenuityProfile(), { id: 'fixture' });
  assert.match(calls[0].url, /r04\.core\.learn/);
  assert.equal(calls[0].options.credentials, 'include');
});
test('Edmentum uses page globals, launch model and embedded launch data', async () => {
  for (const page of [{mvcGlobals:{currentUserId:42}}, {require: () => ({ContentUserId:42})}, {launch:{ui:42,uai:1,key:'fixture'}}]) {
    assert.deepEqual(await createAccountLookups({window:page}).edmentumProfile(), {id:'42'});
  }
  await assert.rejects(createAccountLookups({window:{}}).edmentumProfile(), /user id not found/);
});
test('platform adapters use the same window boundaries as the original', async () => {
  const urls = [];
  const host = {
    document: {cookie:'access_token=' + token({userid:'fixture'})},
    window: {
      location:{href:'https://student.ex.edgenuity.com/'},
      STUDENT_ENV:{STUDENT_API_URL:'https://sandbox-fixture.invalid'},
      mvcGlobals:{currentUserId:'sandbox-user'},
    },
    unsafeWindow: {
      location:{href:'https://student.ex.edgenuity.com/'},
      STUDENT_ENV:{STUDENT_API_URL:'https://page-fixture.invalid'},
      mvcGlobals:{currentUserId:'page-user'},
    },
    fetch: async url => {urls.push(url);return {ok:false};},
  };
  const lookups = createAccountLookups(host);
  await lookups.edgenuityProfile();
  assert.equal(urls[1],'https://sandbox-fixture.invalid/student/fixture');
  assert.deepEqual(await lookups.edmentumProfile(),{id:'page-user'});
});
test('storage hook filters the two page keys and retains receiver and ordinary writes', () => {
  class Storage { values = new Map(); setItem(key, value) {this.values.set(key,value);} }
  createNexusReview({window:{},Storage}).installPageStorageHook();
  const store = new Storage();
  for (const key of ['RecentPageID','WrongPageID','ordinary']) store.setItem(key,'fixture');
  assert.deepEqual([...store.values], [['ordinary','fixture']]);
});
test('downloaded-module import revokes the temporary URL after success and failure', async () => {
  for (const source of ['export const fixture = 42;', 'throw Error("fixture failure");']) {
    const revoked = [];
    const url = 'data:text/javascript,' + encodeURIComponent(source);
    const review = createNexusReview({URL:{createObjectURL: () => url, revokeObjectURL: value => revoked.push(value)}});
    if (source.startsWith('export')) assert.equal((await review.importDownloadedModule(source)).fixture, 42);
    else await assert.rejects(review.importDownloadedModule(source), /fixture failure/);
    assert.deepEqual(revoked, [url]);
  }
});
const moduleSource = readFileSync(new URL('./module.js', import.meta.url), 'utf8');
test('instance identity stays in session storage and reuses the current session ID', () => {
  const values = new Map();
  let writes = 0;
  const sessionStorage = {getItem:key=>values.get(key), setItem(key,value){writes++;values.set(key,value);}};
  const source = moduleSource.slice(moduleSource.indexOf('const state378 = (() =>'), moduleSource.indexOf('let state379 ='));
  const run = () => vm.runInNewContext(source + '\nstate378;', {
    sessionStorage,
    localStorage: {getItem(){throw Error('Unexpected local storage read');},setItem(){throw Error('Unexpected local storage write');}},
    crypto: {getRandomValues(bytes){bytes.set([1,2,3,4]);return bytes;}},
  });
  assert.equal(run(),'01020304');
  assert.equal(run(),'01020304');
  assert.equal(writes,1);
});
test('both menu warning handlers remove their registered blur listener', () => {
  for (const [file, helper, next] of [['module.js', 'helper075', 'helper076'], ['module-edmentum.js', 'helper017', 'helper018']]) {
    const source = readFileSync(new URL(file, import.meta.url), 'utf8');
    const handler = source.slice(source.indexOf('function ' + helper + '()'), source.indexOf('function ' + next + '()'));
    const menu = source.slice(source.indexOf('const focusWarningShownSetting'), source.indexOf('async function mountMenu'));
    let listener, removed, scheduled;
    const writes = [];
    const context = vm.createContext({
      window: {addEventListener: (type, fn) => {listener = fn;}, removeEventListener: (type, fn) => {removed = fn;}},
      setTimeout: (fn, delay) => {scheduled = delay;},
      host: {GM_getValue: (key, fallback) => fallback, GM_setValue: (...args) => writes.push(args)},
    });
    vm.runInContext(handler + '\n' + menu + '\nnew NexusMenu(host);', context);
    assert.equal(typeof listener, 'function');
    listener({type:'blur'});
    assert.equal(removed, listener);
    assert.deepEqual(writes, [['focusWarningShown', true]]);
    assert.equal(scheduled, 300);
  }
});
test('session hook handles fetch, XHR and beacons and forwards ordinary traffic', async () => {
  const calls = [];
  const window = {fetch: async (...args) => { calls.push(['fetch',...args]); return 'forwarded'; }};
  class XHR { open(...args) {calls.push(['xhr',...args]);} }
  const navigator = {sendBeacon: (...args) => {calls.push(['beacon',...args]);return false;}};
  const context = vm.createContext({window, XMLHttpRequest:XHR, navigator, Request, URL, Response, Proxy, Promise, state198:'/LMSAPI/req/Session/LogSession'});
  const source = moduleSource.slice(moduleSource.indexOf('function helper200()'), moduleSource.indexOf('/* xJdtaT'));
  vm.runInContext(source + '\nhelper200();', context);
  const endpoint = 'https://fixture.invalid/LMSAPI/req/Session/LogSession';
  assert.equal((await window.fetch(new Request(endpoint))).status,204);
  assert.equal(await window.fetch('https://fixture.invalid/ordinary'),'forwarded');
  new XHR().open('POST',endpoint,true);
  assert.deepEqual(calls[1],['xhr','GET','data:text/plain,',true]);
  assert.equal(navigator.sendBeacon(new URL(endpoint),'fixture'),true);
  assert.equal(navigator.sendBeacon('https://fixture.invalid/ordinary','fixture'),false);
});
