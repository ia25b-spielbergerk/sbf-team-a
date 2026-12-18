import { Link } from '../navigation.jsx';

// NEU: Platzhalter für die Detailseite einer Lernsession (für eine spätere Story)
// Adresse: /lernsessions/<id>. App.jsx liest die id aus der Adresse und gibt sie hierher.
// Die Details selbst kommen später, z. B. mit einer Route GET /api/sessions/:id.

export default function LernsessionDetail({ id }) {
    return (
        <section id="lernsession-detail" data-session-id={id}>
            <Link zu="/lernsessions">← Zurück zur Übersicht</Link>
            <h2>Lernsession</h2>
            {/* TODO: Details der Lernsession anzeigen */}
        </section>
    );
}
