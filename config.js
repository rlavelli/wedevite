/* ==========================================================================
   CONFIGURAZIONE DEL SITO
   È l'unico file da modificare per cambiare testi, date, luoghi, foto e colori.

   Regole per non rompere nulla:
   - i testi vanno tra virgolette "..." ; se nel testo serve una virgoletta usa ’ o \"
   - dopo ogni voce c'è una virgola
   - le righe che iniziano con // sono note e non vengono lette
   - SEGNAPOSTO = testo di esempio da sostituire con quello vero
   ========================================================================== */

window.WEDDING = {

  /* --- Gli sposi ------------------------------------------------------- */
  coppia: {
    nome1: "Luisa",
    nome2: "Riccardo",
    iniziali: "L&R"          // usate nel piè di pagina
  },

  /* --- Data e ora ------------------------------------------------------ */
  // Formato data: AAAA-MM-GG    Formato ora: HH:MM (ora italiana)
  data: "2027-06-11",
  ora: "12:00",              // inizio della cerimonia
  arrivo: "11:00",           // da che ora sono attesi gli invitati (sotto la data nell'invito da stampare; "" per toglierlo)
  durataOre: 12,             // durata dell'evento nel calendario (.ics): fino a mezzanotte

  /* --- Copertina ------------------------------------------------------- */
  copertina: {
    frase: "Ci sposiamo!",
    // Foto: percorso senza "-800.webp"; le larghezze sono quelle create da tools/ottimizza-foto.py
    // Foto DSC02044 (variante Luce): intera in verticale su telefono, ritaglio 3:2 su computer
    fotoVerticale:   { src: "assets/img/luce-verticale",   larghezze: [800, 1200, 1800] },  // smartphone
    fotoOrizzontale: { src: "assets/img/luce-orizzontale", larghezze: [1200, 1920, 2560] }, // tablet e computer
    alt: "Il lago Moraine al tramonto, con le cime illuminate che si riflettono nell'acqua turchese"
  },

  /* --- Il nostro matrimonio (messaggio agli invitati) ------------------ */
  intro: {
    titolo: "Una nuova avventura!",
    // Ogni elemento è un paragrafo. Il saluto "Cari parenti e amici" è la riga piccola sopra il titolo, in index.html.
    paragrafi: [
      "Insieme abbiamo esplorato luoghi meravigliosi, raggiunto mete inaspettate e percorso sentieri verso panorami mozzafiato.",
      "Ora ci aspetta un’avventura speciale: il nostro matrimonio!",
      "Non vediamo l’ora di festeggiare insieme!"
    ],
    firma: "Luisa e Riccardo",
    foto: { src: "assets/img/luce-ritratto", larghezze: [600, 1200] },   // DSC02044 ritagliata 4:5
    alt: "Le cime illuminate dal tramonto si riflettono nel lago turchese, tra i pini"
  },

  /* --- Conto alla rovescia --------------------------------------------- */
  countdown: {
    titolo: "Manca poco",
    messaggioDopo: "Ci siamo sposati! Grazie di cuore a chi ha condiviso con noi questa giornata."
  },

  /* --- Luoghi ---------------------------------------------------------- */
  // Un elemento per ogni luogo. Se cerimonia e ricevimento sono nello stesso posto, basta un elemento.
  // mapsLink: lascia "" per generarlo dall'indirizzo, oppure incolla il link "Condividi" di Google Maps.
  // foto: lascia null se non c'è una foto del luogo, altrimenti { src: "...", larghezze: [800, 1600] }.
  luoghi: [
    {
      etichetta: "Cerimonia e ricevimento",
      nome: "Trattoria Il Portico",
      indirizzo: "Via Luciano Manara, Monticello Brianza (LC)",
      orari: [
        { ora: "11:00", cosa: "Arrivo degli invitati" },
        { ora: "12:00", cosa: "Cerimonia" },
        { ora: "13:00", cosa: "Ricevimento" }
      ],
      mapsLink: "",
      // parcheggio per gli ospiti: una riga sotto il luogo, con il link al punto su Google Maps (null per toglierlo)
      parcheggio: { testo: "Parcheggio per gli ospiti", mapsLink: "https://maps.app.goo.gl/WdN7uuer4MHqWGvVA" },
      foto: null,
      alt: ""
    }
  ],

  /* --- Programma della giornata ---------------------------------------- */
  programma: {
    attivo: true,
    titolo: "Il programma",
    tappe: [
      { ora: "12:00", titolo: "Cerimonia",                testo: "Il nostro sì. Vi aspettiamo dalle 11." },
      { ora: "13:00", titolo: "Aperitivo",                testo: "Un brindisi all'aperto." },
      { ora: "14:30", titolo: "Pranzo",                   testo: "A tavola tutti insieme." },
      { ora: "20:00", titolo: "Taglio della torta e festa", testo: "Si balla!" }
    ]
  },

  /* --- Informazioni utili ---------------------------------------------- */
  // icona: parcheggio | strada | hotel | abito | info
  // Sezione tolta (attivo: false): il parcheggio ora è nella scheda del luogo.
  info: {
    attivo: false,
    titolo: "Informazioni utili",
    // SEGNAPOSTO
    voci: [
      { icona: "parcheggio", titolo: "Parcheggio",    testo: "Parcheggio per gli ospiti vicino alla trattoria." },
      { icona: "strada",     titolo: "Come arrivare", testo: "Indicazioni stradali e mezzi pubblici: da completare." },
      { icona: "hotel",      titolo: "Dove dormire",  testo: "Vi segnaleremo alcune strutture nei dintorni." },
      { icona: "abito",      titolo: "Dress code",    testo: "Elegante ma comodo." }
    ]
  },

  /* --- Conferma della presenza ----------------------------------------- */
  // Nessun modulo online: il pulsante apre WhatsApp con un messaggio già scritto.
  // numero: con prefisso internazionale, solo cifre (es. "393331234567").
  // Se il numero è vuoto, l'invitato sceglie da WhatsApp a chi mandarlo.
  rsvp: {
    attivo: true,
    titolo: "Ci sarete?",
    scadenza: "2027-05-01",
    testo: "Fateci sapere se ci sarete, segnalando eventuali allergie o intolleranze alimentari.",
    contatti: [
      { nome: "Luisa",    numero: "" },  // SEGNAPOSTO
      { nome: "Riccardo", numero: "" }   // SEGNAPOSTO
    ],
    messaggio: "Ciao! Vi rispondo per il matrimonio.\nCi saremo: sì / no\nNomi: \nPersone: \nAllergie o intolleranze: "
  },

  /* --- Regalo di nozze ------------------------------------------------- */
  regalo: {
    attivo: true,
    titolo: "Un pensiero",
    testo: "La vostra presenza sarà il regalo più bello ma, se lo desiderate, potete contribuire alla nostra prossima avventura.",
    // Intestazione come sul conto (la banca di chi paga controlla che il nome corrisponda all'IBAN)
    intestatario: "Lavelli Riccardo e Carminati Luisa",
    // IBAN in chiaro (scelta del 5/12/2026): si vede sul sito, senza link speciali. Gli spazi aiutano a leggerlo,
    // il pulsante "Copia IBAN" li toglie. Vuoto = sezione regalo nascosta.
    iban: "IT51 T030 1503 2000 0000 3866 364",
    banca: "Fineco",
    causale: "Regalo di nozze Luisa e Riccardo",
    causaleNota: "aggiungete i vostri nomi, così sapremo chi ringraziare",   // riga piccola sotto la causale ("" per toglierla)

    // Il prossimo viaggio: carosello di foto sopra l'IBAN (sito principale; le altre varianti non lo mostrano).
    // Foto create con tools/ottimizza-foto.py. rapporto = larghezza / altezza della foto;
    // posizione = parte della foto che resta visibile quando la cornice la taglia ("orizzontale verticale").
    viaggio: {
      attivo: true,
      etichetta: "Prossima tappa",
      meta: "Alaska",
      testo: "Fiordi, ghiacciai, orsi e balene: il viaggio che sogniamo da anni. Se vi va, aiutateci a raggiungerlo.",
      foto: [
        { src: "assets/img/alaska-orso",            larghezze: [640, 1280, 1920], rapporto: 1.5,  posizione: "47% 50%", didascalia: "Un orso bruno sulla riva",          alt: "Un orso bruno cammina nell'acqua bassa, davanti a montagne innevate e a un bosco di abeti" },
        { src: "assets/img/alaska-orca",            larghezze: [640, 1280, 1920], rapporto: 1.25, posizione: "40% 50%", didascalia: "Un'orca davanti alla foresta",      alt: "La pinna alta di un'orca che nuota in superficie, davanti a una foresta di abeti" },
        { src: "assets/img/alaska-alce-autunno",    larghezze: [640, 1280],       rapporto: 0.75, posizione: "50% 60%", didascalia: "Un alce tra i colori dell'autunno", alt: "Un alce maschio in una piana di arbusti gialli e arancioni, con le montagne nella nebbia" },
        { src: "assets/img/alaska-megattera-salto", larghezze: [640, 1280, 1920], rapporto: 1.33, posizione: "45% 50%", didascalia: "Una megattera che salta",           alt: "Una megattera esce dall'acqua con un salto, davanti a colline boscose e montagne innevate" },
        { src: "assets/img/alaska-orsi",            larghezze: [640, 1280, 1920], rapporto: 1.5,  posizione: "58% 50%", didascalia: "Mamma orsa e il suo cucciolo",      alt: "Un'orsa e il suo cucciolo attraversano un fiume, tra montagne e boschi in autunno" },
        { src: "assets/img/alaska-alce-fiori",      larghezze: [640, 1280],       rapporto: 0.67, posizione: "50% 55%", didascalia: "Un alce tra i fiori di epilobio",   alt: "Un alce maschio spunta da un prato di fiori rosa, con un abete e la collina alle spalle" },
        { src: "assets/img/alaska-megattera-coda",  larghezze: [640, 1280],       rapporto: 0.77, posizione: "50% 70%", didascalia: "La coda di una megattera",          alt: "La coda di una megattera si alza dal mare, davanti a una montagna innevata" },
        { src: "assets/img/alaska-fiordi",          larghezze: [640, 1280, 1920], rapporto: 2.06, posizione: "52% 50%", didascalia: "I fiordi di Kenai",                 alt: "Faraglioni coperti di abeti in un fiordo dall'acqua verde, sotto un cielo di nuvole" }
      ]
    }
  },

  /* --- Piè di pagina e condivisione ------------------------------------ */
  footer: {
    grazie: "Grazie di far parte della nostra storia."
  },
  condivisione: {
    testo: "Luisa e Riccardo si sposano! Ecco l'invito:"
  },

  /* --- Colori ---------------------------------------------------------- */
  tema: {
    fondo:    "#F8F5EF",   // avorio
    fondoAlt: "#FFFDF9",   // bianco caldo
    accento:  "#1F5F63",   // petrolio (titoli, pulsanti)
    salvia:   "#9AAE9C",   // linee e dettagli
    oro:      "#B89B5E",   // filetti e numeri
    testo:    "#4A4A48"    // grigio caldo, mai il nero
  }
};
