# Fliesen Scheins & Beißel - Website

Website für [Fliesen Scheins & Beißel](https://www.scheins-beissel.de) aus Aachen.

**Tech-Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4

---

## Voraussetzungen

- **Node.js** ab Version 20 (empfohlen: 22 LTS)
  Download: https://nodejs.org/
- **Git** (optional, zum Klonen des Repos)
  Download: https://git-scm.com/download/win

### Node.js unter Windows installieren

1. [Node.js LTS](https://nodejs.org/) herunterladen und den Installer ausführen.
2. Alle Standardoptionen beibehalten, **"Add to PATH"** muss aktiviert sein.
3. Nach der Installation ein neues Terminal (PowerShell oder CMD) öffnen und prüfen:

```
node -v
npm -v
```

Beide Befehle sollten eine Versionsnummer ausgeben.

---

## Projekt einrichten

### 1. Projektordner öffnen

Den Projektordner in einem Terminal (PowerShell) öffnen:

```
cd C:\Pfad\zum\Projektordner\rita
```

### 2. Abhängigkeiten installieren

```
npm install
```

Das dauert beim ersten Mal 1-2 Minuten. Es wird ein `node_modules`-Ordner erstellt.

### 3. Entwicklungsserver starten

```
npm run dev
```

Nach wenigen Sekunden erscheint die Meldung:

```
▲ Next.js 16.x
- Local: http://localhost:3000
✓ Ready
```

Die Website ist jetzt im Browser unter **http://localhost:3000** erreichbar.

### 4. Server stoppen

Im Terminal `Strg + C` drücken.

---

## Produktions-Build erstellen

Zum Testen, ob die Seite fehlerfrei baut:

```
npm run build
```

Den fertigen Build lokal starten:

```
npm start
```

---

## Projektstruktur (Kurzübersicht)

```
rita/
├── public/           Statische Dateien (Bilder, Logo, Favicon)
│   └── images/       Alle Bilder der Website
├── src/
│   ├── app/          Seiten (App Router)
│   │   ├── page.tsx              Startseite
│   │   ├── layout.tsx            Globales Layout
│   │   ├── globals.css           Globale Styles + Tailwind
│   │   ├── unternehmen/          Unternehmens-Seiten
│   │   ├── beratungswelt/        Beratungswelt-Seiten
│   │   └── produkte/             Produkte-Seite
│   └── components/   Wiederverwendbare Komponenten
│       ├── Header.tsx
│       ├── Footer.tsx
│       ├── HeroSlider.tsx
│       └── PageHero.tsx
└── package.json      Abhängigkeiten und Scripts
```

---

## Häufige Probleme

**"npm install" schlägt fehl**
- Node.js-Version prüfen (`node -v`). Mindestens Version 20 nötig.
- Den `node_modules`-Ordner und `package-lock.json` löschen, dann `npm install` erneut ausführen.

**Port 3000 ist belegt**
- Anderen Port verwenden: `npm run dev -- -p 3001`

**Änderungen werden nicht angezeigt**
- Der Dev-Server hat Hot Reload. Falls eine Änderung nicht erscheint: Server mit `Strg + C` stoppen und mit `npm run dev` neu starten.
