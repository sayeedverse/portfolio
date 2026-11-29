import { motion } from 'framer-motion';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { project } from '../../data/portfolio.js';
import { GithubIcon } from '../icons.jsx';

function Projects() {
  return (
    <section className="section section--alt" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <motion.div
          className="section-head section-head--split"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-head__main">
            <span className="pill">
              <FolderGit2 size={13} aria-hidden="true" />
              Work
            </span>
            <h2 className="section-title" id="projects-heading">
              Featured <span className="grad">Projects</span>
            </h2>
            <p className="section-subtitle">
              A selection of projects reflecting my interest in intelligent systems and practical
              problem-solving.
            </p>
          </div>
        </motion.div>

        <motion.article
          className="card project-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <div className="project-card__visual">
            <img
              className="project-card__image"
              src="/verisight-dashboard.png"
              alt="VeriSight AI — AI content verification dashboard illustration"
              width="1200"
              height="675"
              loading="lazy"
            />
          </div>
          <div className="project-card__body">
            <h3>{project.name}</h3>
            <p className="project-card__subtitle">{project.subtitle}</p>
            <p className="project-card__desc">{project.description}</p>
            <ul className="project-card__stack" aria-label="Technologies used in VeriSight AI">
              {project.techStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <hr className="divider project-card__divider" />
            <a
              className="project-card__link"
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon size={18} />
              View on GitHub
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export default Projects;
