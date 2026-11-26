import { useState, useCallback, useRef } from 'react';
import { useLocalStorage, useHash } from './hooks.js';
import Auth from './components/Auth.jsx';
import Catalog from './components/Catalog.jsx';
import Bookings from './components/Bookings.jsx';
import BookingDialog from './components/BookingDialog.jsx';

export default function App() {
  const [users, setUsers] = useLocalStorage('hw_users', {});
  const [session, setSession] = useLocalStorage('hw_session', null);
  const [bookings, setBookings] = useLocalStorage('hw_bookings', []);
  const [page, go] = useHash();
  const [dialog, setDialog] = useState(null); // booking draft or null
  const [toast, setToast] = useState('');
  const timer = useRef();

  const notify = useCallback(msg => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  const user = session && users[session] ? { email: session, ...users[session] } : null;
  const mine = bookings.filter(b => b.owner === session);

  // Protected routes
  let view = page;
  if (!user && view !== 'signup') view = 'login';
  if (user && (view === 'login' || view === 'signup')) view = 'catalog';

  // CRUD
  const saveBooking = data => {
    if (data.id) { setBookings(bs => bs.map(b => (b.id === data.id ? { ...b, ...data } : b))); notify('Changes saved'); }
    else { setBookings(bs => [...bs, { ...data, id: crypto.randomUUID(), owner: session, status: 'pending' }]); notify('Booking created'); }
    setDialog(null);
  };
  const setStatus = (id, status) => { setBookings(bs => bs.map(b => (b.id === id ? { ...b, status } : b))); notify('Booking ' + status); };
  const removeBooking = id => {
    if (confirm('Cancel this booking? This cannot be undone.')) { setBookings(bs => bs.filter(b => b.id !== id)); notify('Booking cancelled'); }
  };
  const logout = () => { setSession(null); go('login'); };

  return (
    <>
      <header><div className="wrap">
        <div className="logo">Hirewell</div>
        {user && <nav aria-label="Main">
          <a href="#/catalog" aria-current={view === 'catalog' ? 'page' : undefined}>Find talent</a>
          <a href="#/bookings" aria-current={view === 'bookings' ? 'page' : undefined}>My bookings ({mine.length})</a>
        </nav>}
        {user && <div><span className="meta">{user.name}</span> <button className="btn ghost sm" onClick={logout}>Log out</button></div>}
      </div></header>

      <main className="wrap">
        {(view === 'login' || view === 'signup') && (
          <Auth mode={view} users={users} setUsers={setUsers}
            onAuth={email => { setSession(email); notify('Welcome to Hirewell'); go('catalog'); }} />
        )}
        {view === 'catalog' && user && <Catalog onBook={freelancerId => setDialog({ freelancerId })} />}
        {view === 'bookings' && user && (
          <Bookings bookings={mine} onEdit={setDialog} onStatus={setStatus} onDelete={removeBooking} />
        )}
      </main>

      {dialog && <BookingDialog draft={dialog} onSave={saveBooking} onClose={() => setDialog(null)} />}
      <div className={'toast' + (toast ? ' show' : '')} role="status">{toast}</div>
    </>
  );
}
