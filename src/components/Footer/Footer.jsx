import { ArrowUp, Mail } from 'lucide-react';
import { navLinks, personal } from '../../data/portfolio.js';
import { GithubIcon, LinkedinIcon } from '../icons.jsx';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__row">
          <div className="footer__brand">
            <img src={personal.profilePhoto} alt="" width="40" height="40" />
            <div>
              <p className="footer__brand-name">{personal.name}</p>
              <p className="footer__brand-role">Aspiring AI/ML Engineer</p>
            </div>
          </div>
          <nav className="footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="footer__top" href="#home">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="footer__social-row" aria-label="Social and profile links">
          <a href={personal.github} target="_blank" rel="noreferrer" aria-label="Sayeed Anwar on GitHub">
            <GithubIcon size={20} />
          </a>
          <a href={personal.linkedin} target="_blank" rel="noreferrer" aria-label="Sayeed Anwar on LinkedIn">
            <LinkedinIcon size={20} />
          </a>
          <a href={personal.codolio} target="_blank" rel="noreferrer" aria-label="Sayeed Anwar on Codolio">
            <img className="footer__social-logo" src="/codolio-logo.png" alt="" width="22" height="22" />
          </a>
          <a href={`mailto:${personal.email}`} aria-label="Email Sayeed Anwar">
            <Mail size={20} />
          </a>
        </div>
        <div className="footer__copy-row">
          <p className="footer__copy">
            © {year} {personal.name}. All rights reserved.
          </p>
          <p className="footer__credit">Engineered with React, Vite &amp; CSS.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
