import {useState, type CSSProperties} from 'react';
import {type SkillItem, getSkillLevel} from '../data/skills';
import {
  getLocalizedSkillGroups,
  getLocalizedSkillLevel,
  UI_COPY,
  type Language,
} from '../i18n/translations';
import {IcedMatchaSvg} from './MatchaOrnaments';

interface SkillsSectionProps {
  lang: Language;
}

function SkillIcon({skill}: {skill: SkillItem}) {
  const [iconFailed, setIconFailed] = useState(false);

  if (skill.icon && !iconFailed) {
    return (
      <div className="ic" aria-hidden="true">
        <img
          src={skill.icon}
          alt=""
          className="ic-img"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setIconFailed(true)}
        />
      </div>
    );
  }

  return (
    <div className="ic" aria-hidden="true">
      {skill.name.slice(0, 2)}
    </div>
  );
}

export function SkillsSection({lang}: SkillsSectionProps) {
  const copy = UI_COPY[lang];
  const skillGroups = getLocalizedSkillGroups(lang);

  return (
    <section className="wrap" id="skills">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <IcedMatchaSvg />
      </div>
      <div className="eyebrow rv">{copy.sections.skillsEyebrow}</div>
      <h2 className="rv">{copy.sections.skillsTitle}</h2>
      <p className="section-intro rv">{copy.sections.skillsIntro}</p>

      <div id="sk">
        {skillGroups.map((group) => (
          <div key={group.category} className="sg">
            <h3 className="rv">{group.category}</h3>
            <div className="skills-grid">
              {group.items.map((skill, index) => (
                <div
                  key={skill.name}
                  className="sc rv"
                  style={{'--i': index} as CSSProperties}
                >
                  <SkillIcon skill={skill} />
                  <div className="sc-copy">
                    <b>{skill.name}</b>
                    <small>{skill.summary}</small>
                  </div>
                  <span className="lv">
                    {getLocalizedSkillLevel(getSkillLevel(skill.name), lang)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
