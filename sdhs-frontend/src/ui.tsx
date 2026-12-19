import { useEffect, useRef, useState, type ReactNode } from 'react';

import type { PublicPhoto } from './api';
import { LOGIN_URL, REGISTER_URL, contact, nav } from './content';
import { icons } from './icons';
import { Link, usePath } from './router';

/** Fades its children in once when scrolled into view (static for reduced-motion users, via CSS). */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setSeen(true);
    const io = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal${seen ? ' in' : ''} ${className}`}>{children}</div>;
}

export function Head({ label, title, action }: { label: string; title: string; action?: ReactNode }) {
  return (
    <div className="head">
      <div><p className="eyebrow">{label}</p><h2>{title}</h2></div>
      {action}
    </div>
  );
}

export function PageHeader({ label, title, text }: { label: string; title: string; text?: string }) {
  return (
    <section className="page-header">
      <div className="wrap">
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePath();
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="header">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap header-row">
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <Link className="brand" to="/" aria-label="Sri Datta Humane Services, home">
          <img src="/logo.png" alt="" width="68" height="68" />
        </Link>
        <nav id="site-nav" aria-label="Main" className={`nav${open ? ' open' : ''}`}>
          <div className="nav-l">
            {nav.map((item) => <Link key={item.to} to={item.to} aria-current={path === item.to ? 'page' : undefined}>{item.label}</Link>)}
          </div>
          <div className="nav-r">
            <div className="reach">
              <a className="hc" href={`tel:${contact.phones[0].replace(/\s/g, '')}`}>{icons.phone}<span>{contact.phones[0]}</span></a>
              <a className="hc" href={`mailto:${contact.emails[0]}`}>{icons.mail}<span>{contact.emails[0]}</span></a>
            </div>
            <a className="seg seg-login" href={LOGIN_URL}>{icons.user}Login</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

export function CtaBand() {
  return (
    <section className="band">
      <div className="wrap band-row">
        <div><h2>Ready to serve?</h2><p>Create an account and the SDHS office team will take it from there.</p></div>
        <div className="actions">
          <a className="btn btn-gold btn-lg" href={REGISTER_URL}>Join Us</a>
          <a className="btn btn-outline-light btn-lg" href={LOGIN_URL}>Login</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const tel = (t: string) => `tel:${t.replace(/[^\d+]/g, '')}`;
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="f-about">
          <Link className="f-brand" to="/" aria-label="Sri Datta Humane Services, home">
            <img src="/logo.png" alt="" width="72" height="72" />
            <span>Sri Datta Humane Services</span>
          </Link>
          <p className="f-motto">Service is our Religion</p>
          <p className="f-addr"><span aria-hidden="true">{icons.pin}</span>{contact.address}</p>
        </div>
        <nav aria-label="Footer"><h4>Explore</h4>{nav.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}</nav>
        <div>
          <h4>Volunteers</h4>
          <a href={REGISTER_URL}>Join Us</a>
          <a href={LOGIN_URL}>Login</a>
          <a href={contact.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </div>
        <div>
          <h4>Contact</h4>
          {contact.phones.map((t) => <a key={t} className="f-line" href={tel(t)}><span aria-hidden="true">{icons.phone}</span>{t}</a>)}
          {contact.emails.map((m) => <a key={m} className="f-line" href={`mailto:${m}`}><span aria-hidden="true">{icons.mail}</span>{m}</a>)}
        </div>
      </div>
      <div className="wrap copy">
        <span>© Copyright <strong>Sri Datta Humane Services</strong>. All Rights Reserved.</span>
        <span className="legal-links"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Use</Link></span>
        <span className="pillars-s">Discipline · Dedication · Devotion · Discretion</span>
      </div>
    </footer>
  );
}

/** Full-screen photo viewer: Esc closes, arrow keys and buttons move between photos. */
export function Lightbox({ photos, index, onChange }: { photos: PublicPhoto[]; index: number | null; onChange: (i: number | null) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null && photos[index] !== undefined;
  useEffect(() => {
    if (!open) return;
    const at = index as number;
    const step = (d: number) => onChange((at + d + photos.length) % photos.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null);
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, index, photos.length, onChange]);
  if (!open) return null;
  const at = index as number;
  const p = photos[at];
  const step = (d: number) => onChange((at + d + photos.length) % photos.length);
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={p.alt ?? p.title} onClick={() => onChange(null)}>
      <button ref={closeRef} className="lb-close" onClick={() => onChange(null)}>Close</button>
      {photos.length > 1 && <button className="lb-nav prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>}
      <img src={p.url} alt={p.alt ?? p.title} onClick={(e) => e.stopPropagation()} />
      <p>{p.title} · {at + 1} / {photos.length}</p>
      {photos.length > 1 && <button className="lb-nav next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>}
    </div>
  );
}
