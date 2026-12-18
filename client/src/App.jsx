import { useState } from 'react';
import LernsessionErstellen from './pages/LernsessionErstellen.jsx';
import Lernsessions from './pages/Lernsessions.jsx'; // NEU: Story #02

// NEU: einfache Navigation ohne zusätzliche Library (siehe AGENTS.md).
// "seite" merkt sich, welche Seite gerade angezeigt wird.
export default function App() {
    const [seite, setSeite] = useState('erstellen');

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
                    className={seite === 'anzeigen' ? 'aktiv' : ''}
                    onClick={() => setSeite('anzeigen')}
                >
                    Lernsessions anschauen
                </button>
            </nav>

            {seite === 'erstellen' && <LernsessionErstellen />}
            {seite === 'anzeigen' && <Lernsessions />}
        </main>
    );
}
