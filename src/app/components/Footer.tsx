import {useState} from 'react';
import {getLocalizedProfile, UI_COPY, type Language} from '../i18n/translations';
import {MatchaTwinLeafIcon} from './MatchaOrnaments';

interface FooterProps {
  lang: Language;
}

export function Footer({lang}: FooterProps) {
  const [rotation, setRotation] = useState(0);
  const currentYear = new Date().getFullYear();
  const profile = getLocalizedProfile(lang);
  const copy = UI_COPY[lang];

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <b style={{color: 'var(--text)'}}>{profile.footerBrand}</b> ·{' '}
          {copy.footer.tagline}
          <br />© <span id="yr">{currentYear}</span> Angga
        </div>

        <nav aria-label={copy.footer.navAriaLabel}>
          <a href="#projects">{copy.nav.projects}</a>
          <a href="#about">{copy.nav.about}</a>
          <a href="#experience">{copy.nav.experience}</a>
          <a href="#certificates">{copy.nav.certificates}</a>
          <a href="#skills">{copy.nav.skills}</a>
          <a href="#guestbook">{copy.nav.guestbook}</a>
          <a href="#contact">{copy.nav.contact}</a>
        </nav>

        <button
          type="button"
          id="leaf"
          aria-label={copy.footer.leafAriaLabel}
          onClick={() => setRotation((prev) => prev + 360)}
          style={{transform: `rotate(${rotation}deg)`}}
        >
          <MatchaTwinLeafIcon />
        </button>
      </div>
    </footer>
  );
}
