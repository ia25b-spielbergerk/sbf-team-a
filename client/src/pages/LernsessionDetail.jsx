// NEU: Platzhalter für die Detailansicht einer Lernsession (für eine spätere Story)
// Bekommt die id der angeklickten Session. Die Details selbst kommen später,
// z. B. mit einer Route GET /api/sessions/:id.

export default function LernsessionDetail({ id, onZurueck }) {
    return (
        <section id="lernsession-detail" data-session-id={id}>
            <button onClick={onZurueck}>← Zurück zur Übersicht</button>
            <h2>Lernsession</h2>
            {/* TODO: Details der Lernsession anzeigen */}
        </section>
    );
}
