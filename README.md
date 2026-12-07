# CRA Hub – Cyber Resilience Act guidance (prototype)

Internal guidance portal on the EU Cyber Resilience Act (Regulation (EU) 2024/2847) for **Slovak Telekom** and **T-Mobile Czech Republic** employees, in a magenta design. English and Slovak.

The structure follows the task-based approach of the public CRA guidance by the Slovak National Security Authority ([cra.nbu.gov.sk](https://cra.nbu.gov.sk/en/)), with content written for this hub and a Telekom-specific layer added. Not affiliated with NBÚ.

> **Prototype.** Contacts, e-mail addresses and processes marked `[placeholder]` / `[zástupný údaj]` are examples. Content has not been legally reviewed; the Slovak text should be checked by a native speaker.

## Features

- Six sections as on the reference site: Getting started, Obligations by role, Product and conformity, Reporting, Market surveillance, Guidance and updates (34 pages per language)
- Telekom layer: "At Slovak Telekom & T-Mobile CZ" callouts, a product/role table for the Telekom portfolio, an internal reporting process, contacts
- Interactive tools:
  - **Scope and category check** – is a product in scope, and is it default / important class I / II / critical?
  - **Role finder** – is Telekom manufacturer, importer, distributor or user?
  - **Reporting deadline calculator** – 24 h / 72 h / 14 days or 1 month, with countdowns and copy-to-clipboard
- Client-side search (diacritics-insensitive)
- EN / SK language switch that keeps the current page
- Responsive, keyboard accessible, no external dependencies

## Run locally

Requires [Node.js](https://nodejs.org/) (no packages to install):

```
node serve.js
```

Then open http://localhost:8080. Opening `index.html` directly from disk also works in most browsers.

## Project structure

```
index.html          page shell (header, navigation, footer)
css/styles.css      magenta theme
js/content-en.js    all English content: pages, home page, news, dates, tool texts
js/content-sk.js    the same in Slovak (same page ids)
js/app.js           hash router, page rendering, search
js/tools.js         question wizards and the deadline calculator
serve.js            tiny static server for local preview
```

## Editing content

All text lives in `js/content-en.js` and `js/content-sk.js`. Each page is an object:

```js
{
  id: 'reporting/deadlines',      // URL: #/en/reporting/deadlines
  section: 'reporting',           // which main section it belongs to
  title: '...', summary: '...',   // summary is shown on tiles and in search
  updated: '2026-12-07',
  keywords: '...',                // extra search terms
  body: `<p>HTML ...</p>`
}
```

- Internal links: `href="@section/page"` – they are converted to the current language automatically.
- Telekom callout: `<div class="callout telekom"><p class="callout-title">At Slovak Telekom &amp; T-Mobile CZ</p>…</div>` (also `callout warn`, `callout ok`).
- Embed a tool: `<div data-tool="scope-check"></div>`, `role-finder` or `deadline-calculator`.
- Keep page ids identical in both language files so the language switch works.
- Wizard logic (questions, options and results) is in the `tools.scope` and `tools.role` objects.

## Hosting

It is a static site: any web server works (internal web server, SharePoint/Intranet static hosting, Azure Static Web Apps, GitHub Pages). Note that GitHub Pages for a **private** repository requires a paid GitHub plan, and a Pages site may be publicly reachable – use internal hosting for employee-only access.

## Branding note

The design uses Telekom magenta (#E20074) and a neutral "CRA" mark. No Telekom logo files are included – replace the mark in `index.html` and `css/styles.css` with the official logo from the brand portal if approved.
