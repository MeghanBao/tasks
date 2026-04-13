# Bewerbungsaufgaben – Technische Umsetzung

Dieses Repository enthält meine Lösungen zu den drei Frontend-Aufgaben (Plain HTML / CSS / JavaScript – ohne Frameworks).

---

## Übersicht

| Aufgabe | Datei | Beschreibung |
|---------|-------|--------------|
| **Task 1** | `Task1/table.html` | Sortierbare Mitarbeiter-Parktabelle |
| **Task 2** | `Task2/board.html` | Kanban-Ticketboard mit Drag & Drop |
| **Task 3** | `Task3/map.html`   | Interaktiver Parkplatz-Selektor |

Alle Dateien können direkt im Browser geöffnet werden – kein Build-Schritt nötig.

---

## Task 1 – Sortable Employee Table

**Ziel:** Tabellen-UI verbessern und clientseitiges Sortieren implementieren.

### Umgesetzte Anforderungen

- ✅ Card-Container mit abgerundeten Ecken und dezenter Shadow
- ✅ Zebra-Striping (alternating row colors) und Hover-State
- ✅ Spaltenbreiten exakt wie vorgegeben (28 / 22 / 28 / 12 / 10 %)
- ✅ Header visuell abgesetzt (Großbuchstaben, grauer Hintergrund)
- ✅ Sortierung per Klick auf `Name`, `Department`, `Start Date`, `Monthly Fee`
- ✅ Asc ↔ Desc Toggle mit ▲ / ▼ Indikator
- ✅ Stabile Sortierung (bei Gleichheit bleibt die Originalreihenfolge erhalten)
- ✅ `Role`-Spalte **nicht** sortierbar
- ✅ Numerische und Datumsbasierte Sortierung korrekt

### Designentscheidungen

- **Stable Sort:** Jede Zeile bekommt beim Laden einen `_index`-Stempel. Bei gleichen Werten wird nach diesem Index sortiert, anstatt sich auf die Engine-eigene Stabilität zu verlassen.
- **Monatliche Gebühr:** Wird mit `€`-Suffix angezeigt, die Sortierung erfolgt aber rein numerisch.
- **CSS-Klasse `sort-active`:** Die aktive Spalte erhält einen blauen Hintergrund – so ist auf einen Blick erkennbar, welche Spalte sortiert ist.

---

## Task 2 – Kanban Ticket Board

**Ziel:** Board-Styling verbessern und Drag-and-Drop implementieren.

### Umgesetzte Anforderungen

- ✅ Spalten als klar getrennte Karten mit farbiger Oberkante (lila / gelb / grün)
- ✅ Ticket-Karten mit linkem Farbstreifen je Priorität (rot / orange / grün)
- ✅ Drag & Drop via native HTML5-API (`dragstart`, `dragover`, `drop`, `dragend`)
- ✅ Visuelles Feedback beim Ziehen (Ticket wird transparent, Cursor wechselt)
- ✅ Dropzone-Highlight (gestrichelte blaue Umrandung) beim Überfahren
- ✅ Zähler in jedem Spalten-Header, aktualisiert sich sofort
- ✅ Persistierung per `localStorage` – Board-Zustand bleibt nach Reload erhalten

### Designentscheidungen

- **`e.dataTransfer.setData()`:** Wird gesetzt, damit Firefox den Drag-Vorgang akzeptiert (ohne Daten blockt Firefox das Ereignis).
- **Prioritäts-Farbakzent:** Linker Border statt Badge – platzsparender und sofort erkennbar.
- **Keine Reorder-Logik innerhalb einer Spalte:** Das wurde bewusst weggelassen, da die Anforderung nur spaltenübergreifende Verschiebung verlangt.

---

## Task 3 – Parking Lot Selector

**Ziel:** UI verbessern und interaktive Parkplatz-Auswahl implementieren.

### Umgesetzte Anforderungen

- ✅ Legende mit farblich kodierten Chips (grün / grau / blau)
- ✅ Summary-Bereich zeigt Anzahl, Spot-IDs und Gesamtgebühr
- ✅ Drei klare visuelle States: Available (grün), Occupied (grau, `not-allowed`), Selected (blau mit Glow)
- ✅ Klick auf Available togglet Auswahl
- ✅ Occupied-Spots sind nicht interaktiv
- ✅ Maximum 3 Spots – bei Überschreitung erscheint eine rote Fehlermeldung
- ✅ Fehlermeldung verschwindet automatisch beim Abwählen
- ✅ Summary aktualisiert sich sofort nach jeder Interaktion

### Designentscheidungen

- **Set statt Array:** `selectedIds` ist ein `Set` für O(1)-Lookups bei `has()` / `add()` / `delete()`.
- **MAX_SELECTED als Konstante:** Leicht anpassbar, ohne im Code suchen zu müssen.
- **Kein Force-Deselect:** Bei 4. Klick wird nicht automatisch der älteste Spot abgewählt, sondern der Nutzer wird über die Fehlermeldung informiert – das ist intuitiver.

---

## Technologien

- **HTML5** – Semantisches Markup
- **CSS3** – Vanilla CSS, kein Framework
- **JavaScript (ES6+)** – Keine externen Bibliotheken oder Frameworks

---

## Lokal testen

Einfach die jeweilige HTML-Datei im Browser öffnen:

```
open Task1/table.html
open Task2/board.html
open Task3/map.html
```

---

## Was ich verbessern würde (mit mehr Zeit)

1. **Responsives Design:** Alle drei Aufgaben würden von Media Queries profitieren, um auf Mobilgeräten optimal dargestellt zu werden (z. B. horizontales Scrollen für die Tabelle, gestapelte Kanban-Spalten).
2. **Accessibility (a11y):**
   - `aria-sort` auf Tabellenheader setzen
   - Drag & Drop per Tastatur ermöglichen (z. B. mit Arrow Keys + Enter)
   - Fokus-Management für den Parkplatz-Selektor
3. **Animationen:** Dezente Übergangsanimationen beim Sortieren (z. B. Zeilen sanft umpositionieren) und beim Drag & Drop (Platzhalter für das gezogene Element).
4. **Unit Tests:** Automatisierte Tests für die Sortierlogik, die Drag-and-Drop-Zustandsänderungen und die Spot-Auswahl-Logik.
5. **Dark Mode:** Ein Dark-Theme per `prefers-color-scheme` Media Query.
6. **Code-Struktur:** Bei größerem Umfang würde ich Module/ES-Module nutzen, um den Code besser zu organisieren.

---

## Autor

Meghan Bao
