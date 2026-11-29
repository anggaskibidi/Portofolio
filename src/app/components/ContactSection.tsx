import {useEffect, useRef, useState, type MouseEvent} from 'react';
import {PROFILE} from '../data/profile';
import {triggerButtonRipple} from '../utils/ripple';
import {MatchaBranchSvg} from './MatchaOrnaments';

function normalizeExternalUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '#';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function getSocialLabel(url: string): string {
  if (/tiktok\.com/i.test(url)) {
    return 'TikTok ↗';
  }
  if (/instagram\.com/i.test(url)) {
    return 'Instagram ↗';
  }
  return 'LinkedIn ↗';
}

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

  const githubHref = normalizeExternalUrl(PROFILE.githubUrl);
  const socialHref = normalizeExternalUrl(PROFILE.linkedinUrl);
  const socialLabel = getSocialLabel(socialHref);

  return (
    <section className="wrap" id="contact">
      <div className="box rv">
        <div className="matcha-contact-corner" aria-hidden="true">
          <MatchaBranchSvg />
        </div>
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
            href={githubHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerButtonRipple}
          >
            GitHub ↗
          </a>
          <a
            className="btn o"
            id="li"
            href={socialHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerButtonRipple}
          >
            {socialLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
