import React from 'react';
import { Simulate } from 'react-dom/test-utils';
import ReadOnly from './ReadOnly';
import { mount, stubGridApi, clearGridApi } from '../testUtils';

let api;
beforeEach(() => { api = stubGridApi(); });
afterEach(clearGridApi);

it('loads the datastore into the grid on mount', () => {
  const m = mount(<ReadOnly />);
  expect(api.setData).toHaveBeenCalledWith([[1, 2, 3], [4, 5, 6]]);
  m.unmount();
});

it('renders three columns', () => {
  const m = mount(<ReadOnly />);
  expect(m.container.querySelectorAll('zg-column').length).toBe(3);
  m.unmount();
});

it('updates the grid theme from the select', () => {
  const m = mount(<ReadOnly />);
  const select = m.container.querySelector('select');
  select.value = 'dark';
  Simulate.change(select);
  expect(m.instance.state.theme).toBe('dark');
  expect(m.container.querySelector('zing-grid').getAttribute('theme')).toBe('dark');
  m.unmount();
});
