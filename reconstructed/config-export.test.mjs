import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

for(const [file,helper,nextHelper,state]of [
  ['module.js','helper123','helper124','state226'],
  ['module-edmentum.js','helper065','helper066','state159'],
]) {
  test(file+' configuration exports exclude the custom backend session',()=>{
    const source=readFileSync(new URL(file,import.meta.url),'utf8');
    const reduceHelper=source.slice(source.indexOf('function '+helper+'()'),source.indexOf('function '+nextHelper+'()'));
    const excluded=source.slice(source.indexOf('const '+state+' = new Set'),source.indexOf('const edgenuityPresets'));
    const savedConfigs=source.slice(source.indexOf('class SavedConfigs'),source.indexOf('class MenuTabs'));
    const values={customLearnosityBackend:{sessionToken:'sensitive-fixture-session'},ownedBackendSessionsV1:{sessionToken:'owned-sensitive-session'},nexusAuthCache:'fixture-auth',autoAdvanceFeature:true};
    const context=vm.createContext({ctx:{GM_listValues:()=>Object.keys(values),GM_getValue:key=>values[key]}});
    vm.runInContext(reduceHelper+'\n'+excluded+'\n'+savedConfigs,context);
    const exported=vm.runInContext('SavedConfigs.prototype.getCurrentConfigData.call({ctx})',context);
    assert.deepEqual(Object.keys(exported),['autoAdvanceFeature']);
    assert.ok(!JSON.stringify(exported).includes('sensitive-fixture-session'));
  });
}
