import {useState} from 'react';
import {PROFILE} from '../data/profile';
import {MatchaTwinLeafIcon} from './MatchaOrnaments';

export function Footer() {
  const [rotation, setRotation] = useState(0);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <b style={{color: 'var(--text)'}}>{PROFILE.footerBrand}</b> · Building
          things with code, creativity, and curiosity.
          <br />© <span id="yr">{currentYear}</span> Angga
        </div>

        <nav aria-label="Navigasi footer">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#certificates">Certificates</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          type="button"
          id="leaf"
          aria-label="Putar daun matcha"
          onClick={() => setRotation((prev) => prev + 360)}
          style={{transform: `rotate(${rotation}deg)`}}
        >
          <MatchaTwinLeafIcon />
        </button>
      </div>
    </footer>
  );
}
