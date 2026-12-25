# MTR Design — M. Teresa Rogani

Sito vetrina di MTR Design, Full-Stack Web Developer & Product Designer a Macerata.
Testi in italiano, immagini e componenti visivi del template originale.

## Pagine

- `/` Home: hero, pilastri del metodo, progetti selezionati, scheda di autovalutazione, FAQ, CTA.
- `/chi-sono` Chi sono & Metodo: bio, formazione, competenze, metodo in 3 tappe.
- `/servizi` Servizi & Formule: 6 servizi con prezzi di partenza.
- `/sito-in-codice` Sito su misura in codice: cosa ricevi, 4 tappe, confronto con Sito Gestito.
- `/demo` Demo: griglia con filtri per stato e schede di dettaglio `/demo/[slug]` (dati in `src/data/prototypes.ts`).
- `/app` App: griglia con filtri per stato e schede di dettaglio `/app/[slug]` per le app reali pubblicate (dati in `src/data/apps.ts`).
- `/blog` Blog & News e `/blog/intelligenza-artificiale-design` articolo.
- `/faq` FAQ in 4 gruppi.
- `/contatti` Contatti: modulo che apre WhatsApp con il messaggio pronto; il sito non invia dati.
- `/privacy-policy`, `/cookie-policy` pagine legali con pulsante Preferenze cookie.

## Comandi

```sh
bun install
bun run dev        # Vite + Worker
bun run build      # dist/client + Worker
bun run typecheck
```

## Struttura

- `src/content.ts`: tutti i testi, servizi, FAQ, articolo, contatti e dati legali.
- `src/pages/`: le 10 pagine del sito.
- `src/components/`: componenti visivi del template; `LegalPage.tsx` unifica privacy e cookie policy.
- `src/worker/index.ts`: Worker Cloudflare con `/api/health` e fallback sulle risorse statiche.
- `public/`: immagini, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`.
- `index.html`: metadati, Open Graph e JSON-LD.
