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

## Deployment mit Vercel

### 1. Vercel-Konto erstellen

Unter [vercel.com](https://vercel.com/) ein kostenloses Konto erstellen (Anmeldung mit GitHub empfohlen).

### 2. Projekt importieren

1. Im Vercel-Dashboard auf **"Add New..." > "Project"** klicken.
2. Das GitHub-Repository auswaehlen.
3. Vercel erkennt automatisch, dass es ein Next.js-Projekt ist — keine Anpassungen noetig.
4. Auf **"Deploy"** klicken.

### 3. Eigene Domain verbinden

1. Im Vercel-Dashboard das Projekt oeffnen > **"Settings" > "Domains"**.
2. Die gewuenschte Domain eingeben (z.B. `www.scheins-beissel.de`).
3. Beim Domain-Anbieter die DNS-Eintraege anpassen:
   - **CNAME-Eintrag:** `www` → `cname.vercel-dns.com`
   - **A-Eintrag:** `@` → `76.76.21.21`
4. Vercel stellt automatisch ein SSL-Zertifikat aus.

### 4. Automatische Deployments

Jeder Push auf den `main`-Branch loest automatisch ein neues Deployment aus. Pull Requests erhalten eine eigene Preview-URL.

---

## Häufige Probleme

**"npm install" schlägt fehl**
- Node.js-Version prüfen (`node -v`). Mindestens Version 20 nötig.
- Den `node_modules`-Ordner und `package-lock.json` löschen, dann `npm install` erneut ausführen.

**Port 3000 ist belegt**
- Anderen Port verwenden: `npm run dev -- -p 3001`

**Änderungen werden nicht angezeigt**
- Der Dev-Server hat Hot Reload. Falls eine Änderung nicht erscheint: Server mit `Strg + C` stoppen und mit `npm run dev` neu starten.
