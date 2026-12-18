// Route für Profile: alle Profile laden (GET) und neues Profil speichern (POST).
import { Router } from 'express';

export function profilesRouter(db) {
  const router = Router();

  // Alle Profile aus der Datenbank holen
  router.get('/', (req, res) => {
    const profiles = db
      .prepare('SELECT id, name, profession, subjects, learning_goals FROM profiles')
      .all();
    res.json(profiles);
  });

  // Neues Profil speichern
  router.post('/', (req, res) => {
    const body = req.body || {};
    const name = (body.name || '').trim();
    const profession = (body.profession || '').trim();
    const subjects = (body.subjects || '').trim();
    const learning_goals = (body.learning_goals || '').trim();

    if (!name || !profession || !subjects || !learning_goals) {
      return res.status(400).json({ error: 'Bitte alle Felder ausfüllen.' });
    }

    const result = db
      .prepare(
        'INSERT INTO profiles (name, profession, subjects, learning_goals) VALUES (?, ?, ?, ?)'
      )
      .run(name, profession, subjects, learning_goals);

    res.status(201).json({
      id: Number(result.lastInsertRowid),
      name,
      profession,
      subjects,
      learning_goals,
    });
  });

  return router;
}
