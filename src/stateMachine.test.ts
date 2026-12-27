import { expect, it } from '@jest/globals';
import storeFactory from './logic/storeFactory';
import { createStore } from './stateMachine';

it('saves the latest state on beforeunload only while enabled', () => {
  createStore({ count: 0 }, { persist: 'beforeUnload' });
  storeFactory.state = { count: 2 };

  expect(sessionStorage.getItem('__LSM__')).toBeNull();
  window.dispatchEvent(new Event('beforeunload'));
  expect(sessionStorage.getItem('__LSM__')).toBe('{"count":2}');

  createStore({}, { persist: 'none' });
  sessionStorage.clear();
  window.dispatchEvent(new Event('beforeunload'));
  expect(sessionStorage.getItem('__LSM__')).toBeNull();
});
