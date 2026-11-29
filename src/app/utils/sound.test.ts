import test from 'node:test';
import assert from 'node:assert/strict';
import {getClickSoundNotes} from './sound';

test('getClickSoundNotes produces pleasant bounded notes for every interaction kind', () => {
  const kinds = ['tap', 'open', 'close', 'toggle', 'success'] as const;

  for (const kind of kinds) {
    const notes = getClickSoundNotes(kind);
    assert.ok(notes.length >= 1);
    for (const note of notes) {
      assert.ok(note.gain > 0 && note.gain <= 0.15);
      assert.ok(note.duration > 0 && note.duration <= 0.15);
      assert.ok(note.startFreq > 0 && note.endFreq > 0);
    }
  }
});

test('open and success interactions use two-note melodic phrasing', () => {
  assert.equal(getClickSoundNotes('open').length, 2);
  assert.equal(getClickSoundNotes('success').length, 2);
  assert.equal(getClickSoundNotes('tap').length, 1);
});
