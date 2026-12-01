import {useState, type CSSProperties} from 'react';
import {SKILL_GROUPS, type SkillItem, getSkillLevel} from '../data/skills';
import {IcedMatchaSvg} from './MatchaOrnaments';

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

export function SkillsSection() {
  return (
    <section className="wrap" id="skills">
      <div className="matcha-corner matcha-corner-tr" aria-hidden="true">
        <IcedMatchaSvg />
      </div>
      <div className="eyebrow rv">Skills &amp; Tools</div>
      <h2 className="rv">Teknologi &amp; alat yang dipelajari</h2>
      <p className="section-intro rv">
        Disusun berdasarkan proyek, latihan CTF, dan eksperimen yang pernah
        dikerjakan—bukan klaim keahlian instan.
      </p>

      <div id="sk">
        {SKILL_GROUPS.map((group) => (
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
                  <div>
                    <b>{skill.name}</b>
                    <small>{skill.summary}</small>
                  </div>
                  <span className="lv">{getSkillLevel(skill.name)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
