import { vi } from 'vitest';
import React from 'react';
import { Simulate } from 'react-dom/test-utils';
import ConditionalRendering from './ConditionalRendering';
import { mount } from '../testUtils';

beforeEach(() => {
  vi.useFakeTimers();
  global.fetch = vi.fn(url =>
    Promise.resolve({
      json: () =>
        Promise.resolve({ shows: [{ src: url }] })
    })
  );
});
afterEach(() => vi.useRealTimers());

const settle = async () => {
  for (let i = 0; i < 6; i++) await Promise.resolve();
  vi.runAllTimers();
};

const indexes = m =>
  Array.from(m.container.querySelectorAll('zg-column')).map(c => c.getAttribute('index'));

it('fetches both datasets on mount', () => {
  const m = mount(<ConditionalRendering />);
  expect(global.fetch).toHaveBeenCalledWith('./shows.json');
  expect(global.fetch).toHaveBeenCalledWith('./shows2.json');
  m.unmount();
});

it('stores both datasets as JSON strings', async () => {
  const m = mount(<ConditionalRendering />);
  await settle();
  expect(JSON.parse(m.instance.state.json)).toEqual([{ src: './shows.json' }]);
  expect(JSON.parse(m.instance.state.json2)).toEqual([{ src: './shows2.json' }]);
  m.unmount();
});

it('renders the default columns first', () => {
  const m = mount(<ConditionalRendering />);
  expect(indexes(m)).toEqual(['title', 'genre']);
  expect(m.container.querySelector('button').textContent).toContain('Second');
  m.unmount();
});

it('toggles columns, caption and button label', () => {
  const m = mount(<ConditionalRendering />);
  Simulate.click(m.container.querySelector('button'));
  expect(indexes(m)).toEqual(['titleChanged', 'genreChanged']);
  expect(m.container.querySelector('zing-grid').getAttribute('caption')).toBe('Shows 2');
  expect(m.container.querySelector('button').textContent).toContain('First');
  Simulate.click(m.container.querySelector('button'));
  expect(indexes(m)).toEqual(['title', 'genre']);
  m.unmount();
});
