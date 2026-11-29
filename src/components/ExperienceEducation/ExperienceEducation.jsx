import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, Milestone } from 'lucide-react';
import { personal } from '../../data/portfolio.js';

const learningFocus = [
  'Strengthening programming fundamentals and Data Structures & Algorithms',
  'Learning by building practical projects',
  'Exploring Artificial Intelligence, Machine Learning, and Computer Vision',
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
            My Journey
          </span>
          <h2 className="section-title" id="experience-heading">
            Experience and <span className="grad">Education</span>
          </h2>
          <p className="section-subtitle">
            My journey so far — studying engineering and learning by building.
          </p>
        </motion.div>

        <div className="exp-timeline">
          <span className="exp-timeline__node" aria-hidden="true">
            <GraduationCap size={13} />
          </span>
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
                <span className="exp-card__meta">B.Tech · 2nd Year</span>
              </div>
            </div>
            <hr className="divider" />
            <p>
              Currently pursuing B.Tech CSE (AI &amp; ML), focused on programming
              fundamentals, Data Structures &amp; Algorithms, and AI &amp; ML.
            </p>
            <ul className="check-list">
              {learningFocus.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="exp-card__note">
              <strong>Professional experience:</strong> not yet — I&apos;m currently focused on
              my degree and on building practical projects. I&apos;m open to internships,
              learning opportunities, and collaborations as they come.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export default ExperienceEducation;
