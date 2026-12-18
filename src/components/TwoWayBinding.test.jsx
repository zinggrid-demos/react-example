import { vi } from 'vitest';
import React from 'react';
import { Simulate } from 'react-dom/test-utils';
import TwoWayBinding from './TwoWayBinding';
import { mount } from '../testUtils';

let m, grid, log;
beforeEach(() => {
  log = vi.spyOn(console, 'log').mockImplementation(() => {});
  m = mount(<TwoWayBinding />);
  grid = m.container.querySelector('zing-grid');
});
afterEach(() => {
  m.unmount();
  log.mockRestore();
});

const fire = (type, detail) =>
  grid.dispatchEvent(new CustomEvent(type, { detail }));

it('seeds the textarea with the datastore as JSON', () => {
  const ta = m.container.querySelector('textarea');
  expect(JSON.parse(ta.value)).toEqual(m.instance.state.datastore);
  expect(JSON.parse(ta.value)).toHaveLength(4);
});

it('replaces a row on data:recordchange', () => {
  fire('data:recordchange', {
    ZGData: { rowIndex: 1, data: { breed: 'Poodle', name: 'Rex' } }
  });
  expect(m.instance.state.datastore[1]).toEqual({ breed: 'Poodle', name: 'Rex' });
  expect(m.instance.state.datastore).toHaveLength(4);
});

it('replaces a row on data:cellchange', () => {
  fire('data:cellchange', {
    ZGData: { rowIndex: 0, data: { breed: 'Husky', name: 'Ziva' } }
  });
  expect(m.instance.state.datastore[0].breed).toBe('Husky');
});

it('appends a row on data:recordinsert', () => {
  fire('data:recordinsert', {
    ZGData: { data: { breed: 'Beagle', name: 'Snoopy' } }
  });
  const store = m.instance.state.datastore;
  expect(store).toHaveLength(5);
  expect(store[4]).toEqual({ breed: 'Beagle', name: 'Snoopy' });
});

it('removes a row on data:recorddelete', () => {
  fire('data:recorddelete', { ZGData: { data: { nOriginalIndex: 0 } } });
  const store = m.instance.state.datastore;
  expect(store).toHaveLength(3);
  expect(store.map(r => r.name)).not.toContain('Ziva');
});

it('parses textarea edits into the datastore', () => {
  const ta = m.container.querySelector('textarea');
  ta.value = '[{"breed":"Lab","name":"Max"}]';
  Simulate.change(ta);
  expect(m.instance.state.datastore).toEqual([{ breed: 'Lab', name: 'Max' }]);
  expect(m.instance.state.stringData).toBe(ta.value);
});
