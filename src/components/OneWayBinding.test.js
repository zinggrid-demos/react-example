import React from 'react';
import { Simulate } from 'react-dom/test-utils';
import OneWayBinding from './OneWayBinding';
import { mount } from '../testUtils';

it('stringifies the second dataset on mount', () => {
  const m = mount(<OneWayBinding />);
  const data = JSON.parse(m.instance.state.stringData);
  expect(data).toHaveLength(5);
  expect(data[0]).toEqual({ breed: 'Chow Chow', name: 'Butter' });
  m.unmount();
});

it('toggles the pager attribute', () => {
  const m = mount(<OneWayBinding />);
  const box = m.container.querySelector('#pager-toggle');
  expect(box.checked).toBe(true);
  box.checked = false;
  Simulate.change(box);
  expect(m.instance.state.pagerOn).toBe(false);
  m.unmount();
});

it('updates the caption', () => {
  const m = mount(<OneWayBinding />);
  const input = m.container.querySelector('#caption-text');
  input.value = 'New caption';
  Simulate.change(input);
  expect(m.container.querySelector('zing-grid').getAttribute('caption')).toBe('New caption');
  m.unmount();
});

it('updates the theme', () => {
  const m = mount(<OneWayBinding />);
  const select = m.container.querySelector('#theme-text');
  select.value = 'ios';
  Simulate.change(select);
  expect(m.instance.state.theme).toBe('ios');
  m.unmount();
});

it('reflects textarea edits in state', () => {
  const m = mount(<OneWayBinding />);
  const ta = m.container.querySelector('textarea');
  ta.value = '[[9]]';
  Simulate.change(ta);
  expect(m.instance.state.stringData).toBe('[[9]]');
  m.unmount();
});

it('toggles dataIndex between datasets', () => {
  const m = mount(<OneWayBinding />);
  Simulate.click(m.container.querySelector('#cdBtn'));
  expect(m.instance.state.dataIndex).toBe(0);
  Simulate.click(m.container.querySelector('#cdBtn'));
  expect(m.instance.state.dataIndex).toBe(1);
  m.unmount();
});
