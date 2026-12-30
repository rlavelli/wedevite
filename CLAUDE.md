# wedevite – Invito digitale per il matrimonio di Luisa e Riccardo

Sito statico di una pagina, pubblicato su GitHub Pages. Guida per utenti e pubblicazione: `README.md`.
Lavoro in sospeso (dominio, IBAN vero, foto, variante da scegliere): `PROSSIMI-PASSI.md`, da leggere a inizio sessione.

## Decisioni prese

- **Repository pubblico sull'account personale**, non in `beta-biteam` (eccezione alla regola comune):
  progetto personale, e GitHub Pages gratis richiede un repository pubblico.
- **Nessun backend né servizio esterno** senza chiedere prima all'utente (niente Google Forms, Formspree, analytics).
  La conferma della presenza passa da un link WhatsApp con messaggio precompilato.
- **Leggerezza:** niente framework né build; font ospitati in `assets/fonts/`; foto ottimizzate con `tools/ottimizza-foto.py`.
- **Palette "Lago alpino"** (scelta dall'utente): avorio, petrolio `#1F5F63`, salvia, oro tenue, testo `#4A4A48` (mai nero).
  Coerente con l'invito cartaceo (foto del lago Moraine, nomi in corsivo).
- Sezione regalo **attiva** (l'invito cartaceo la prevede).
- **Variante Luce = sito principale** (scelta il 30/12/2026): `index.html` è la ex `varianti/luce/`
  (mappa d'apertura e percorso dell'aereo da `varianti/topografica/`, logo da `assets/js/logo.js`).
  Il sito principale di prima è in `varianti/originale/`; `/varianti/luce/` rimanda alla radice.
- **IBAN in chiaro** (decisione dell'utente del 5/12/2026, niente link speciali): `regalo.iban` in `config.js`,
  con `intestatario` scritto come sul conto, `banca`, `causale` e `causaleNota`. Il meccanismo cifrato è stato tolto il 30/12/2026.
- **Carosello del viaggio (Alaska)** nella sezione regalo del sito principale:
  dati in `regalo.viaggio`, codice in `assets/js/viaggio.js` e `assets/css/viaggio.css`, foto `assets/img/alaska-*`.

## Struttura

- `config.js`: tutti i contenuti (`window.WEDDING`). Le voci `SEGNAPOSTO` sono da completare.
- `index.html`: scheletro con `data-slot` riempiti da `assets/js/main.js`; il blocco Open Graph è statico (WhatsApp non esegue JS).
- Effetto "scroll reveal": attributo `data-reveal` + IntersectionObserver in `main.js`, disattivato con `prefers-reduced-motion`.
- `stats/` contiene originali e invito cartaceo: fuori da git.

## Attenzione

- Un `url()` dentro una variabile CSS si risolve rispetto a `style.css`: da JS passare percorsi assoluti.
- Lo shorthand `font:` azzera `font-variant-numeric`; per i numeri allineati di Cormorant si usa `font-feature-settings: "lnum"` su `body`.
