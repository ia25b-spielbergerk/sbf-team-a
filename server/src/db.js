// Datenbank: SQLite, direkt in Node eingebaut (node:sqlite, ab Node 22.13).
// Die Datei liegt in server/data/app.db und ist nicht im Git (siehe .gitignore).
// Jede Person hat ihre eigene app.db mit eigenen Testdaten. Geteilt werden nur
// SCHEMA und Beispieldaten in dieser Datei. Zurücksetzen: npm run db:reset
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

// Schema: Hier kommen neue Tabellen dazu. Pro Story nur die Tabellen, die sie braucht.
// NEU: Tabelle für Lernsessions (Story DD) und Tabelle für Profile (Story #01)
const SCHEMA = `
  CREATE TABLE IF NOT EXISTS sessions (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    titel    TEXT NOT NULL,
    fach     TEXT NOT NULL,
    datum    TEXT NOT NULL,   -- Format: YYYY-MM-DD
    uhrzeit  TEXT NOT NULL,   -- Format: HH:MM
    ort      TEXT NOT NULL,   -- Raum oder Link (z. B. Teams)
    erstellt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS profiles (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    name           TEXT NOT NULL,
    profession     TEXT NOT NULL,
    subjects       TEXT NOT NULL,
    learning_goals TEXT NOT NULL
  );
`;

// Beispieldaten, damit die App beim ersten Start nicht leer ist.
// Daten, die das ganze Team braucht (z. B. für die Demo im Review), gehören hierher
// und nicht in die Datei app.db. So kommen sie über Git auf alle Laptops und auf Render.
// NEU: Beispiel-Lernsessions
const SEED_SESSIONS = [
  { titel: 'Prüfungsvorbereitung Analysis', fach: 'Mathematik', datum: '2027-01-12', uhrzeit: '17:00', ort: 'Bibliothek BZZ, 2. OG' },
  { titel: 'Vocabulary Unit 5', fach: 'Englisch', datum: '2027-01-14', uhrzeit: '18:30', ort: 'https://teams.microsoft.com/...' },
  { titel: 'React Hooks üben', fach: 'Programmieren', datum: '2027-01-16', uhrzeit: '14:00', ort: 'Zimmer 204' },
];

// NEU: Beispiel-Profile (Story #01)
const SEED_PROFILES = [
  {
    name: 'Mia Beispiel',
    profession: 'Informatik Applikationsentwicklung',
    subjects: 'Mathematik',
    learning_goals: 'Prüfung in Vektorgeometrie bestehen',
  },
];

// Öffnet die Datenbank und macht sie bereit. Wird beim Start des Servers aufgerufen
// (src/index.js) und in den Tests (dort mit ':memory:').
//
// file: Pfad zur Datenbankdatei. Reihenfolge:
//   1. Wert, der beim Aufruf übergeben wird, z. B. openDb(':memory:') in den Tests
//   2. Umgebungsvariable DB_FILE, falls gesetzt
//   3. sonst 'data/app.db' (relativ zum Ordner server/, also server/data/app.db)
// ':memory:' ist ein spezieller Name: Die Datenbank liegt nur im Arbeitsspeicher
// und ist weg, sobald das Programm endet. Ideal für Tests.
export function openDb(file = process.env.DB_FILE ?? 'data/app.db') {
  // SQLite legt die Datei selbst an, aber nicht den Ordner. Darum den Ordner
  // erstellen, falls er fehlt (recursive: kein Fehler, wenn es ihn schon gibt).
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });

  // Datei öffnen. Gibt es sie noch nicht, entsteht eine leere Datenbank.
  // "Sync": Jede Abfrage ist fertig, bevor die nächste Zeile läuft (kein await nötig).
  const db = new DatabaseSync(file);

  // Tabellen anlegen. Wegen IF NOT EXISTS bleiben bestehende Tabellen und Daten
  // unverändert. Achtung: Eine neue Spalte in einer bestehenden Tabelle kommt so
  // NICHT in eine alte app.db. Dann einmal "npm run db:reset" ausführen.
  db.exec(SCHEMA);

  // Beispieldaten einfüllen, aber nur in leere Tabellen (siehe seed).
  seed(db);
  seedProfiles(db);
  return db;
}

// Füllt die Tabelle nur, wenn sie leer ist. Eigene Daten werden nie überschrieben.
// Auf Render startet die DB nach jedem Deploy leer und bekommt so wieder die Beispieldaten.
function seed(db) {
  const { count } = db.prepare('SELECT COUNT(*) AS count FROM sessions').get(); // NEU
  if (count > 0) return;
  const insert = db.prepare(
    'INSERT INTO sessions (titel, fach, datum, uhrzeit, ort) VALUES (?, ?, ?, ?, ?)' // NEU
  );
  for (const s of SEED_SESSIONS) insert.run(s.titel, s.fach, s.datum, s.uhrzeit, s.ort);
}

// Füllt Beispielprofile ein, falls die Tabelle profiles noch leer ist.
function seedProfiles(db) {
  const { count } = db.prepare('SELECT COUNT(*) AS count FROM profiles').get();
  if (count > 0) return;
  const insert = db.prepare(
    'INSERT INTO profiles (name, profession, subjects, learning_goals) VALUES (?, ?, ?, ?)'
  );
  for (const p of SEED_PROFILES) insert.run(p.name, p.profession, p.subjects, p.learning_goals);
}
