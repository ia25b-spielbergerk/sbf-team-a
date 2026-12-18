// Einfache Tests für die Profil-Route (GET und POST /api/profiles).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { openDb } from '../src/db.js';
import { profilesRouter } from '../src/routes/profiles.js';

let server;
let base;

// Test-Server mit leerer Test-Datenbank starten
before(async () => {
  const app = express();
  app.use(express.json());
  app.use('/api/profiles', profilesRouter(openDb(':memory:')));

  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test('POST /api/profiles speichert ein Profil', async () => {
  const res = await fetch(`${base}/api/profiles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Max',
      profession: 'Informatik Applikationsentwicklung',
      subjects: 'Mathematik',
      learning_goals: 'Prüfung bestehen',
    }),
  });
  assert.equal(res.status, 201);
});

test('GET /api/profiles liefert das Beispielprofil', async () => {
  const res = await fetch(`${base}/api/profiles`);
  assert.equal(res.status, 200);
  const profiles = await res.json();
  assert.ok(profiles.some((p) => p.name === 'Mia Beispiel'));
});

test('POST /api/profiles ohne Eingaben gibt Fehler 400', async () => {
  const res = await fetch(`${base}/api/profiles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  assert.equal(res.status, 400);
});

