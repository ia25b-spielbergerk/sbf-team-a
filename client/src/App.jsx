import { useEffect, useState } from 'react';
import { Link } from './navigation.jsx';
import { seiteErkennen } from './seiten.js';
import LernsessionErstellen from './pages/LernsessionErstellen.jsx';
import Lernsessions from './pages/Lernsessions.jsx'; // NEU: Story #02
import LernsessionDetail from './pages/LernsessionDetail.jsx'; // NEU: Platzhalter
import Profile from './pages/Profile.jsx'; // NEU: Story #01

// NEU: Welche Seite angezeigt wird, hängt von der Adresse (URL) ab.
// Welche Adresse zu welcher Seite gehört, steht in seiten.js.
function seiteFuer(pfad) {
    const { seite, id } = seiteErkennen(pfad);
    if (seite === 'erstellen') return <LernsessionErstellen />;
    if (seite === 'liste') return <Lernsessions />;
    if (seite === 'detail') return <LernsessionDetail id={id} />;
    if (seite === 'profil') return <Profile />;
    return <p className="error">Diese Seite gibt es nicht.</p>;
}

export default function App() {
    const [pfad, setPfad] = useState(window.location.pathname);

    // Auf Adress-Wechsel hören (Links in der App und Zurück-Button des Browsers)
    useEffect(() => {
        function aktualisieren() {
            setPfad(window.location.pathname);
        }
        window.addEventListener('popstate', aktualisieren);
        return () => window.removeEventListener('popstate', aktualisieren);
    }, []);

    return (
        <main id="app">
            <h1>Study Buddy Finder</h1>

            <nav className="navigation">
                <Link zu="/" className={pfad === '/' ? 'aktiv' : ''}>
                    Lernsession erstellen
                </Link>
                <Link zu="/lernsessions" className={pfad.startsWith('/lernsessions') ? 'aktiv' : ''}>
                    Lernsessions anschauen
                </Link>
                <Link zu="/profil" className={pfad === '/profil' ? 'aktiv' : ''}>
                    Profil anlegen
                </Link>
            </nav>

            {seiteFuer(pfad)}
        </main>
    );
}
