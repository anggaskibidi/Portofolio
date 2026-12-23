import {SmilePlus} from 'lucide-react';
import {useEffect, useId, useRef, useState} from 'react';
import {CUSTOM_EMOJIS, type CustomEmoji} from '../data/customEmojis';

interface EmojiPickerProps {
  onSelect: (emoji: CustomEmoji) => void;
  buttonLabel: string;
  pickerTitle: string;
  emptyHint: string;
  disabled?: boolean;
  align?: 'start' | 'end';
}

export function EmojiPicker({
  onSelect,
  buttonLabel,
  pickerTitle,
  emptyHint,
  disabled = false,
  align = 'start',
}: EmojiPickerProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const popoverId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div className="gb-emoji-root" ref={rootRef}>
      <button
        type="button"
        className={`gb-emoji-trigger${open ? ' is-open' : ''}`}
        onClick={() => setOpen((prev) => !prev)}
        disabled={disabled}
        aria-expanded={open}
        aria-controls={popoverId}
        aria-label={buttonLabel}
        title={buttonLabel}
      >
        <SmilePlus size={17} aria-hidden="true" />
        <span>{buttonLabel}</span>
      </button>

      {open && (
        <div
          id={popoverId}
          role="dialog"
          aria-label={pickerTitle}
          className={`gb-emoji-popover gb-emoji-popover--${align}`}
        >
          <div className="gb-emoji-popover-head">{pickerTitle}</div>
          {CUSTOM_EMOJIS.length === 0 ? (
            <p className="gb-emoji-empty">{emptyHint}</p>
          ) : (
            <div className="gb-emoji-grid">
              {CUSTOM_EMOJIS.map((emoji) => (
                <button
                  key={emoji.code}
                  type="button"
                  className="gb-emoji-item"
                  onClick={() => {
                    onSelect(emoji);
                    setOpen(false);
                  }}
                  title={`:${emoji.code}: — ${emoji.label}`}
                  aria-label={`${emoji.label} (:${emoji.code}:)`}
                >
                  <img
                    src={emoji.src}
                    alt={emoji.label}
                    className="gb-emoji-thumb"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
