import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, AlertCircle, CheckCircle2, MessageSquare } from 'lucide-react';
import { contactCards, personal } from '../../data/portfolio.js';
import { GithubIcon, LinkedinIcon } from '../icons.jsx';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const cardIcons = [
  { icon: Mail, label: 'Email icon' },
  { icon: GithubIcon, label: 'GitHub icon' },
  { icon: LinkedinIcon, label: 'LinkedIn icon' },
];

function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const configured = Boolean(FORMSPREE_ENDPOINT);

  const setField = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) next.email = 'Please enter your email address.';
    else if (!EMAIL_RE.test(values.email.trim())) next.email = 'Please enter a valid email address.';
    if (!values.subject.trim()) next.subject = 'Please enter a subject.';
    if (!values.message.trim() || values.message.trim().length < 10) next.message = 'Please write a message (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!configured) return; // submission disabled until the endpoint is configured
    if (!validate()) return;

    setStatus('sending');
    setErrorMessage('');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Formspree returned ${res.status}`);
      setStatus('success');
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        'Something went wrong while sending your message. Please try again, or email me directly at anwarsayeed519@gmail.com.',
      );
    }
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <motion.div
          className="section-head section-head--center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="pill">
            <MessageSquare size={13} aria-hidden="true" />
            Let&apos;s Connect
          </span>
          <h2 className="section-title" id="contact-heading">
            Have a Project or <span className="grad">Opportunity?</span>
          </h2>
          <p className="section-subtitle">
            I&apos;m always open to discussing new software engineering roles, high-impact
            projects, and innovative ideas.
          </p>
        </motion.div>

        <div className="contact__cards">
          {contactCards.map((card, i) => {
            const Icon = cardIcons[i].icon;
            return (
              <motion.a
                key={card.label}
                className="card contact-card"
                href={card.href}
                {...(card.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                aria-label={`${card.label}: ${card.value}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
              >
                <span className="contact-card__icon" aria-hidden="true">
                  <Icon size={21} />
                </span>
                <h3>{card.label}</h3>
                <p className="contact-card__value">{card.value}</p>
                <span className="contact-card__action">{card.action}</span>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          className="contact-form-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <form className="card contact-form" onSubmit={handleSubmit} noValidate>
            <h3>Get in Touch</h3>
            <p>
              Feel free to email me, check out my code repositories, or connect with me on
              LinkedIn.
            </p>

            {!configured && (
              <p className="form-status form-status--info" role="note">
                <AlertCircle size={15} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                The contact form isn&apos;t configured yet — the Formspree endpoint
                (<code>VITE_FORMSPREE_ENDPOINT</code>) hasn&apos;t been set, so messages can&apos;t
                be sent from this form right now. You can still reach me directly by email.
              </p>
            )}

            {status === 'success' && (
              <p className="form-status form-status--success" role="status">
                <CheckCircle2 size={15} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                Thank you — your message has been sent. I&apos;ll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="form-status form-status--error" role="alert">
                {errorMessage}
              </p>
            )}

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name" name="name" type="text" autoComplete="name"
                  value={values.name} onChange={setField('name')}
                  aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                />
                {errors.name && <span className="form-error" id="contact-name-error">{errors.name}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email" name="email" type="email" autoComplete="email"
                  value={values.email} onChange={setField('email')}
                  aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@example.com"
                />
                {errors.email && <span className="form-error" id="contact-email-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject" name="subject" type="text" autoComplete="off"
                value={values.subject} onChange={setField('subject')}
                aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="What's this about?"
              />
              {errors.subject && <span className="form-error" id="contact-subject-error">{errors.subject}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message" name="message"
                value={values.message} onChange={setField('message')}
                aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Write your message…"
              />
              {errors.message && <span className="form-error" id="contact-message-error">{errors.message}</span>}
            </div>

            <button
              type="submit"
              className="btn btn--primary btn--submit"
              disabled={status === 'sending' || !configured}
            >
              {status === 'sending' ? (
                <>
                  <span className="spinner" aria-hidden="true" /> Sending…
                </>
              ) : (
                <>
                  <Send size={17} aria-hidden="true" /> Send Message
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
