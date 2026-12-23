import {useState, type CSSProperties} from 'react';
import {
  getLocalizedProfile,
  getLocalizedTimeline,
  UI_COPY,
  type Language,
} from '../i18n/translations';
import {MatchaChasenSvg} from './MatchaOrnaments';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({lang}: AboutSectionProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const profile = getLocalizedProfile(lang);
  const timeline = getLocalizedTimeline(lang);
  const copy = UI_COPY[lang];
  const showAvatar = Boolean(profile.avatarUrl) && !avatarFailed;

  return (
    <section className="wrap" id="about">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <MatchaChasenSvg />
      </div>
      <div className="cols">
        <div className="about-copy-col">
          <div className="rv">
            <div className="eyebrow">{copy.sections.aboutEyebrow}</div>
            <h2>{profile.aboutHeading}</h2>
            <p>{profile.aboutParagraphs[0]}</p>
            <p style={{color: 'var(--muted)'}}>{profile.aboutParagraphs[1]}</p>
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
                    src={profile.avatarUrl}
                    alt={profile.avatarAlt ?? profile.brandName}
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
              <strong>{profile.brandName}</strong>
              <span>{profile.heroStatus}</span>
              <small>{copy.sections.aboutMetaTagline}</small>
            </figcaption>
          </figure>
        </div>

        <ol className="tl" id="tl">
          {timeline.map((item, index) => (
            <li
              key={index}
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
