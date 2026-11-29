import { motion } from 'framer-motion';
import { CheckCircle2, Milestone } from 'lucide-react';
import { personal } from '../../data/portfolio.js';

const learningFocus = [
  'Studying B.Tech in Computer Science and Engineering (AI & ML)',
  'Strengthening programming fundamentals and core concepts',
  'Learning by building practical projects in AI, ML, and Computer Vision',
];

function ExperienceEducation() {
  return (
    <section className="section section--alt" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <motion.div
          className="section-head section-head--center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="pill">
            <Milestone size={13} aria-hidden="true" />
            Career Milestones
          </span>
          <h2 className="section-title" id="experience-heading">
            Experience &amp; <span className="grad">Education</span>
          </h2>
          <p className="section-subtitle">
            My academic journey in computer science, artificial intelligence, and continuous
            learning.
          </p>
        </motion.div>

        <motion.article
          className="card exp-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="exp-card__head">
            <div>
              <h3>{personal.education.degree}</h3>
              <p className="exp-card__org">{personal.education.institution}</p>
            </div>
            <div className="exp-card__side">
              <span className="exp-card__pill">{personal.education.session}</span>
            </div>
          </div>
          <hr className="divider" />
          <p>
            B.Tech CSE (AI &amp; ML) student at Galgotias University — building strong
            foundations in AI, ML, and Computer Vision, learning by building projects.
          </p>
          <ul className="check-list">
            {learningFocus.map((item) => (
              <li key={item}>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  );
}

export default ExperienceEducation;
