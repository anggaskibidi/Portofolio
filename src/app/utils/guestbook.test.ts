import assert from 'node:assert/strict';
import test from 'node:test';
import {
  insertShortcodeAtCursor,
  parseMessageTokens,
} from '../data/customEmojis.ts';
import {
  GUESTBOOK_MESSAGE_MAX,
  GUESTBOOK_NAME_MAX,
  groupGuestbookEntries,
  validateGuestbookInput,
  type GuestbookEntry,
} from './guestbookValidation.ts';

test('parseMessageTokens turns known shortcodes into inline emoji tokens safely', () => {
  const tokens = parseMessageTokens('Halo :matcha: keren <b>bang</b> :unknown:');
  assert.equal(tokens.length, 3);
  assert.deepEqual(tokens[0], {type: 'text', value: 'Halo '});
  assert.equal(tokens[1].type, 'emoji');
  if (tokens[1].type === 'emoji') {
    assert.equal(tokens[1].emoji.code, 'matcha');
  }
  assert.deepEqual(tokens[2], {
    type: 'text',
    value: ' keren <b>bang</b> :unknown:',
  });
});

test('insertShortcodeAtCursor respects spacing and max length', () => {
  const inserted = insertShortcodeAtCursor('Halo', 4, 4, 'leaf', GUESTBOOK_MESSAGE_MAX);
  assert.ok(inserted);
  assert.equal(inserted.value, 'Halo :leaf:');

  const blocked = insertShortcodeAtCursor(
    'a'.repeat(GUESTBOOK_MESSAGE_MAX - 2),
    10,
    10,
    'matcha',
    GUESTBOOK_MESSAGE_MAX,
  );
  assert.equal(blocked, null);
});

test('validateGuestbookInput enforces blueprint min/max and parentId rules', () => {
  assert.equal(validateGuestbookInput('  ', 'hello').error, 'name_required');
  assert.equal(
    validateGuestbookInput('a'.repeat(GUESTBOOK_NAME_MAX + 1), 'hello').error,
    'name_too_long',
  );
  assert.equal(validateGuestbookInput('Angga', '   ').error, 'message_required');
  assert.equal(
    validateGuestbookInput('Angga', 'a'.repeat(GUESTBOOK_MESSAGE_MAX + 1)).error,
    'message_too_long',
  );
  assert.equal(
    validateGuestbookInput('Angga', 'hi', '../bad/id').error,
    'invalid_parent',
  );

  const valid = validateGuestbookInput('  Angga  ', '  Mantap :matcha:  ', 'abc_123');
  assert.equal(valid.ok, true);
  assert.equal(valid.name, 'Angga');
  assert.equal(valid.message, 'Mantap :matcha:');
});

test('groupGuestbookEntries orders roots newest-first and replies oldest-first', () => {
  const entries: GuestbookEntry[] = [
    {
      id: 'root1',
      name: 'Budi',
      message: 'Pertama',
      parentId: null,
      isOwner: false,
      ownerUid: null,
      createdAtMs: 1000,
    },
    {
      id: 'root2',
      name: 'Sari',
      message: 'Kedua',
      parentId: null,
      isOwner: false,
      ownerUid: null,
      createdAtMs: 3000,
    },
    {
      id: 'reply2',
      name: 'Angga',
      message: 'Balasan kedua',
      parentId: 'root1',
      isOwner: true,
      ownerUid: 'u1',
      createdAtMs: 2500,
    },
    {
      id: 'reply1',
      name: 'Dina',
      message: 'Balasan pertama',
      parentId: 'root1',
      isOwner: false,
      ownerUid: null,
      createdAtMs: 1500,
    },
    {
      id: 'orphan',
      name: 'Ghost',
      message: 'Should not crash',
      parentId: 'missing-root',
      isOwner: false,
      ownerUid: null,
      createdAtMs: 4000,
    },
  ];

  const threads = groupGuestbookEntries(entries);
  assert.equal(threads.length, 2);
  assert.equal(threads[0].root.id, 'root2');
  assert.equal(threads[1].root.id, 'root1');
  assert.deepEqual(
    threads[1].replies.map((r) => r.id),
    ['reply1', 'reply2'],
  );
});
