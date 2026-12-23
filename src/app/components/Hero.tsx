import {Award} from 'lucide-react';
import {useState, type CSSProperties} from 'react';
import {getLocalizedProfile, UI_COPY, type Language} from '../i18n/translations';
import {triggerButtonRipple} from '../utils/ripple';
import {MatchaBranchSvg, MatchaSwirlCrestSvg} from './MatchaOrnaments';

interface HeroProps {
  lang: Language;
}

const AMBIENT_DOTS = [
  {left: '6%', bottom: '12%', delay: '0s'},
  {left: '22%', bottom: '4%', delay: '-3s'},
  {left: '41%', bottom: '20%', delay: '-6s'},
  {left: '63%', bottom: '8%', delay: '-2s'},
  {left: '78%', bottom: '26%', delay: '-5s'},
  {left: '93%', bottom: '6%', delay: '-7s'},
];

export function Hero({lang}: HeroProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const profile = getLocalizedProfile(lang);
  const copy = UI_COPY[lang];
  const showAvatar = Boolean(profile.avatarUrl) && !avatarFailed;

  return (
    <section className="wrap" id="home">
      <div className="dots" aria-hidden="true">
        {AMBIENT_DOTS.map((dot, index) => (
          <i
            key={index}
            style={
              {
                left: dot.left,
                '--b': dot.bottom,
                '--d': dot.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="matcha-corner matcha-corner-hero-bl" aria-hidden="true">
        <MatchaSwirlCrestSvg />
      </div>
      <div className="matcha-corner matcha-corner-hero-br" aria-hidden="true">
        <MatchaBranchSvg />
      </div>

      <div id="hero">
        <div className="rv">
          <h1>
            {profile.heroGreeting} <em>{profile.heroName}</em>
          </h1>
          <p className="lead">{profile.heroLead}</p>
          <div className="cta">
            <a className="btn" href="#projects" onClick={triggerButtonRipple}>
              {copy.hero.viewWork}
            </a>
            <a
              className="btn s"
              href="#certificates"
              onClick={triggerButtonRipple}
            >
              <Award size={16} aria-hidden="true" />
              <span>{copy.hero.viewCertificates}</span>
            </a>
            <a className="btn o" href="#contact" onClick={triggerButtonRipple}>
              {copy.hero.getInTouch}
            </a>
          </div>
        </div>

        <div
          className="stage rv"
          style={{'--i': 2} as CSSProperties}
          aria-hidden={!showAvatar}
        >
          <div className="par">
            <div className="orbit" aria-hidden="true">
              <i />
            </div>
            <div className={`blob b1${showAvatar ? ' has-avatar' : ''}`}>
              {showAvatar ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt ?? profile.brandName}
                  className="avatar-img"
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                />
              ) : (
                <b>A</b>
              )}
            </div>
            <div className="blob b2" aria-hidden="true" />
            {profile.floatingBadges.map((badge) => (
              <span
                key={badge.label}
                className="badge"
                aria-hidden="true"
                style={
                  {
                    top: badge.style.top,
                    bottom: badge.style.bottom,
                    left: badge.style.left,
                    right: badge.style.right,
                    '--d': badge.style.delay,
                  } as CSSProperties
                }
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
