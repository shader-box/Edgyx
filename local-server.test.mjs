import test from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {Script} from 'node:vm';

test('localhost serves a valid userscript and all browser module dependencies', {timeout:10000}, async () => {
  const probe = net.createServer();
  probe.listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  const child = spawn(process.execPath, ['local-server.mjs'], {
    cwd: new URL('.', import.meta.url),
    env: {...process.env, NEXUS_LOCAL_PORT:String(port)},
    stdio:['ignore','pipe','pipe'], windowsHide:true,
  });
  try {
    await Promise.race([
      once(child.stdout,'data'),
      once(child,'exit').then(([code]) => {throw Error('Local server exited: '+code);}),
    ]);
    const base = `http://127.0.0.1:${port}`;
    for (const route of ['/demo/edgenuity','/demo/edmentum','/demo/nova','/loader.js','/account-lookups.js','/local-client.js']) {
      const response = await fetch(base+route);
      assert.equal(response.status,200,route);
      assert.ok((await response.text()).length>0,route);
    }
    const userscript = await (await fetch(base+'/nexus-local.user.js')).text();
    assert.doesNotThrow(() => new Script(userscript));
    for (const name of ['module.js','module-edmentum.js','novamodule.js']) {
      const response = await fetch(base+'/static/'+name);
      assert.equal(response.status,200,name);
      const module = await import('data:text/javascript,'+encodeURIComponent(await response.text()));
      assert.equal(typeof module.nexusOnTop,'function',name);
    }
  } finally {
    child.kill();
    if(child.exitCode===null) await once(child,'exit');
  }
});
