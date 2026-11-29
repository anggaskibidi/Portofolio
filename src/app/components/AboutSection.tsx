import type {CSSProperties} from 'react';
import {PROFILE, TIMELINE} from '../data/profile';
import {MatchaChasenSvg} from './MatchaOrnaments';

export function AboutSection() {
  return (
    <section className="wrap" id="about">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaChasenSvg />
      </div>
      <div className="cols">
        <div className="rv">
          <div className="eyebrow">About</div>
          <h2>{PROFILE.aboutHeading}</h2>
          <p>{PROFILE.aboutParagraphs[0]}</p>
          <p style={{color: 'var(--muted)'}}>{PROFILE.aboutParagraphs[1]}</p>
        </div>

        <ol className="tl" id="tl">
          {TIMELINE.map((item, index) => (
            <li
              key={item.title}
              className="rv"
              style={{'--i': index} as CSSProperties}
            >
              <b>{item.title}</b>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
