// NEU: Tests für die Seiten-Logik im Client (Story #02)
// Getestet wird client/src/seiten.js: Welche Adresse zeigt welche Seite,
// und wie wird das Datum angezeigt. Die Datei steht hier in server/test,
// damit sie mit "npm test" und in der CI mitläuft.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seiteErkennen, datumAnzeigen } from '../../client/src/seiten.js';

test('/ zeigt die Seite «Lernsession erstellen»', () => {
    assert.deepEqual(seiteErkennen('/'), { seite: 'erstellen' });
});

test('/lernsessions zeigt die Liste aller Lernsessions', () => {
    assert.deepEqual(seiteErkennen('/lernsessions'), { seite: 'liste' });
});

test('/lernsessions/3 zeigt die Detailseite mit der id 3 (als Zahl)', () => {
    assert.deepEqual(seiteErkennen('/lernsessions/3'), { seite: 'detail', id: 3 });
});

test('mehrstellige id wird richtig erkannt', () => {
    assert.deepEqual(seiteErkennen('/lernsessions/125'), { seite: 'detail', id: 125 });
});

test('unbekannte oder falsche Adressen geben «unbekannt»', () => {
    for (const pfad of ['/gibtsnicht', '/lernsessions/abc', '/lernsessions/3/x', '/lernsessions/']) {
        assert.deepEqual(seiteErkennen(pfad), { seite: 'unbekannt' }, pfad);
    }
});

test('Datum wird in Schweizer Schreibweise angezeigt', () => {
    assert.equal(datumAnzeigen('2027-01-12'), '12.01.2027');
    assert.equal(datumAnzeigen('2026-12-31'), '31.12.2026');
});
