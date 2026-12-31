// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { JsonEditor } from '../src/blocks/json-editor/JsonEditor';

afterEach(cleanup);

const value = { paint: { 'background-color': '#ffffff' } };

it('opens search and replace in the JSON editor and dismisses it with Escape', () => {
  const change = vi.fn();
  render(<JsonEditor value={value} ariaLabel="style.json" onChange={change} />);
  const editor = screen.getByRole('textbox', { name: 'style.json' });
  editor.focus();
  expect(fireEvent.keyDown(editor, { key: 'f', ctrlKey: true })).toBe(false);
  const search = screen.getByRole('textbox', { name: 'Find' });
  search.focus();
  expect(screen.getByRole('textbox', { name: 'Replace' })).toBeTruthy();
  fireEvent.keyDown(search, { key: 'Escape' });
  expect(screen.queryByRole('textbox', { name: 'Find' })).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it('lets a read-only listing be searched without exposing replacement', () => {
  render(<JsonEditor value={value} readOnly onChange={vi.fn()} searchPhrases={{ Find: '查找', Replace: '替换' }} />);
  const editor = screen.getByRole('textbox', { name: 'JSON editor' });
  expect(editor.tabIndex).toBe(0);
  editor.focus();
  expect(document.activeElement).toBe(editor);
  fireEvent.keyDown(editor, { key: 'f', ctrlKey: true });
  expect(screen.getByRole('textbox', { name: '查找' })).toBeTruthy();
  expect(screen.queryByRole('textbox', { name: '替换' })).toBeNull();
});
