import { useEffect, useState } from 'react';
import { Link } from '../navigation.jsx';

// NEU: Seite «Lernsessions» zum Anschauen aller Lernsessions (Story #02)
// Der Server liefert die Sessions schon nach Datum und Uhrzeit sortiert.

// Wandelt '2027-01-12' in '12.01.2027' um (Schweizer Schreibweise)
function datumAnzeigen(datum) {
    const [jahr, monat, tag] = datum.split('-');
    return `${tag}.${monat}.${jahr}`;
}

export default function Lernsessions() {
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
                        {/* Ein Klick öffnet die Detailseite, z. B. /lernsessions/2 */}
                        <Link zu={`/lernsessions/${s.id}`} className="session">
                            <strong>{s.titel}</strong> <span className="muted">({s.fach})</span>
                            <br />
                            {datumAnzeigen(s.datum)}, {s.uhrzeit} Uhr · {s.ort}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
