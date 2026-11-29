import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, personal } from '../../data/portfolio.js';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    // Active section: probe the content actually visible just below the fixed
    // navbar, so the highlighted link always matches the section on screen.
    // (The old logic only checked section tops — "last section whose top is
    // above 120px" — and never verified that section was still visible, so a
    // later section whose top had already crossed the line could win while
    // the Experience card was still on screen.)
    const PROBE_Y = 88; // viewport y just below the 72px fixed navbar
    const updateActive = () => {
      setScrolled(window.scrollY > 12);
      // Bottom of the page: Contact is the last section, keep it active.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        setActive('contact');
        return;
      }
      const hit = document.elementFromPoint(window.innerWidth / 2, PROBE_Y);
      const section = hit?.closest('section[id]');
      if (section && navLinks.some((link) => link.id === section.id)) {
        setActive(section.id);
        return;
      }
      // Fallback (probe hit no section, e.g. over the footer): last section
      // whose top has passed the probe line.
      let current = 'home';
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= PROBE_Y) current = link.id;
      }
      setActive(current);
    };
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <nav className="navbar__inner" aria-label="Main navigation">
        <a className="navbar__brand" href="#home" onClick={() => setOpen(false)}>
          <img
            className="navbar__avatar"
            src={personal.profilePhoto}
            alt=""
            width="36"
            height="36"
          />
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">{personal.name}</span>
            <span className="navbar__brand-role">Aspiring AI/ML Engineer</span>
          </span>
        </a>

        <div className="navbar__right">
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={active === link.id ? 'is-active' : ''} aria-current={active === link.id ? 'true' : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="navbar__hire" href="#contact" onClick={() => setOpen(false)}>
            <span className="navbar__hire-dot" aria-hidden="true" />
            Available for Hire
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="navbar__mobile" id="mobile-menu">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={active === link.id ? 'is-active' : ''}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export default Navbar;
