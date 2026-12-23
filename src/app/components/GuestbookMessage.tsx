import {useMemo} from 'react';
import {parseMessageTokens} from '../data/customEmojis';

interface GuestbookMessageProps {
  text: string;
}

export function GuestbookMessage({text}: GuestbookMessageProps) {
  const tokens = useMemo(() => parseMessageTokens(text), [text]);

  return (
    <p className="gb-msg">
      {tokens.map((token, idx) =>
        token.type === 'emoji' ? (
          <img
            key={`${token.emoji.code}-${idx}`}
            src={token.emoji.src}
            alt={`:${token.emoji.code}:`}
            title={token.emoji.label}
            className="gb-inline-emoji"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span key={idx}>{token.value}</span>
        ),
      )}
    </p>
  );
}
