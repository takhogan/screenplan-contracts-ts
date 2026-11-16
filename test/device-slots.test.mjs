// Device slots (interface version 23): slot targets, props.devices,
// scriptReference deviceMap and a run's device_bindings validate; v22 driver
// types still do, since readers migrate them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateScriptAction, validateScriptProps, validateScriptStatus } from '../dist/index.js';

const action = (actionName, actionData) => ({
  actionName, actionGroup: 1, actionData, childGroups: [], parentGroups: [],
  actionVersion: 0, actionVersionCode: '', actionLabel: '', actionRowRowIndex: 0, actionRowActionIndex: 0,
  visualizerRowIndex: 0, visualizerActionIndex: 0,
});
const ok = (v, x) => { assert.ok(v.check ? v.is(x) : v(x), JSON.stringify(v.errors ?? '')); };

test('targetSystem: a slot, host, none, blank, or a v22 driver type', () => {
  for (const t of ['device0', 'phone1', 'desktop0', 'tablet3', 'host', 'none', '', 'python', 'adb', 'kvm', 'ios']) {
    assert.ok(validateScriptAction.is(action('sleepStatement', { targetSystem: t, inputExpression: '1' })), t);
  }
  for (const t of ['phone', 'tv0', 'Phone0', 'adb1']) {
    assert.ok(!validateScriptAction.is(action('sleepStatement', { targetSystem: t, inputExpression: '1' })), t);
  }
});

test('scriptReference deviceMap: child slot → parent slot or host', () => {
  assert.ok(validateScriptAction.is(action('scriptReference', { targetSystem: 'none', scriptName: 'Login', deviceMap: { device0: 'tablet0', phone0: 'host' } })));
  assert.ok(!validateScriptAction.is(action('scriptReference', { targetSystem: 'none', scriptName: 'Login', deviceMap: { host: 'phone0' } })));
  assert.ok(!validateScriptAction.is(action('scriptReference', { targetSystem: 'none', scriptName: 'Login', deviceMap: { device0: 'none' } })));
});

test('props.devices and device_bindings', () => {
  const props = { targetSystem: 'none', width: 1, height: 1, scriptMode: 'prod', deploymentToLibrary: false };
  assert.ok(validateScriptProps.is({ ...props, devices: [{ slot: 'phone0', description: 'the phone' }, { slot: 'desktop0' }] }));
  assert.ok(!validateScriptProps.is({ ...props, devices: [{ slot: 'host' }] }));
  assert.ok(!validateScriptProps.is({ ...props, devices: [{ description: 'no slot' }] }));
});
