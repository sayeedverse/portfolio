import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Clock } from 'lucide-react';
import { personal } from '../../data/portfolio.js';
import { GithubIcon, LinkedinIcon } from '../icons.jsx';

// Deterministic neural-network node layout spread across the full hero
// background (pure SVG, subtle background layer only — no label, no band).
const NODES = [
  { x: 70, y: 60, r: 6 }, { x: 230, y: 42, r: 4 }, { x: 390, y: 72, r: 7 },
  { x: 560, y: 38, r: 4 }, { x: 720, y: 66, r: 6 }, { x: 890, y: 42, r: 4 },
  { x: 1050, y: 72, r: 7 }, { x: 1140, y: 50, r: 4 },
  { x: 150, y: 190, r: 5 }, { x: 330, y: 150, r: 7, hot: true }, { x: 510, y: 196, r: 5 },
  { x: 690, y: 158, r: 7 }, { x: 870, y: 196, r: 5 }, { x: 1050, y: 162, r: 6 },
  { x: 110, y: 330, r: 5 }, { x: 310, y: 300, r: 4 }, { x: 520, y: 344, r: 5 },
  { x: 730, y: 306, r: 4 }, { x: 950, y: 344, r: 6 }, { x: 1130, y: 318, r: 5 },
  { x: 210, y: 470, r: 4 }, { x: 430, y: 492, r: 5 }, { x: 650, y: 462, r: 4 },
  { x: 870, y: 490, r: 5 }, { x: 1070, y: 468, r: 4 },
];
const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
  [0, 8], [1, 9], [2, 9], [3, 11], [4, 11], [5, 12], [6, 13], [7, 13],
  [8, 9], [9, 10], [10, 11], [11, 12], [12, 13],
  [8, 14], [9, 15], [10, 16], [11, 17], [12, 18], [13, 19],
  [14, 15], [15, 16], [16, 17], [17, 18], [18, 19],
  [14, 20], [15, 21], [16, 22], [17, 23], [18, 24],
  [20, 21], [21, 22], [22, 23], [23, 24],
];

function NeuralBackground() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-visual__glow" />
      <motion.svg
        className="hero-visual__svg"
        viewBox="0 0 1200 560"
        preserveAspectRatio="xMidYMid slice"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        {EDGES.map(([a, b], i) => (
          <line
            key={i}
            className="hero-visual__edge"
            x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y}
          />
        ))}
        {NODES.map((n, i) => (
          <circle
            key={i}
            className={`hero-visual__node${n.hot ? ' hero-visual__node--hot' : ''} hero-visual__pulse`}
            style={{ animationDelay: `${(i % 5) * 0.4}s` }}
            cx={n.x} cy={n.y} r={n.r}
          />
        ))}
      </motion.svg>
    </div>
  );
}

function Hero() {
  const [resumeSoon, setResumeSoon] = useState(false);

  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <NeuralBackground />
      <div className="container">
        <motion.div
          className="hero__inner"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <h1 id="hero-heading">
            <span className="hero__name-line">Sayeed</span>
            <span className="hero__name-line grad">Anwar</span>
          </h1>
          <p className="hero__title">
            AI &amp; ML Student | Aspiring AI/ML Engineer
          </p>
          <p className="hero__intro">{personal.intro}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              Explore Projects <ArrowRight size={17} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="btn btn--ghost btn--soon"
              aria-live="polite"
              onClick={() => setResumeSoon(true)}
            >
              <Download size={17} aria-hidden="true" />
              {resumeSoon ? 'Resume — Coming Soon' : 'Download Resume'}
            </button>
            <a className="btn btn--ghost" href="#contact">
              <Mail size={17} aria-hidden="true" /> Get In Touch
            </a>
          </div>

          {resumeSoon && (
            <p className="hero__note" role="status">
              <Clock size={15} aria-hidden="true" />
              Resume coming soon — the PDF will be added here once it&apos;s ready.
            </p>
          )}

          <div className="hero__social">
            <a href={personal.github} target="_blank" rel="noreferrer" aria-label="Sayeed Anwar on GitHub">
              <GithubIcon size={19} />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="Sayeed Anwar on LinkedIn">
              <LinkedinIcon size={19} />
            </a>
            <a href={`mailto:${personal.email}`} aria-label="Email Sayeed Anwar">
              <Mail size={19} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
