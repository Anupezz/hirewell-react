import { findFreelancer } from '../data.js';

export default function Bookings({ bookings, onEdit, onStatus, onDelete }) {
  const sorted = [...bookings].sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <h2 style={{ marginBottom: 20 }}>My bookings</h2>
      {sorted.length === 0 && <div className="empty">You have no bookings yet. <a href="#/catalog">Find a freelancer</a> and book your first session.</div>}
      {sorted.map(b => {
        const f = findFreelancer(b.freelancerId);
        const date = new Date(b.date + 'T00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
        return (
          <div className="row" key={b.id}>
            <div>
              <strong>{f.name}</strong> <span className={`status s-${b.status}`}>{b.status}</span>
              <div className="meta">{date} · {b.hours} hr · ${b.hours * f.rate} total</div>
              {b.note && <div className="meta">“{b.note}”</div>}
            </div>
            <div className="actions">
              <button className="btn ghost sm" onClick={() => onEdit(b)}>Edit</button>
              {b.status === 'pending' && <button className="btn ghost sm" onClick={() => onStatus(b.id, 'confirmed')}>Mark confirmed</button>}
              {b.status === 'confirmed' && <button className="btn ghost sm" onClick={() => onStatus(b.id, 'completed')}>Mark completed</button>}
              <button className="btn danger sm" onClick={() => onDelete(b.id)}>Cancel booking</button>
            </div>
          </div>
        );
      })}
    </>
  );
}
