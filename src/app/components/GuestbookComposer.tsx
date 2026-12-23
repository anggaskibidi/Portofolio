import {Send} from 'lucide-react';
import {useEffect, useId, useRef, useState, type FormEvent} from 'react';
import {
  insertShortcodeAtCursor,
  type CustomEmoji,
} from '../data/customEmojis';
import {UI_COPY, type Language} from '../i18n/translations';
import {
  GUESTBOOK_MESSAGE_MAX,
  GUESTBOOK_NAME_MAX,
  validateGuestbookInput,
  type GuestbookValidationError,
} from '../utils/guestbookValidation';
import {EmojiPicker} from './EmojiPicker';

interface GuestbookComposerProps {
  lang: Language;
  name: string;
  onNameChange: (next: string) => void;
  onSubmit: (payload: {name: string; message: string}) => Promise<boolean>;
  cooldownSeconds: number;
  variant?: 'primary' | 'reply';
  autoFocusMessage?: boolean;
  onCancel?: () => void;
  replyingToName?: string;
}

export function GuestbookComposer({
  lang,
  name,
  onNameChange,
  onSubmit,
  cooldownSeconds,
  variant = 'primary',
  autoFocusMessage = false,
  onCancel,
  replyingToName,
}: GuestbookComposerProps) {
  const copy = UI_COPY[lang].guestbook;
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const nameId = useId();
  const msgId = useId();

  useEffect(() => {
    if (autoFocusMessage) {
      textareaRef.current?.focus();
    }
  }, [autoFocusMessage]);

  const mapValidationError = (code?: GuestbookValidationError): string => {
    switch (code) {
      case 'name_required':
        return copy.errors.nameRequired;
      case 'name_too_long':
        return copy.errors.nameTooLong;
      case 'message_required':
        return copy.errors.messageRequired;
      case 'message_too_long':
        return copy.errors.messageTooLong;
      default:
        return copy.errors.generic;
    }
  };

  const handleEmojiSelect = (emoji: CustomEmoji) => {
    const el = textareaRef.current;
    const start = el?.selectionStart ?? message.length;
    const end = el?.selectionEnd ?? message.length;
    const next = insertShortcodeAtCursor(
      message,
      start,
      end,
      emoji.code,
      GUESTBOOK_MESSAGE_MAX,
    );
    if (!next) {
      setFeedback({kind: 'error', text: copy.errors.messageTooLong});
      return;
    }
    setMessage(next.value);
    setFeedback(null);
    window.requestAnimationFrame(() => {
      const target = textareaRef.current;
      if (target) {
        target.focus();
        target.setSelectionRange(next.cursor, next.cursor);
      }
    });
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting || cooldownSeconds > 0) {
      return;
    }

    const validation = validateGuestbookInput(name, message, null);
    if (!validation.ok) {
      setFeedback({kind: 'error', text: mapValidationError(validation.error)});
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    const ok = await onSubmit({
      name: validation.name,
      message: validation.message,
    });
    setSubmitting(false);

    if (ok) {
      setMessage('');
      setFeedback({
        kind: 'success',
        text: variant === 'reply' ? copy.replySuccess : copy.postSuccess,
      });
    }
  };

  const isDisabled = submitting || cooldownSeconds > 0;
  const charRatio = message.length / GUESTBOOK_MESSAGE_MAX;

  return (
    <form
      className={`gb-form gb-form--${variant}`}
      onSubmit={(e) => {
        void handleSubmit(e);
      }}
      noValidate
    >
      <div className="gb-field">
        <label htmlFor={nameId} className="gb-label">
          {copy.nameLabel} <span className="gb-req" aria-hidden="true">*</span>
        </label>
        <input
          id={nameId}
          type="text"
          className="gb-input"
          value={name}
          maxLength={GUESTBOOK_NAME_MAX}
          onChange={(e) => {
            onNameChange(e.target.value);
            if (feedback?.kind === 'error') {
              setFeedback(null);
            }
          }}
          placeholder={copy.namePlaceholder}
          autoComplete="nickname"
          required
        />
      </div>

      <div className="gb-field">
        <label htmlFor={msgId} className="gb-label">
          {variant === 'reply' && replyingToName
            ? copy.replyLabel(replyingToName)
            : copy.messageLabel}{' '}
          <span className="gb-req" aria-hidden="true">*</span>
        </label>
        <textarea
          ref={textareaRef}
          id={msgId}
          className="gb-textarea"
          value={message}
          maxLength={GUESTBOOK_MESSAGE_MAX}
          rows={variant === 'reply' ? 3 : 4}
          onChange={(e) => {
            setMessage(e.target.value);
            if (feedback?.kind === 'error') {
              setFeedback(null);
            }
          }}
          placeholder={
            variant === 'reply'
              ? copy.replyPlaceholder
              : copy.messagePlaceholder
          }
          required
        />
      </div>

      <div className="gb-form-toolbar">
        <div className="gb-form-tools-left">
          <EmojiPicker
            onSelect={handleEmojiSelect}
            buttonLabel={copy.emojiButton}
            pickerTitle={copy.emojiPickerTitle}
            emptyHint={copy.emojiEmpty}
            disabled={submitting}
            align={variant === 'reply' ? 'start' : 'start'}
          />
          <span
            className={`gb-counter${charRatio > 0.9 ? ' is-near' : ''}`}
            aria-live="polite"
          >
            {message.length}/{GUESTBOOK_MESSAGE_MAX}
          </span>
        </div>

        <div className="gb-form-actions">
          {variant === 'reply' && onCancel && (
            <button
              type="button"
              className="gb-text-btn"
              onClick={onCancel}
              disabled={submitting}
            >
              {copy.cancel}
            </button>
          )}
          <button
            type="submit"
            className="btn gb-submit-btn"
            disabled={isDisabled}
          >
            <Send size={15} aria-hidden="true" />
            <span>
              {submitting
                ? copy.sending
                : cooldownSeconds > 0
                  ? copy.cooldown(cooldownSeconds)
                  : variant === 'reply'
                    ? copy.replySubmit
                    : copy.submit}
            </span>
          </button>
        </div>
      </div>

      {feedback && (
        <p
          className={`gb-feedback gb-feedback--${feedback.kind}`}
          role={feedback.kind === 'error' ? 'alert' : 'status'}
        >
          {feedback.text}
        </p>
      )}
    </form>
  );
}
