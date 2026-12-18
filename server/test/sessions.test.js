// NEU: Tests für Lernsessions (Story DD)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
import { openDb } from '../src/db.js';

let server;
let url;

before(() => {
    // Eigene Datenbank nur im Arbeitsspeicher
    const app = createApp(openDb(':memory:'));
    server = app.listen(0); // 0 = freier Port
    url = `http://localhost:${server.address().port}/api/sessions`;
});

after(() => server.close());

const gueltigeSession = {
    titel: 'Test-Session',
    fach: 'Mathematik',
    datum: '2099-01-01',
    uhrzeit: '18:00',
    ort: 'Zimmer 101',
};

test('GET /api/sessions liefert die Beispiel-Sessions', async () => {
    const res = await fetch(url);
    assert.equal(res.status, 200);
    const sessions = await res.json();
    assert.ok(sessions.length >= 3);
});

// Story #02: Die Liste muss nach Datum und Uhrzeit sortiert sein (früheste zuerst)
test('GET /api/sessions liefert die Sessions nach Datum sortiert', async () => {
    const sessions = await (await fetch(url)).json();
    const termine = sessions.map((s) => `${s.datum} ${s.uhrzeit}`);
    const sortiert = [...termine].sort();
    assert.deepEqual(termine, sortiert);
    // Jede Session hat alle Felder, die die Liste anzeigt,
    // und eine id als Zahl für den Link zur Detailseite (/lernsessions/<id>)
    for (const s of sessions) {
        assert.ok(s.titel && s.fach && s.datum && s.uhrzeit && s.ort);
        assert.equal(typeof s.id, 'number');
    }
});

test('POST /api/sessions erstellt eine neue Session', async () => {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gueltigeSession),
    });
    assert.equal(res.status, 201);
    const session = await res.json();
    assert.equal(session.titel, 'Test-Session');

    // Ist sie wirklich in der DB?
    const alle = await (await fetch(url)).json();
    assert.ok(alle.some((s) => s.id === session.id));
});

test('POST /api/sessions ohne Titel gibt 400', async () => {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...gueltigeSession, titel: '' }),
    });
    assert.equal(res.status, 400);
});

test('POST /api/sessions mit Datum in der Vergangenheit gibt 400', async () => {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...gueltigeSession, datum: '2020-01-01' }),
    });
    assert.equal(res.status, 400);
});