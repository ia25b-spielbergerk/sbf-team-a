import { useEffect, useState } from 'react';

// Feste Liste der Berufe für das Dropdown.
const PROFESSION_OPTIONS = [
  'Informatik Applikationsentwicklung',
  'Mediamatik',
  'Fachperson Betreuung Kinder',
  'Kaufmännische Ausbildung',
];

// Feste Liste der wählbaren Fächer für das Dropdown.
const SUBJECT_OPTIONS = [
  'Mathematik',
  'Deutsch',
  'Englisch',
  'Französisch',
  'Wirtschaft und Recht',
  'Finanz- und Rechnungswesen',
  'Geschichte und Politik',
  'Sport',
  'Technik und Umwelt',
  'Informatik',
  'Mediamatik',
  'Betreuung',
];

// Seite "Profil anlegen": Formular zum Erstellen und Liste aller Profile.
export default function Profile() {
  const [profiles, setProfiles] = useState([]);
  const [name, setName] = useState('');
  const [profession, setProfession] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [learning_goals, setLearningGoals] = useState('');
  const [error, setError] = useState('');

  // Profile vom Server laden
  async function load() {
    const res = await fetch('/api/profiles');
    setProfiles(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  // Fach aus dem Dropdown zur Auswahl hinzufügen (keine Duplikate)
  function addSubject(fach) {
    if (!fach || selectedSubjects.includes(fach)) return;
    setSelectedSubjects([...selectedSubjects, fach]);
  }

  // Ausgewähltes Fach wieder entfernen
  function removeSubject(fach) {
    setSelectedSubjects(selectedSubjects.filter((s) => s !== fach));
  }

  // Formular absenden
  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const subjects = selectedSubjects.join(', ');

    const res = await fetch('/api/profiles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, profession, subjects, learning_goals }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error);
      return;
    }

    setName('');
    setProfession('');
    setSelectedSubjects([]);
    setLearningGoals('');
    load();
  }

  return (
    <section>
      <h2>Profil anlegen</h2>

      <form onSubmit={handleSubmit}>
        <p>
          <label>Name: </label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </p>

        <p>
          <label>Beruf: </label>
          <select value={profession} onChange={(e) => setProfession(e.target.value)}>
            <option value="">-- Beruf wählen --</option>
            {PROFESSION_OPTIONS.map((beruf) => (
              <option key={beruf} value={beruf}>
                {beruf}
              </option>
            ))}
          </select>
        </p>

        <p>
          <label>Fächer: </label>
          <select value="" onChange={(e) => addSubject(e.target.value)}>
            <option value="">-- Fach hinzufügen --</option>
            {SUBJECT_OPTIONS.map((fach) => (
              <option key={fach} value={fach}>
                {fach}
              </option>
            ))}
          </select>
        </p>

        {selectedSubjects.length > 0 && (
          <p>
            Ausgewählt:{' '}
            {selectedSubjects.map((fach) => (
              <button
                key={fach}
                type="button"
                onClick={() => removeSubject(fach)}
                style={{ marginRight: 6 }}
              >
                {fach} ×
              </button>
            ))}
          </p>
        )}

        <p>
          <label>Lernziele: </label>
          <input value={learning_goals} onChange={(e) => setLearningGoals(e.target.value)} />
        </p>

        <button type="submit">Speichern</button>
      </form>

      {error && <p className="error">{error}</p>}

      <h3>Profile</h3>
      <ul>
        {profiles.map((p) => (
          <li key={p.id}>
            <strong>{p.name}</strong> ({p.profession}) – {p.subjects}: {p.learning_goals}
          </li>
        ))}
      </ul>
    </section>
  );
}
