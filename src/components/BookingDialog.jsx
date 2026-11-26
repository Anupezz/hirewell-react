import { useEffect, useRef, useState } from 'react';
import { findFreelancer } from '../data.js';

export default function BookingDialog({ draft, onSave, onClose }) {
  const ref = useRef();
  const f = findFreelancer(draft.freelancerId);
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(draft.date || '');
  const [hours, setHours] = useState(draft.hours || 2);
  const [note, setNote] = useState(draft.note || '');
  const [error, setError] = useState('');

  useEffect(() => { ref.current.showModal(); }, []);

  const submit = e => {
    e.preventDefault();
    if (!date || date < today) return setError('Pick a date today or later.');
    onSave({ ...draft, date, hours: +hours, note: note.trim() });
  };

  return (
    <dialog ref={ref} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <h2>{draft.id ? 'Edit booking' : `Book ${f.name}`}</h2>
        <p className="meta">{f.role} · ${f.rate}/hr</p>
        <div className="field"><label htmlFor="d">Date</label><input id="d" type="date" min={today} value={date} onChange={e => setDate(e.target.value)} /></div>
        <div className="field"><label htmlFor="h">Hours</label>
          <select id="h" value={hours} onChange={e => setHours(e.target.value)}>{[1, 2, 3, 4, 6, 8].map(h => <option key={h}>{h}</option>)}</select></div>
        <div className="field"><label htmlFor="nt">What do you need? (optional)</label><textarea id="nt" rows="3" maxLength="200" value={note} onChange={e => setNote(e.target.value)} /></div>
        <div className="err" role="alert">{error}</div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button type="button" className="btn ghost" onClick={() => ref.current.close()}>Close</button>
          <button className="btn">{draft.id ? 'Save changes' : 'Confirm booking'}</button>
        </div>
      </form>
    </dialog>
  );
}
