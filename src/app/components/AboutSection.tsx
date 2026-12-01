import {useState, type CSSProperties} from 'react';
import {PROFILE, TIMELINE} from '../data/profile';
import {MatchaChasenSvg} from './MatchaOrnaments';

export function AboutSection() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const showAvatar = Boolean(PROFILE.avatarUrl) && !avatarFailed;

  return (
    <section className="wrap" id="about">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaChasenSvg />
      </div>
      <div className="cols">
        <div className="about-copy-col">
          <div className="rv">
            <div className="eyebrow">About</div>
            <h2>{PROFILE.aboutHeading}</h2>
            <p>{PROFILE.aboutParagraphs[0]}</p>
            <p style={{color: 'var(--muted)'}}>{PROFILE.aboutParagraphs[1]}</p>
          </div>

          <figure
            className="about-pfp-showcase rv"
            style={{'--i': 1} as CSSProperties}
          >
            <div className="about-pfp-stage">
              <span className="about-pfp-halo" aria-hidden="true" />
              <div className="about-pfp-frame">
                {showAvatar ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.avatarAlt ?? PROFILE.brandName}
                    className="about-pfp-img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                  />
                ) : (
                  <span className="about-pfp-fallback" aria-hidden="true">
                    A
                  </span>
                )}
              </div>
            </div>
            <figcaption className="about-pfp-meta">
              <strong>{PROFILE.brandName}</strong>
              <span>{PROFILE.heroStatus}</span>
              <small>Code · UI/UX · Linux &amp; CTF</small>
            </figcaption>
          </figure>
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
