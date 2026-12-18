// NEU: Logik ohne React, damit sie mit node:test getestet werden kann
// (Test: server/test/seiten.test.js)

// Findet heraus, welche Seite zu einer Adresse gehört:
//   /                  → { seite: 'erstellen' }
//   /lernsessions      → { seite: 'liste' }
//   /lernsessions/2    → { seite: 'detail', id: 2 }
//   /profil            → { seite: 'profil' }
//   alles andere       → { seite: 'unbekannt' }
export function seiteErkennen(pfad) {
    if (pfad === '/') return { seite: 'erstellen' };
    if (pfad === '/lernsessions') return { seite: 'liste' };
    if (pfad === '/profil') return { seite: 'profil' };

    // Zahl am Ende der Adresse herauslesen, z. B. "2" aus /lernsessions/2
    const detail = pfad.match(/^\/lernsessions\/(\d+)$/);
    if (detail) return { seite: 'detail', id: Number(detail[1]) };

    return { seite: 'unbekannt' };
}

// Wandelt '2027-01-12' in '12.01.2027' um (Schweizer Schreibweise)
export function datumAnzeigen(datum) {
    const [jahr, monat, tag] = datum.split('-');
    return `${tag}.${monat}.${jahr}`;
}
