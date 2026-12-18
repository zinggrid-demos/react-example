import { vi } from 'vitest';
import React from 'react';
import Events from './Events';
import { mount } from '../testUtils';

let m, grid, log;
beforeEach(() => {
  log = vi.spyOn(console, 'log').mockImplementation(() => {});
  m = mount(<Events />);
  grid = m.container.querySelector('zing-grid');
});
afterEach(() => {
  m.unmount();
  log.mockRestore();
});

const fire = (type, detail) => grid.dispatchEvent(new CustomEvent(type, { detail }));
const logHtml = () => m.container.querySelector('#eventLog').innerHTML;

it('assigns six records to the grid', () => {
  expect(JSON.parse(grid.data)).toHaveLength(6);
});

it('logs events with a target and data', () => {
  fire('cell:click', { ZGTarget: { localName: 'zg-cell' }, ZGData: { a: 1 } });
  expect(logHtml()).toContain('cell:click from zg-cell');
  expect(logHtml()).toContain('{"a":1}');
});

it('logs events with data only as coming from zing-grid', () => {
  fire('grid:pagechange', { ZGData: { page: 2 } });
  expect(logHtml()).toContain('grid:pagechange from zing-grid');
  expect(logHtml()).toContain('{"page":2}');
});

it('logs events with no data to console and the log', () => {
  fire('grid:ready', {});
  expect(log).toHaveBeenCalledWith('grid:ready from zing-grid');
  expect(logHtml()).toContain('grid:ready from zing-grid');
});

it('accumulates log entries', () => {
  fire('grid:ready', {});
  fire('grid:ready', {});
  expect(logHtml().match(/grid:ready/g)).toHaveLength(2);
});
