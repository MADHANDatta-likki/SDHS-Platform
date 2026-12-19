import { REGISTER_URL, contact } from '../content';
import { icons } from '../icons';
import { PageHeader } from '../ui';

export default function Contact() {
  return (
    <>
      <PageHeader label="Contact" title="Get in touch" text="Write, call or visit the SDHS office." />
      <section className="section">
        <div className="wrap grid grid-3 contact">
          <div><div className="icon">{icons.pin}</div><h3>Visit</h3><p>{contact.address}</p></div>
          <div><div className="icon">{icons.mail}</div><h3>Email</h3>{contact.emails.map((m) => <p key={m}><a href={`mailto:${m}`}>{m}</a></p>)}</div>
          <div><div className="icon">{icons.phone}</div><h3>Call</h3>{contact.phones.map((t) => <p key={t}><a href={`tel:${t.replace(/[^+\d]/g, '')}`}>{t}</a></p>)}</div>
        </div>
        <p className="center cta"><a className="btn btn-primary btn-lg" href={REGISTER_URL}>Want to join us?</a></p>
      </section>
    </>
  );
}
