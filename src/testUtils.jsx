import { vi } from 'vitest';
import React from 'react';
import ReactDOM from 'react-dom';

// Render a component into a detached container attached to the document.
export function mount(element) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const instance = ReactDOM.render(element, container);
  return {
    container,
    instance,
    unmount() {
      ReactDOM.unmountComponentAtNode(container);
      document.body.removeChild(container);
    }
  };
}

// <zing-grid> is a custom element that doesn't exist in jsdom, so give every
// element the grid API as vitest mocks. Returns the mocks for assertions.
export function stubGridApi() {
  const api = {
    setData: vi.fn(),
    setPager: vi.fn(),
    setCaption: vi.fn()
  };
  Object.keys(api).forEach(k => {
    HTMLElement.prototype[k] = api[k];
  });
  return api;
}

export function clearGridApi() {
  ['setData', 'setPager', 'setCaption'].forEach(k => {
    delete HTMLElement.prototype[k];
  });
}
