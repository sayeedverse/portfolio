import { motion } from 'framer-motion';
import { CheckCircle2, GraduationCap, Sparkles } from 'lucide-react';
import { personal } from '../../data/portfolio.js';

// Bio is two short paragraphs, from the exact text in portfolio.js.
const bioParagraphs = personal.about.split('\n\n').map((p) => p.trim()).filter(Boolean);

const educationFacts = [
  'B.Tech in Computer Science and Engineering (AI & ML)',
  'Currently in 2nd Year',
  'Interests: Artificial Intelligence, Machine Learning, Computer Vision',
];

function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <motion.div
          className="section-head section-head--center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="pill">
            <Sparkles size={13} aria-hidden="true" />
            About
          </span>
          <h2 className="section-title" id="about-heading">
            About <span className="grad">Me</span>
          </h2>
        </motion.div>

        <div className="about__grid">
          <motion.figure
            className="about__photo"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <img
              src={personal.profilePhoto}
              alt="Sayeed Anwar — professional portrait"
              width="720"
              height="720"
            />
          </motion.figure>

          <div className="about__right">
            <motion.article
              className="card about-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="about-card__body">
                <h3>
                  Hi, I&apos;m <span className="about-card__name grad">Sayeed Anwar</span>
                </h3>
                {bioParagraphs.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
            </motion.article>

            <motion.article
              className="card about-card about-edu"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              <span className="card__icon" aria-hidden="true">
                <GraduationCap size={21} />
              </span>
              <p className="card__eyebrow">Academic Background</p>
              <h3>{personal.education.institution}</h3>
              <p>
                {personal.education.degree}. I&apos;m building a strong foundation in computer
                science and AI &amp; ML, learning by building practical projects.
              </p>
              <ul className="check-list">
                {educationFacts.map((fact) => (
                  <li key={fact}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
              <hr className="divider" />
              <p className="about-edu__foot">B.Tech · Computer Science &amp; Engineering (AI &amp; ML)</p>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
