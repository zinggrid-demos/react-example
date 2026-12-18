import { vi } from 'vitest';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { mount, stubGridApi, clearGridApi } from './testUtils';

beforeEach(() => {
  stubGridApi();
  global.fetch = vi.fn(() => new Promise(() => {}));
});
afterEach(clearGridApi);

function mountAt(path) {
  return mount(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

it('renders without crashing', () => {
  mountAt('/').unmount();
});

it('renders a nav link for every demo', () => {
  const m = mountAt('/');
  const hrefs = Array.from(m.container.querySelectorAll('nav a')).map(a =>
    a.getAttribute('href')
  );
  expect(hrefs).toEqual([
    '/read-only',
    '/one-way-binding',
    '/two-way-binding',
    '/conditional-rendering',
    '/register-method',
    '/ajax',
    '/methods',
    '/events'
  ]);
  m.unmount();
});

it('shows the Read-Only demo at the root path', () => {
  const m = mountAt('/');
  expect(m.container.querySelector('zing-grid').getAttribute('caption')).toBe(
    'Hello World'
  );
  m.unmount();
});

it('routes to the Methods demo', () => {
  const m = mountAt('/methods');
  expect(m.container.querySelector('#cdBtn')).not.toBeNull();
  m.unmount();
});
