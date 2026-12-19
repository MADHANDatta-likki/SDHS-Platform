import type { PublicEvent } from '../api';
import { LOGIN_URL, REGISTER_URL } from '../content';
import { icons } from '../icons';
import { PageHeader } from '../ui';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const parts = (iso: string) => ({ day: Number(iso.slice(8, 10)), month: MONTHS[Number(iso.slice(5, 7)) - 1] ?? '' });
const range = (e: PublicEvent) => {
  const f = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  return e.endDate !== e.startDate ? `${f(e.startDate)} – ${f(e.endDate)}` : f(e.startDate);
};

export function EventRow({ event: e }: { event: PublicEvent }) {
  const d = parts(e.startDate);
  return (
    <li>
      <div className="date" aria-hidden="true"><b>{d.day}</b><span>{d.month}</span></div>
      <div className="event-main">
        <h3>{e.title}</h3>
        {e.city && <small>{icons.pin} {e.city}</small>}
        {e.description && <p>{e.description}</p>}
      </div>
      {e.imageUrl && <img src={e.imageUrl} alt="" loading="lazy" />}
      <a className="btn btn-quiet" href={REGISTER_URL}>Volunteer</a>
    </li>
  );
}

export default function Events({ events }: { events: PublicEvent[] | null }) {
  const [first, ...rest] = events ?? [];
  return (
    <>
      <PageHeader label="Join a program" title="Upcoming events" text="Public SDHS programs that are open for volunteers." />
      <section className="section">
        <div className="wrap narrow-lg">
          {events === null && <p className="muted" role="status">Loading events…</p>}
          {events?.length === 0 && (
            <div className="empty"><p>No public events are open right now.</p><a className="link" href={LOGIN_URL}>Volunteers can see every program after logging in</a></div>
          )}
          {first && (
            <article className="feature">
              {first.imageUrl && <img src={first.imageUrl} alt="" />}
              <div>
                <p className="eyebrow">Next up</p>
                <h2>{first.title}</h2>
                <p className="when">{range(first)}{first.city && ` · ${first.city}`}</p>
                {first.description && <p className="muted">{first.description}</p>}
                <a className="btn btn-primary btn-lg" href={REGISTER_URL}>Volunteer for this</a>
              </div>
            </article>
          )}
          {rest.length > 0 && <ul className="events">{rest.map((e) => <EventRow key={e.id} event={e} />)}</ul>}
        </div>
      </section>
    </>
  );
}
