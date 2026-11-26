import { useState, useMemo } from 'react';
import { FREELANCERS } from '../data.js';

const cats = ['All', ...new Set(FREELANCERS.map(f => f.cat))];
const initials = n => n.split(' ').map(w => w[0]).join('').slice(0, 2);

export default function Catalog({ onBook }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [max, setMax] = useState(100);
  const [sort, setSort] = useState('rating');

  const list = useMemo(() => {
    const term = q.toLowerCase();
    return FREELANCERS
      .filter(f => (cat === 'All' || f.cat === cat) && f.rate <= max &&
        `${f.name} ${f.role} ${f.skills.join(' ')}`.toLowerCase().includes(term))
      .sort((a, b) => sort === 'low' ? a.rate - b.rate : sort === 'high' ? b.rate - a.rate : b.rating - a.rating);
  }, [q, cat, max, sort]);

  return (
    <>
      <section className="hero">
        <h1>Book skilled freelancers by the hour</h1>
        <p>Search {FREELANCERS.length} vetted freelancers, compare rates, and book a session in under a minute.</p>
      </section>
      <div className="filters">
        <input type="search" placeholder="Search name, role or skill" aria-label="Search" value={q} onChange={e => setQ(e.target.value)} />
        <select aria-label="Category" value={cat} onChange={e => setCat(e.target.value)}>{cats.map(c => <option key={c}>{c}</option>)}</select>
        <select aria-label="Maximum rate" value={max} onChange={e => setMax(+e.target.value)}>
          {[100, 60, 50, 40].map(v => <option key={v} value={v}>{v === 100 ? 'Any rate' : `Up to $${v}/hr`}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="rating">Top rated</option><option value="low">Lowest rate</option><option value="high">Highest rate</option>
        </select>
      </div>
      <div className="grid">
        {list.length === 0 && <div className="empty" style={{ gridColumn: '1/-1' }}>No freelancers match. Try a different keyword or raise the maximum rate.</div>}
        {list.map(f => (
          <article className="card" key={f.id}>
            <div className="top"><div className="avatar" aria-hidden="true">{initials(f.name)}</div>
              <div><h3>{f.name}</h3><div className="meta">{f.role}</div></div></div>
            <div className="tags">{f.skills.map(s => <span key={s}>{s}</span>)}</div>
            <div className="foot"><div><span className="rate">${f.rate}</span><span className="meta">/hr · ★ {f.rating}</span></div>
              <button className="btn sm" onClick={() => onBook(f.id)}>Book</button></div>
          </article>
        ))}
      </div>
    </>
  );
}
