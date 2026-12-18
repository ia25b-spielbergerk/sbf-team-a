import { useEffect, useState } from 'react';
import SessionListe from './pages/SessionListe.jsx'; // NEU: Story #02

// NEU: leeres Formular für Lernsessions (Story DD)
const leeresFormular = { titel: '', fach: '', datum: '', uhrzeit: '', ort: '' };

export default function App() {
    const [formular, setFormular] = useState(leeresFormular);
    const [fehler, setFehler] = useState('');
    const [bestaetigung, setBestaetigung] = useState('');
    const [sessions, setSessions] = useState([]); // NEU: Story #02
    const [ladeFehler, setLadeFehler] = useState('');

    // NEU: alle Lernsessions vom Server holen (Story #02)
    async function sessionsLaden() {
        const res = await fetch('/api/sessions');
        if (!res.ok) {
            setLadeFehler('Die Lernsessions konnten nicht geladen werden.');
            return;
        }
        setLadeFehler('');
        setSessions(await res.json());
    }

    // Beim ersten Anzeigen der Seite einmal laden
    useEffect(() => {
        sessionsLaden();
    }, []);

    function aendern(event) {
        setFormular({ ...formular, [event.target.name]: event.target.value });
    }

    async function sessionErstellen(event) {
        event.preventDefault();
        setFehler('');
        setBestaetigung('');

        const res = await fetch('/api/sessions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formular),
        });
        const daten = await res.json();

        if (!res.ok) {
            setFehler(daten.error);
            return;
        }

        setBestaetigung(`Lernsession «${daten.titel}» wurde erstellt.`);
        setFormular(leeresFormular);
        sessionsLaden(); // NEU: neue Session erscheint sofort in der Liste
    }

    return (
        <main id="app">
            <h1>Study Buddy Finder</h1>

            <section id="lernsession-erstellen">
                <h2>Neue Lernsession erstellen</h2>

                <form className="lernsession-formular" onSubmit={sessionErstellen}>
                    <label>
                        Titel{' '}
                        <input name="titel" value={formular.titel} onChange={aendern} maxLength={100} required />
                    </label>

                    <label>
                        Fach{' '}
                        <input name="fach" value={formular.fach} onChange={aendern} required />
                    </label>

                    <label>
                        Datum{' '}
                        <input type="date" name="datum" value={formular.datum} onChange={aendern} required />
                    </label>

                    <label>
                        Uhrzeit{' '}
                        <input type="time" name="uhrzeit" value={formular.uhrzeit} onChange={aendern} required />
                    </label>

                    <label>
                        Ort / Link{' '}
                        <input
                            name="ort"
                            value={formular.ort}
                            onChange={aendern}
                            placeholder="z. B. Bibliothek oder Teams-Link"
                            required
                        />
                    </label>

                    <button type="submit">Session erstellen</button>
                </form>

                {fehler && <p className="error">{fehler}</p>}
                {bestaetigung && <p className="bestaetigung">{bestaetigung}</p>}
            </section>

            {/* NEU: Story #02 «Lernsession anzeigen» */}
            <section id="lernsessions">
                <h2>Lernsessions</h2>
                {ladeFehler ? <p className="error">{ladeFehler}</p> : <SessionListe sessions={sessions} />}
            </section>
        </main>
    );
}
