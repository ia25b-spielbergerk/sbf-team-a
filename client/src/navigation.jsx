// NEU: kleine Navigation mit eigenen Adressen pro Seite, ohne zusätzliche Library
// (siehe AGENTS.md). Jede Seite hat ihre eigene URL, z. B. /lernsessions/2.
// So funktionieren auch der Zurück-Button des Browsers und das Neuladen.

// Wechselt auf eine andere Seite, ohne die ganze App neu zu laden.
// pushState ändert die Adresse in der Adresszeile. Das Event "popstate"
// sagt App.jsx, dass sich die Adresse geändert hat (gleich wie beim Zurück-Button).
export function navigieren(pfad) {
    window.history.pushState(null, '', pfad);
    window.dispatchEvent(new PopStateEvent('popstate'));
}

// Ein normaler Link, der aber nicht die ganze Seite neu lädt.
// Mit Ctrl/Cmd + Klick öffnet er sich trotzdem in einem neuen Tab.
export function Link({ zu, className, children }) {
    function klick(event) {
        if (event.ctrlKey || event.metaKey) return; // neuer Tab: Browser machen lassen
        event.preventDefault();
        navigieren(zu);
    }

    return (
        <a href={zu} className={className} onClick={klick}>
            {children}
        </a>
    );
}
