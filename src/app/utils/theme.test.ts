import test from 'node:test';
import assert from 'node:assert/strict';
import {getNextTheme, parseStoredTheme, resolveTheme} from './theme';

test('resolveTheme respects saved preference over system preference', () => {
  assert.equal(resolveTheme('light', true), 'light');
  assert.equal(resolveTheme('dark', false), 'dark');
});

test('resolveTheme falls back to system preference when nothing is saved', () => {
  assert.equal(resolveTheme(null, true), 'dark');
  assert.equal(resolveTheme(null, false), 'light');
});

test('getNextTheme toggles between light and dark', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});

test('parseStoredTheme ignores invalid storage strings', () => {
  assert.equal(parseStoredTheme('dark'), 'dark');
  assert.equal(parseStoredTheme('light'), 'light');
  assert.equal(parseStoredTheme('sepia'), null);
  assert.equal(parseStoredTheme(null), null);
});
