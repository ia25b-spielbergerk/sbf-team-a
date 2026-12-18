// NEU: Liste aller Lernsessions (Story #02 «Lernsession anzeigen»)
// Bekommt die Sessions von App.jsx. Der Server liefert sie schon nach Datum sortiert.

// Wandelt '2027-01-12' in '12.01.2027' um (Schweizer Schreibweise)
function datumAnzeigen(datum) {
    const [jahr, monat, tag] = datum.split('-');
    return `${tag}.${monat}.${jahr}`;
}

export default function SessionListe({ sessions }) {
    if (sessions.length === 0) {
        return <p className="muted">Noch keine Lernsessions erfasst.</p>;
    }

    return (
        <ul className="session-liste">
            {sessions.map((s) => (
                <li key={s.id} className="session">
                    <strong>{s.titel}</strong> <span className="muted">({s.fach})</span>
                    <br />
                    {datumAnzeigen(s.datum)}, {s.uhrzeit} Uhr · {s.ort}
                </li>
            ))}
        </ul>
    );
}
