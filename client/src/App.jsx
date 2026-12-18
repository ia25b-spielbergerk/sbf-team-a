import { useState } from 'react';
import Subjects from './pages/Subjects.jsx';
import Profile from './pages/Profile.jsx';

// Startseite mit einfacher Navigation zwischen den Seiten.
export default function App() {
  const [page, setPage] = useState('subjects');

  return (
    <main className="container">
      <header>
        <h1>Study Buddy Finder</h1>
        <p className="muted">Team: [Teamname eintragen]</p>
        <nav>
          <button onClick={() => setPage('subjects')}>Fächer</button>{' '}
          <button onClick={() => setPage('profile')}>Profil anlegen</button>
        </nav>
      </header>

      {page === 'subjects' && <Subjects />}
      {page === 'profile' && <Profile />}
    </main>
  );
}
