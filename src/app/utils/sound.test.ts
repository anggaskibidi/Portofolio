import test from 'node:test';
import assert from 'node:assert/strict';
import {getClickSoundNotes, getWelcomeSoundNotes} from './sound';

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

test('getWelcomeSoundNotes returns a soft three-note rising chime', () => {
  const notes = getWelcomeSoundNotes();
  assert.equal(notes.length, 3);
  for (const note of notes) {
    assert.ok(note.gain > 0 && note.gain <= 0.1);
    assert.ok(note.duration > 0 && note.duration <= 0.35);
    assert.ok(note.harmonicFreq && note.harmonicFreq > note.startFreq);
  }
  assert.ok(notes[0].startFreq < notes[1].startFreq);
  assert.ok(notes[1].startFreq < notes[2].startFreq);
});
