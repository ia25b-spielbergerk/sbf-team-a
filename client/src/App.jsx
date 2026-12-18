import { useEffect, useState } from 'react';
import { Link } from './navigation.jsx';
import LernsessionErstellen from './pages/LernsessionErstellen.jsx';
import Lernsessions from './pages/Lernsessions.jsx'; // NEU: Story #02
import LernsessionDetail from './pages/LernsessionDetail.jsx'; // NEU: Platzhalter

// NEU: Welche Seite angezeigt wird, hängt von der Adresse (URL) ab:
//   /                  → Lernsession erstellen
//   /lernsessions      → Liste aller Lernsessions
//   /lernsessions/2    → Detailansicht der Lernsession mit id 2
function seiteFuer(pfad) {
    if (pfad === '/') return <LernsessionErstellen />;
    if (pfad === '/lernsessions') return <Lernsessions />;

    // Zahl am Ende der Adresse herauslesen, z. B. "2" aus /lernsessions/2
    const detail = pfad.match(/^\/lernsessions\/(\d+)$/);
    if (detail) return <LernsessionDetail id={Number(detail[1])} />;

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
            </nav>

            {seiteFuer(pfad)}
        </main>
    );
}
