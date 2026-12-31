# Prossimi passi

Aggiornato al 30/12/2026. In ordine: ogni passo dipende da quelli prima.

## 1. Dominio `riccardoeluisa.it`

Il dominio è su **IONOS** (nameserver `ui-dns`). Il 2/11/2026 il sito risponde su `https://riccardoeluisa.it/`
(server GitHub, certificato valido); `www` e `rlavelli.github.io/wedevite/` reindirizzano lì.

- [x] DNS nel pannello IONOS (Domini → riccardoeluisa.it → DNS), tolti i record di parcheggio di IONOS:

  | Tipo | Nome | Valore |
  |---|---|---|
  | A | `@` | `185.199.108.153` |
  | A | `@` | `185.199.109.153` |
  | A | `@` | `185.199.110.153` |
  | A | `@` | `185.199.111.153` |
  | AAAA | `@` | `2606:50c0:8000::153` |
  | AAAA | `@` | `2606:50c0:8001::153` |
  | AAAA | `@` | `2606:50c0:8002::153` |
  | AAAA | `@` | `2606:50c0:8003::153` |
  | CNAME | `www` | `rlavelli.github.io` |

- [x] Controllo: `https://riccardoeluisa.it/` e `https://riccardoeluisa.it/varianti/` si aprono.
- [x] Su GitHub: Settings → Pages → **Enforce HTTPS** (senza HTTPS il browser non decifra e l'IBAN non compare).

## 2. Anteprima WhatsApp e link dell'IBAN

- [x] In `index.html` portati `og:url` e `og:image` da `https://rlavelli.github.io/wedevite/` a `https://riccardoeluisa.it/`
  (`tools/cifra-iban.mjs` stampa il link da mandare leggendo `og:url`).

## 3. IBAN vero

Dal 5/12/2026 l'IBAN è **in chiaro** (decisione dell'utente): niente cifratura né link con la chiave.

- [x] IBAN vero (Fineco, controllato con le cifre di controllo) e intestazione come sul conto, in `config.js` → `regalo` (30/12/2026).
  Causale "Regalo di nozze Luisa e Riccardo" con la nota "aggiungete i vostri nomi, così sapremo chi ringraziare".
- [x] Tolti il ripiego cifrato (`ibanCifrato`, `openIban`, `tools/cifra-iban.mjs`) e l'IBAN finto della Luce.
- [ ] Provare la copia dell'IBAN su un telefono vero e un bonifico di prova (verifica del nome del beneficiario).

## 3b. Carosello "Prossima tappa: Alaska" (5/12/2026, ora nel sito principale)

Nella sezione regalo, tra il testo e la card dell'IBAN: 8 foto da `stats/img/alaska/`, scorrimento automatico
(5,5 s per foto, pausa con mouse sopra, tocco, fuori schermo o pulsante), sfogliabile col dito, barra di avanzamento.
Provato in Chrome (computer 1440 px e telefono 390 px emulato). Non provato: Safari iOS, "riduci movimento".

- [ ] **Diritti delle foto:** sono foto prese dal web (alcuni nomi di file citano fotografi e siti).
  Su un sito pubblico vanno sostituite con foto vostre o con licenza libera (es. Unsplash, Pexels), oppure tenute
  solo se avete il permesso.
- [x] Nel sito principale dal 30/12/2026. Ordine delle foto: orso, orca, alce in autunno, megattera che salta,
  orsa col cucciolo, alce tra i fiori, coda di megattera, fiordi.

## 3c. Logo "mondo" al posto della bussola (6/12/2026, solo variante Luce, in prova)

Disegno a linea continua da `stats/img/logo/`, vettorializzato con `tools/traccia-logo.py` → `assets/img/logo-mondo.svg`,
disegnato da `assets/js/logo.js`: mappa sola sulla copertina chiusa; mappa con "Luisa e Riccardo" in corsivo che la
attraversa in basso (la linea si interrompe intorno alle lettere) e data tra due filetti sulla mappa aperta e nel piè
di pagina. L'aereo del percorso atterra sull'aereo del disegno (`data-arrivo`, letto da `topografica.js`).
Provato in Chrome (computer e telefono emulato). Non provato: Safari iOS (`:has()` serve per nascondere l'aereo all'arrivo).

- [x] Tenuto: è nel sito principale e nel fronte "Foto con il logo" dell'invito da stampare.
- [ ] Diritti: se il disegno è preso dal web, serve il permesso o un disegno vostro.

## 4. Contenuti

- [x] Orario e programma (30/12/2026): invitati dalle 11, cerimonia 12, aperitivo 13, pranzo 14:30, taglio della torta e festa 20.
- [x] Testo di benvenuto ("Una nuova avventura!", 31/12/2026).
- [ ] Completare le voci `SEGNAPOSTO` rimaste in `config.js`: numeri WhatsApp.

## 5. Qualità della foto di copertina (proposta fatta, non applicata)

- [ ] Larghezze maggiori: verticale 800/1200/1800, orizzontale 1200/1920/2560.
- [ ] WebP qualità 82-85.
- [ ] Correggere `sizes`, ad esempio `(max-aspect-ratio: 2/3) 67vh, 100vw`.

## 6. Scelta della variante

- [x] **Scelta la G · Luce** (30/12/2026): ora è `index.html`. Il sito principale di prima è in `/varianti/originale/`,
  `/varianti/luce/` rimanda alla radice. Da provare su iPhone/Safari.
- E (itinerario, 13/11/2026): la mappa d'apertura compare una volta per sessione (`?mappa` la forza);
  provata solo in Chrome (telefono emulato e computer). Da provare: Safari iOS (piega 3D della mappa), "riduci movimento".
- F (topografica, 14/11/2026): come la E, con curve di livello generate nel browser (seme fisso) e aereo
  con movimento smorzato. Provata solo in Chrome; se piace il movimento, si può portare anche nella E.
- Non ancora provato: Safari iOS (IndexedDB, navigazione privata) e la copia dell'IBAN su un telefono vero.
- Bussola (15/11/2026): scelti 1 · Timbro e 6 · Sigillo da `/varianti/bussola/` (`assets/js/bussola.js`).
  Messi nel sito principale (timbro al posto della firma, sigillo nel piè di pagina) e nella F
  (rosa sulla copertina chiusa, timbro con i nomi sulla mappa aperta, sigillo dove atterra l'aereo).
  La E per ora resta senza, per scelta dell'utente.
- [ ] **Pulizia delle varianti** (da fare insieme): decidere quali tenere tra A–F e la pagina delle proposte
  della bussola; spostare o togliere le altre e aggiornare l'elenco in `varianti/index.html`.

## 6b. Invito da stampare (`/stampa/`, 21/11/2026)

A5 fronte e retro; tre fronti a scelta (`?fronte=topo` carta topografica con il timbro, `?fronte=foto` foto del lago
su bordo bianco, `?fronte=petrolio` stessa foto su bordo petrolio con cornice bianca),
stesso retro con i testi da `config.js` e un QR statico (`stampa/qr-sito.svg`, generato con `segno`) verso
`https://riccardoeluisa.it/` **senza la chiave dell'IBAN**: dal QR la sezione regalo non compare.
Foto per la stampa: `stampa/lago-stampa-1800.jpg` (da `stats/img/DSC02044.jpg`, diversa dalla copertina del sito),
centrata in un bordo bianco caldo di 12 mm con le curve di livello in petrolio, cornice petrolio a doppio filetto
intorno alla foto; velo petrolio sulle nuvole chiare per leggere nomi e data.
Provato in Chrome headless (PDF A5 di 2 pagine, QR decodificato); non ancora stampato su carta.

- [ ] Scegliere il fronte (in lavorazione: `?fronte=mappa`, "Foto con il logo"). Orario e programma aggiornati il 30/12/2026;
  sul retro data, "presso" e luogo, poi "La cerimonia inizierà alle ore 12:00" e sotto "vi aspettiamo dalle 11:00" (campo `arrivo`) al posto del programma, che resta solo sul sito (31/12/2026). Provato in Chrome, non stampato.
- **Formato A6** (31/12/2026): `/stampa/?formato=a6`, solo fronte "Foto con il logo". È lo stesso foglio ridotto
  a 105/148, con i testi più piccoli un po' ingranditi (almeno 6 pt sulla carta) e il QR di circa 18 mm.
  Con `&abbondanza` la pagina è 111 × 154 mm (3 mm oltre il taglio per la tipografia).
  PDF in `stats/stampa/`: `invito-A6-foto-con-logo.pdf` (105 × 148, per vederlo sul telefono o stamparlo a casa)
  e `invito-A6-foto-con-logo-tipografia.pdf` (con abbondanza). Non ancora stampati.
- In A6 il retro ha i testi +20% (spaziature e QR compresi; scelta del 31/12/2026, `&testi=100` per tornare alla misura
  di prima). Retro centrato sulla parte stampata (margini sopra e sotto uguali entro 0,4 mm).
- Nel PDF niente ombre sfumate, maschere o veli trasparenti sul retro (31/12/2026): su iPhone diventavano riquadri,
  nel lettore di VS Code un'ombra grigia, MuPDF li ignorava. Le curve del retro sfumano verso il centro con
  un'opacità per ogni tratto (`stampa.js`). Resta trasparente solo il velo petrolio sopra la foto del fronte, con i valori
  di sempre (più scuro copriva la foto). Controllato con MuPDF; da riaprire sul telefono e in VS Code.
- [ ] Per una tipografia: aggiungere 3 mm di margine al vivo (da chiedere alla tipografia).

## 7. Fuori da questo repository

- [ ] Commit di `metodo-rl/progetti.md` con la riga di wedevite (altro repository, serve l'ok).

## 8. Chiusura dopo il matrimonio (11/6/2027)

Il sito serve solo per l'invito. Dopo la festa:

- [ ] **Dominio, decidere prima della scadenza:** un `.it` scaduto torna libero e chiunque può ricomprarlo;
  i link restano nelle chat WhatsApp degli invitati e porterebbero al sito di qualcun altro, con i vostri nomi.
  Lasciarlo scadere sapendolo, oppure tenerlo un anno in più (il rinnovo IONOS costa di solito più del primo anno).
- [ ] **IONOS:** disattivare il rinnovo automatico; controllare che non ci siano servizi email o altri a pagamento.
- [ ] **GitHub:** togliere il dominio in Settings → Pages, poi cancellare il repository
  (o renderlo privato: Pages si spegne, sull'account gratuito funziona solo con repository pubblici).
  L'IBAN cifrato resta illeggibile senza chiave, ma cancellare è la soluzione più pulita.
- [ ] **Locale:** cancellare `privato/` (chiave dell'IBAN) e, se non servono più, la cartella del progetto e `stats/`.
- [ ] **metodo-rl/progetti.md:** segnare il progetto come chiuso (o spostarlo in `personale/old`).

Fino ad allora, per restare fuori dagli obblighi GDPR: pubblicare solo dati vostri, mai dati o foto
di altri senza consenso (lista invitati, tavoli, galleria della festa); niente cookie, analytics o contenuti incorporati da terzi.
