/* =====================================================================
   KŌHEI — DATE LIVE
   ---------------------------------------------------------------------
   Aggiungi una riga per ogni concerto. L'ordine non conta: il sito
   ordina da solo. Dal giorno dopo il concerto la data passa in
   automatico nell'archivio "Date passate".

   Campi:
     date     "AAAA-MM-GG"  (obbligatorio)
     city     città, es. "Catania"
     country  sigla paese, es. "IT"   (facoltativo)
     venue    locale
     tickets  link biglietti, oppure null se ingresso libero / non ancora
     info     link al locale, mostrato come "Info" se non ci sono biglietti (facoltativo)
     soldOut  true se esaurito        (facoltativo)
     note     testo breve, es. { it: "con [BAND]", en: "w/ [BAND]" } (facoltativo)

   ===================================================================== */

window.KOHEI_LIVE = [
  {
    date: "2026-11-07",
    city: "Palermo",
    country: "IT",
    venue: "Punk Funk",
    tickets: null,       // inserire il link quando disponibile
    info: "https://www.instagram.com/punkfunkpa/"
  },
  {
    date: "2026-11-08",
    city: "Siracusa",
    country: "IT",
    venue: "Taverna Il Covo",
    tickets: null,
    info: "https://www.instagram.com/ilcovosocialclub/"
  },
  {
    date: "2027-01-30",
    city: "Polistena",
    country: "IT",
    venue: "Pulp",
    tickets: null,
    info: "https://www.instagram.com/pulp_musicclub/"
  },
  {
    date: "2027-02-12",
    city: "Catania",
    country: "IT",
    venue: "Zō",
    tickets: null,
    note: { it: "Release party · in apertura a MADMADMAD", en: "Release party · opening for MADMADMAD" }
  },
  {
    date: "2027-03-13",
    city: "Campobasso",
    country: "IT",
    venue: "Overground",
    tickets: null
  },
  {
    date: "2027-03-14",
    city: "Benevento",
    country: "IT",
    venue: "Kindergarten",
    tickets: null
  }

  /* Esempio per aggiungere un'altra data (togli i commenti e la virgola va prima):
  ,{
    date: "2026-11-21",
    city: "Catania",
    country: "IT",
    venue: "Nome locale",
    tickets: "https://…"
  }
  */
];
