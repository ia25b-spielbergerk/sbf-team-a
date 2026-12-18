// NEU: Route für Lernsessions (Story DD)
// GET  /api/sessions  → alle Sessions
// POST /api/sessions  → neue Session erstellen
import { Router } from 'express';

export function sessionsRouter(db) {
    const router = Router();

    router.get('/', (req, res) => {
        const sessions = db.prepare('SELECT * FROM sessions ORDER BY datum, uhrzeit').all();
        res.json(sessions);
    });

    router.post('/', (req, res) => {
        const { titel, fach, datum, uhrzeit, ort } = req.body ?? {};

        // Validierung
        if (!titel?.trim() || !fach?.trim() || !datum || !uhrzeit || !ort?.trim()) {
            return res.status(400).json({ error: 'Bitte alle Felder ausfüllen.' });
        }
        if (titel.trim().length > 100) {
            return res.status(400).json({ error: 'Der Titel darf höchstens 100 Zeichen lang sein.' });
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(datum) || !/^\d{2}:\d{2}$/.test(uhrzeit)) {
            return res.status(400).json({ error: 'Datum oder Uhrzeit ist ungültig.' });
        }
        if (new Date(`${datum}T${uhrzeit}`) < new Date()) {
            return res.status(400).json({ error: 'Der Termin muss in der Zukunft liegen.' });
        }

        // Speichern
        const result = db
            .prepare('INSERT INTO sessions (titel, fach, datum, uhrzeit, ort) VALUES (?, ?, ?, ?, ?)')
            .run(titel.trim(), fach.trim(), datum, uhrzeit, ort.trim());

        res.status(201).json({
            id: Number(result.lastInsertRowid),
            titel: titel.trim(),
            fach: fach.trim(),
            datum,
            uhrzeit,
            ort: ort.trim(),
        });
    });

    return router;
}