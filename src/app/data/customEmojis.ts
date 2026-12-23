export interface CustomEmoji {
  /** Shortcode inserted inside colons, e.g. 'matcha' -> ':matcha:' */
  code: string;
  /** Accessible label & tooltip */
  label: string;
  /** Public URL path (e.g. '/images/emojis/my-sticker.png') or data URI */
  src: string;
}

function svgDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Curated inline emoji stickers displayed inside comments & replies.
 *
 * To add your own PNG emoji:
 * 1. Drop your transparent PNG into `public/images/emojis/nama-emoji.png`
 * 2. Add an entry here, e.g.:
 *    { code: 'ngakak', label: 'Ngakak', src: '/images/emojis/ngakak.png' }
 *
 * Visitors can pick it from the emoji button and it renders inline next to text
 * using the safe `:nama-emoji:` shortcode.
 */
export const CUSTOM_EMOJIS: readonly CustomEmoji[] = [
  {
    code: 'matcha',
    label: 'Matcha',
    src: svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="34" r="24" fill="#BCC8AE" stroke="#283128" stroke-width="3"/><ellipse cx="32" cy="24" rx="18" ry="8" fill="#647A63" stroke="#283128" stroke-width="2.5"/><path d="M22 23c3-4 17-4 20 0" fill="none" stroke="#E4E5D9" stroke-width="2.5" stroke-linecap="round"/><path d="M26 11c0-3 2-5 0-7M33 10c0-3 2-5 0-7M40 12c0-2.5 2-4.5 0-6.5" fill="none" stroke="#C58D70" stroke-width="2.5" stroke-linecap="round"/></svg>',
    ),
  },
  {
    code: 'leaf',
    label: 'Leaf',
    src: svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M12 52C12 24 30 12 52 12C52 34 40 52 12 52Z" fill="#899B80" stroke="#283128" stroke-width="3" stroke-linejoin="round"/><path d="M12 52C24 40 36 28 46 18" fill="none" stroke="#283128" stroke-width="2.5" stroke-linecap="round"/><path d="M26 38c6 0 11 2 14 5M33 31c0-6-2-10-4-13" fill="none" stroke="#FAF9F3" stroke-width="2" stroke-linecap="round" opacity="0.75"/></svg>',
    ),
  },
  {
    code: 'smile',
    label: 'Chill smile',
    src: svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#E4E5D9" stroke="#283128" stroke-width="3"/><circle cx="23" cy="27" r="3.4" fill="#283128"/><circle cx="41" cy="27" r="3.4" fill="#283128"/><circle cx="17" cy="36" r="4.5" fill="#C58D70" opacity="0.55"/><circle cx="47" cy="36" r="4.5" fill="#C58D70" opacity="0.55"/><path d="M22 39c3 6 17 6 20 0" fill="none" stroke="#283128" stroke-width="3" stroke-linecap="round"/></svg>',
    ),
  },
  {
    code: 'sparkle',
    label: 'Sparkle',
    src: svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 6l6.2 19.8L58 32l-19.8 6.2L32 58l-6.2-19.8L6 32l19.8-6.2Z" fill="#DDA588" stroke="#283128" stroke-width="3" stroke-linejoin="round"/><circle cx="49" cy="14" r="4.5" fill="#BCC8AE" stroke="#283128" stroke-width="2.2"/></svg>',
    ),
  },
  {
    code: 'heart',
    label: 'Heart',
    src: svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M32 54C16 43 8 33 8 22.5C8 14.5 14 9 21.5 9C26 9 30 11.4 32 15C34 11.4 38 9 42.5 9C50 9 56 14.5 56 22.5C56 33 48 43 32 54Z" fill="#C58D70" stroke="#283128" stroke-width="3" stroke-linejoin="round"/><path d="M18 19c1.5-3 4.5-4.5 7-4" fill="none" stroke="#FAF9F3" stroke-width="2.8" stroke-linecap="round" opacity="0.8"/></svg>',
    ),
  },
  {
    code: 'cool',
    label: 'Cool',
    src: svgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#BCC8AE" stroke="#283128" stroke-width="3"/><rect x="13" y="22" width="16" height="10" rx="4" fill="#283128"/><rect x="35" y="22" width="16" height="10" rx="4" fill="#283128"/><path d="M29 26h6" stroke="#283128" stroke-width="3"/><path d="M16 25h5M38 25h5" stroke="#FAF9F3" stroke-width="2" stroke-linecap="round" opacity="0.7"/><path d="M24 41c4 3.5 12 3.5 17-1" fill="none" stroke="#283128" stroke-width="3" stroke-linecap="round"/></svg>',
    ),
  },
];

const EMOJI_MAP = new Map<string, CustomEmoji>(
  CUSTOM_EMOJIS.map((emoji) => [emoji.code.toLowerCase(), emoji]),
);

const SHORTCODE_REGEX = /:([a-zA-Z0-9_-]{1,32}):/g;

export type MessageToken =
  | {type: 'text'; value: string}
  | {type: 'emoji'; emoji: CustomEmoji};

/**
 * Safely splits plain message text into alternating text and custom emoji tokens.
 * Unknown shortcodes remain untouched as plain text (no raw HTML injection).
 */
export function parseMessageTokens(message: string): MessageToken[] {
  if (!message) {
    return [];
  }

  const tokens: MessageToken[] = [];
  let lastIndex = 0;

  for (const match of message.matchAll(SHORTCODE_REGEX)) {
    const start = match.index ?? 0;
    const rawCode = match[1].toLowerCase();
    const emoji = EMOJI_MAP.get(rawCode);

    if (!emoji) {
      continue;
    }

    if (start > lastIndex) {
      tokens.push({type: 'text', value: message.slice(lastIndex, start)});
    }
    tokens.push({type: 'emoji', emoji});
    lastIndex = start + match[0].length;
  }

  if (lastIndex < message.length) {
    tokens.push({type: 'text', value: message.slice(lastIndex)});
  }

  return tokens;
}

/**
 * Inserts a `:shortcode:` token at the current textarea selection range
 * and returns the updated value plus the next cursor position.
 */
export function insertShortcodeAtCursor(
  currentValue: string,
  selectionStart: number,
  selectionEnd: number,
  code: string,
  maxLength: number,
): {value: string; cursor: number} | null {
  const safeStart = Math.max(0, Math.min(selectionStart, currentValue.length));
  const safeEnd = Math.max(safeStart, Math.min(selectionEnd, currentValue.length));

  const before = currentValue.slice(0, safeStart);
  const after = currentValue.slice(safeEnd);
  const token = `:${code}:`;
  const leadingSpace = before.length > 0 && !/\s$/.test(before) ? ' ' : '';
  const trailingSpace = after.length > 0 && !/^\s/.test(after) ? ' ' : '';
  const insertion = `${leadingSpace}${token}${trailingSpace}`;

  const nextValue = `${before}${insertion}${after}`;
  if (nextValue.length > maxLength) {
    return null;
  }

  return {
    value: nextValue,
    cursor: before.length + insertion.length,
  };
}
