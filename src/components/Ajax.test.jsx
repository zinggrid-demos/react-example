import { vi } from 'vitest';
import React from 'react';
import Ajax from './Ajax';
import { mount } from '../testUtils';

const flush = () => new Promise(r => setImmediate(r));

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

it('fetches shows.json and sets data after the delay', async () => {
  const shows = [{ title: 'A' }];
  global.fetch = vi.fn(() =>
    Promise.resolve({ json: () => Promise.resolve({ shows }) })
  );
  const m = mount(<Ajax />);
  expect(global.fetch).toHaveBeenCalledWith('./shows.json');
  expect(m.instance.state.json).toBeUndefined();

  // let the promise chain settle without relying on the faked timers
  for (let i = 0; i < 5; i++) await Promise.resolve();
  vi.runAllTimers();
  expect(m.instance.state.json).toBe(JSON.stringify(shows));
  m.unmount();
});

it('logs and keeps data undefined when fetch fails', async () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {});
  const err = new Error('nope');
  global.fetch = vi.fn(() => Promise.reject(err));
  const m = mount(<Ajax />);
  for (let i = 0; i < 5; i++) await Promise.resolve();
  vi.runAllTimers();
  expect(log).toHaveBeenCalledWith(err);
  expect(m.instance.state.json).toBeUndefined();
  log.mockRestore();
  m.unmount();
});
