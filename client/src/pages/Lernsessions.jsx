import { useEffect, useState } from 'react';

// NEU: Seite «Lernsessions» zum Anschauen aller Lernsessions (Story #02)
// Der Server liefert die Sessions schon nach Datum und Uhrzeit sortiert.

// Wandelt '2027-01-12' in '12.01.2027' um (Schweizer Schreibweise)
function datumAnzeigen(datum) {
    const [jahr, monat, tag] = datum.split('-');
    return `${tag}.${monat}.${jahr}`;
}

// onAuswaehlen: wird mit der id aufgerufen, wenn man eine Session anklickt
export default function Lernsessions({ onAuswaehlen }) {
    const [sessions, setSessions] = useState([]);
    const [fehler, setFehler] = useState('');
    const [laedt, setLaedt] = useState(true);

    // Beim Öffnen der Seite einmal alle Sessions vom Server holen.
    // So sind auch neu erstellte Sessions immer dabei.
    useEffect(() => {
        async function laden() {
            const res = await fetch('/api/sessions');
            if (res.ok) {
                setSessions(await res.json());
            } else {
                setFehler('Die Lernsessions konnten nicht geladen werden.');
            }
            setLaedt(false);
        }
        laden();
    }, []);

    return (
        <section id="lernsessions">
            <h2>Lernsessions</h2>

            {laedt && <p className="muted">Lädt …</p>}
            {fehler && <p className="error">{fehler}</p>}
            {!laedt && !fehler && sessions.length === 0 && (
                <p className="muted">Noch keine Lernsessions erfasst.</p>
            )}

            <ul className="session-liste">
                {sessions.map((s) => (
                    <li key={s.id}>
                        {/* Ein Klick öffnet die Detailansicht */}
                        <button className="session" onClick={() => onAuswaehlen(s.id)}>
                            <strong>{s.titel}</strong> <span className="muted">({s.fach})</span>
                            <br />
                            {datumAnzeigen(s.datum)}, {s.uhrzeit} Uhr · {s.ort}
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}
