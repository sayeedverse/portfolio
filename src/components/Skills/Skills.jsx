import { motion } from 'framer-motion';
import { Code2, Layers, BrainCircuit, Wrench, ArrowUpRight, ExternalLink, Cpu, Terminal, Database, Brain, Eye, GitBranch, Monitor } from 'lucide-react';
import { skillCategories, personal } from '../../data/portfolio.js';
import { GithubIcon } from '../icons.jsx';

const categoryIcons = [Code2, Layers, BrainCircuit, Wrench];

// Coding profiles — GitHub and Codolio only. URLs/handles come from
// portfolio.js (personal.github / personal.codolio); nothing invented.
const profiles = [
  {
    name: 'GitHub',
    handle: '@sayeedverse',
    description: 'Open source projects & code',
    url: personal.github,
    tint: 'github',
    label: "Sayeed Anwar's GitHub profile (opens in a new tab)",
  },
  {
    name: 'Codolio',
    handle: '@Sayeedcodoliyo',
    description: 'Problem-solving practice & coding journey',
    url: personal.codolio,
    tint: 'codolio',
    label: "Sayeed Anwar's Codolio profile (opens in a new tab)",
  },
];

// Icon for every skill tile, keyed by exact skill name.
const skillIcons = {
  'C++': Terminal,
  Python: Code2,
  'Data Structures & Algorithms': Database,
  'Artificial Intelligence': Brain,
  'Machine Learning': Cpu,
  'Computer Vision': Eye,
  Git: GitBranch,
  GitHub: GithubIcon,
  'Visual Studio Code': Monitor,
};

function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <motion.div
          className="section-head section-head--center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="pill">
            <Cpu size={13} aria-hidden="true" />
            Technical Competencies
          </span>
          <h2 className="section-title" id="skills-heading">
            Tools, Technologies &amp; <span className="grad">Tech Stack</span>
          </h2>
          <p className="section-subtitle">
            The foundations I&apos;m building — programming, computer science fundamentals,
            and AI &amp; ML.
          </p>
        </motion.div>

        <div className="skills__grid">
          {skillCategories.map((category, i) => {
            const Icon = categoryIcons[i] || Code2;
            return (
              <motion.article
                key={category.title}
                className="card skill-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
              >
                <div className="skill-card__head">
                  <span className="card__icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <h3>{category.title}</h3>
                </div>
                <hr className="divider" />
                <ul className="skill-tiles">
                  {category.skills.map((skill) => {
                    const SkillIcon = skillIcons[skill] || Code2;
                    return (
                      <li key={skill}>
                        <SkillIcon size={17} aria-hidden="true" />
                        <span>{skill}</span>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="coding-profile"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h3>Coding Profile</h3>
          <p className="coding-profile__sub">
            Platforms where I sharpen my problem-solving skills and contribute code.
          </p>
          <div className="profile-cards">
            {profiles.map((profile, i) => (
              <motion.a
                key={profile.name}
                className="card profile-card"
                href={profile.url}
                target="_blank"
                rel="noreferrer"
                aria-label={profile.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <span className="profile-card__top">
                  <span
                    className={`profile-card__icon profile-card__icon--${profile.tint}`}
                    aria-hidden="true"
                  >
                    {profile.name === 'GitHub' ? (
                      <GithubIcon size={28} />
                    ) : (
                      <img
                        src="/codolio-logo.png"
                        alt=""
                        width="56"
                        height="56"
                        loading="lazy"
                      />
                    )}
                  </span>
                  <ArrowUpRight size={20} className="profile-card__arrow" aria-hidden="true" />
                </span>
                <h4>{profile.name}</h4>
                <p className={`profile-card__handle profile-card__handle--${profile.tint}`}>
                  {profile.handle}
                </p>
                <p className="profile-card__desc">{profile.description}</p>
                <span className="profile-card__link">
                  <ExternalLink size={15} aria-hidden="true" /> View Profile
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
