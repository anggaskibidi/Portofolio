import type {Language} from '../i18n/translations';

export const GUESTBOOK_NAME_MIN = 1;
export const GUESTBOOK_NAME_MAX = 40;
export const GUESTBOOK_MESSAGE_MIN = 1;
export const GUESTBOOK_MESSAGE_MAX = 1000;
export const GUESTBOOK_ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;
export const GUESTBOOK_QUERY_LIMIT = 80;
export const GUESTBOOK_COOLDOWN_MS = 10_000;
export const GUESTBOOK_NAME_STORAGE_KEY = 'angga-guestbook-name';
export const GUESTBOOK_COOLDOWN_STORAGE_KEY = 'angga-guestbook-last-post';

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  parentId: string | null;
  isOwner: boolean;
  ownerUid: string | null;
  createdAtMs: number | null;
}

export interface GuestbookThread {
  root: GuestbookEntry;
  replies: GuestbookEntry[];
}

export type GuestbookValidationError =
  | 'name_required'
  | 'name_too_long'
  | 'message_required'
  | 'message_too_long'
  | 'invalid_parent';

export interface GuestbookValidationResult {
  ok: boolean;
  name: string;
  message: string;
  parentId: string | null;
  error?: GuestbookValidationError;
}

export function validateGuestbookInput(
  rawName: string,
  rawMessage: string,
  parentId: string | null = null,
): GuestbookValidationResult {
  const name = rawName.trim();
  const message = rawMessage.trim();

  if (name.length < GUESTBOOK_NAME_MIN) {
    return {ok: false, name, message, parentId, error: 'name_required'};
  }
  if (name.length > GUESTBOOK_NAME_MAX) {
    return {ok: false, name, message, parentId, error: 'name_too_long'};
  }
  if (message.length < GUESTBOOK_MESSAGE_MIN) {
    return {ok: false, name, message, parentId, error: 'message_required'};
  }
  if (message.length > GUESTBOOK_MESSAGE_MAX) {
    return {ok: false, name, message, parentId, error: 'message_too_long'};
  }
  if (
    parentId !== null &&
    (parentId.length < 1 ||
      parentId.length > 128 ||
      !GUESTBOOK_ID_PATTERN.test(parentId))
  ) {
    return {ok: false, name, message, parentId, error: 'invalid_parent'};
  }

  return {ok: true, name, message, parentId};
}

export function groupGuestbookEntries(
  entries: readonly GuestbookEntry[],
): GuestbookThread[] {
  const roots: GuestbookEntry[] = [];
  const repliesByParent = new Map<string, GuestbookEntry[]>();

  for (const entry of entries) {
    if (entry.parentId === null) {
      roots.push(entry);
    } else {
      const bucket = repliesByParent.get(entry.parentId);
      if (bucket) {
        bucket.push(entry);
      } else {
        repliesByParent.set(entry.parentId, [entry]);
      }
    }
  }

  // Newest root comments first
  roots.sort((a, b) => (b.createdAtMs ?? Number.MAX_SAFE_INTEGER) - (a.createdAtMs ?? Number.MAX_SAFE_INTEGER));

  return roots.map((root) => {
    const replies = repliesByParent.get(root.id) ?? [];
    // Oldest reply first inside a thread for natural reading flow
    replies.sort((a, b) => (a.createdAtMs ?? Number.MAX_SAFE_INTEGER) - (b.createdAtMs ?? Number.MAX_SAFE_INTEGER));
    return {root, replies};
  });
}

export function getAvatarInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) {
    return '?';
  }
  return Array.from(trimmed)[0].toUpperCase();
}

export function getAvatarTone(name: string, isOwner: boolean): number {
  if (isOwner) {
    return 0;
  }
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % 997;
  }
  return (hash % 4) + 1;
}

export function formatGuestbookDate(
  timestampMs: number | null,
  lang: Language,
): string {
  if (timestampMs === null) {
    return lang === 'id' ? 'Baru saja' : 'Just now';
  }
  try {
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(timestampMs));
  } catch {
    return '';
  }
}

export function getRemainingCooldownSeconds(nowMs: number = Date.now()): number {
  try {
    const stored = window.localStorage.getItem(GUESTBOOK_COOLDOWN_STORAGE_KEY);
    if (!stored) {
      return 0;
    }
    const lastMs = Number(stored);
    if (!Number.isFinite(lastMs)) {
      return 0;
    }
    const remainingMs = GUESTBOOK_COOLDOWN_MS - (nowMs - lastMs);
    return remainingMs > 0 ? Math.ceil(remainingMs / 1000) : 0;
  } catch {
    return 0;
  }
}

export function markPostTimestamp(nowMs: number = Date.now()): void {
  try {
    window.localStorage.setItem(GUESTBOOK_COOLDOWN_STORAGE_KEY, String(nowMs));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function loadSavedGuestbookName(): string {
  try {
    return window.localStorage.getItem(GUESTBOOK_NAME_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function saveGuestbookName(name: string): void {
  try {
    window.localStorage.setItem(GUESTBOOK_NAME_STORAGE_KEY, name.slice(0, GUESTBOOK_NAME_MAX));
  } catch {
    // Ignore storage failures
  }
}
