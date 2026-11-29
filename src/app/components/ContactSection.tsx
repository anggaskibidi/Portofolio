import {useEffect, useRef, useState, type MouseEvent} from 'react';
import {PROFILE} from '../data/profile';
import {triggerButtonRipple} from '../utils/ripple';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async (event: MouseEvent<HTMLButtonElement>) => {
    triggerButtonRipple(event);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Clipboard may be unavailable in non-secure contexts
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <section className="wrap" id="contact">
      <div className="box rv">
        <h2>{PROFILE.contactHeading}</h2>
        <p>{PROFILE.contactSubtitle}</p>
        <div className="cta" style={{justifyContent: 'center'}}>
          <button
            type="button"
            className="btn"
            id="copy"
            onClick={handleCopyEmail}
          >
            {copied ? 'Tersalin ✓' : 'Salin email'}
          </button>
          <a
            className="btn o"
            id="gh"
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerButtonRipple}
          >
            GitHub ↗
          </a>
          <a
            className="btn o"
            id="li"
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerButtonRipple}
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}
