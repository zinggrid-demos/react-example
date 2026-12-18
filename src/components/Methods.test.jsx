import React from 'react';
import { Simulate } from 'react-dom/test-utils';
import Methods from './Methods';
import { mount, stubGridApi, clearGridApi } from '../testUtils';

let api, m;
beforeEach(() => {
  api = stubGridApi();
  m = mount(<Methods />);
});
afterEach(() => {
  m.unmount();
  clearGridApi();
});

it('fills the textarea with the initial datastore', () => {
  const ta = m.container.querySelector('textarea');
  expect(JSON.parse(ta.value)).toHaveLength(5);
});

it('calls setData with the parsed textarea JSON', () => {
  const ta = m.container.querySelector('textarea');
  ta.value = '[{"a":1}]';
  Simulate.click(m.container.querySelector('#cdBtn'));
  expect(api.setData).toHaveBeenCalledWith([{ a: 1 }]);
});

it('toggles the pager through the grid API', () => {
  const box = m.container.querySelector('#pagerBox');
  Simulate.change(box);
  expect(api.setPager).toHaveBeenCalledWith(true);
  expect(m.instance.state.pager).toBe(true);
  Simulate.change(box);
  expect(api.setPager).toHaveBeenLastCalledWith(false);
});

it('sets the caption through the grid API', () => {
  const input = m.container.querySelector('input[type="text"]');
  input.value = 'Dogs';
  Simulate.click(m.container.querySelector('button'));
  expect(api.setCaption).toHaveBeenCalledWith('Dogs');
  expect(m.instance.state.cText).toBe('Dogs');
});

it('handleEvent copies grid data into the datastore', () => {
  m.instance.grid.data = [{ x: 1 }];
  m.instance.handleEvent({});
  expect(m.instance.state.datastore).toBe('[{"x":1}]');
});
