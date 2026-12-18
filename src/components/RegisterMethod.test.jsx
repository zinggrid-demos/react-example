import React from 'react';
import ZingGrid from 'zinggrid';
import RegisterMethod from './RegisterMethod';
import { mount, stubGridApi, clearGridApi } from '../testUtils';

let api;
beforeEach(() => { api = stubGridApi(); });
afterEach(clearGridApi);

it('sets grid data on mount', () => {
  const m = mount(<RegisterMethod />);
  expect(api.setData).toHaveBeenCalledTimes(1);
  expect(api.setData.mock.calls[0][0]).toHaveLength(3);
  m.unmount();
});

it('registers customRenderer with ZingGrid', () => {
  const m = mount(<RegisterMethod />);
  expect(ZingGrid.registerMethod).toHaveBeenCalledWith(
    m.instance.customRenderer,
    'customRenderer'
  );
  m.unmount();
});

it('customRenderer upper-cases text', () => {
  const m = mount(<RegisterMethod />);
  expect(m.instance.customRenderer('maria')).toBe('MARIA');
  m.unmount();
});

it('wires the renderer to the first column', () => {
  const m = mount(<RegisterMethod />);
  expect(m.container.querySelector('zg-column').getAttribute('renderer')).toBe('customRenderer');
  m.unmount();
});
