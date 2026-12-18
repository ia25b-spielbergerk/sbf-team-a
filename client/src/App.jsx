import { useState } from 'react';
import LernsessionErstellen from './pages/LernsessionErstellen.jsx';
import Lernsessions from './pages/Lernsessions.jsx'; // NEU: Story #02
import LernsessionDetail from './pages/LernsessionDetail.jsx'; // NEU: Platzhalter

// NEU: einfache Navigation ohne zusätzliche Library (siehe AGENTS.md).
// "seite" merkt sich, welche Seite gerade angezeigt wird.
export default function App() {
    const [seite, setSeite] = useState('erstellen');
    const [ausgewaehlteId, setAusgewaehlteId] = useState(null); // für die Detailansicht

    // Klick auf eine Session in der Liste: Detailansicht öffnen
    function detailOeffnen(id) {
        setAusgewaehlteId(id);
        setSeite('detail');
    }

    return (
        <main id="app">
            <h1>Study Buddy Finder</h1>

            <nav className="navigation">
                <button
                    className={seite === 'erstellen' ? 'aktiv' : ''}
                    onClick={() => setSeite('erstellen')}
                >
                    Lernsession erstellen
                </button>
                <button
                    className={seite === 'anzeigen' || seite === 'detail' ? 'aktiv' : ''}
                    onClick={() => setSeite('anzeigen')}
                >
                    Lernsessions anschauen
                </button>
            </nav>

            {seite === 'erstellen' && <LernsessionErstellen />}
            {seite === 'anzeigen' && <Lernsessions onAuswaehlen={detailOeffnen} />}
            {seite === 'detail' && (
                <LernsessionDetail id={ausgewaehlteId} onZurueck={() => setSeite('anzeigen')} />
            )}
        </main>
    );
}
