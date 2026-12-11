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
  /* ---------- Date passate (archivio) ---------- */
  { date: "2025-03-01", city: "Acireale", country: "IT", venue: "Mistero Buffo - spazi di socialità creativa", tickets: null },
  { date: "2025-03-12", city: "Catania", country: "IT", venue: "Mono", tickets: null },
  { date: "2025-03-23", city: "Aci Bonaccorsi", country: "IT", venue: "Opera Commons", tickets: null },
  { date: "2025-05-01", city: "Siracusa", country: "IT", venue: "Sonica Siracusa Circolo Arci", tickets: null },
  { date: "2025-05-10", city: "Catania", country: "IT", venue: "Trame di Quartiere Cooperativa di Comunità", tickets: null },
  { date: "2025-05-16", city: "Catania", country: "IT", venue: "Mono", tickets: null },
  { date: "2025-06-22", city: "Catania", country: "IT", venue: "CGIL Catania", tickets: null },
  { date: "2025-06-27", city: "Enna", country: "IT", venue: "Sorseggio Music & Drink", tickets: null },
  { date: "2025-07-13", city: "Santa Maria di Licodia", country: "IT", venue: "Innesko Festival", tickets: null },
  { date: "2025-12-28", city: "Catania", country: "IT", venue: "S.E.M.U. (Scientific Ecologic Minds Union)", tickets: null },
  { date: "2026-03-07", city: "Catania", country: "IT", venue: "Palestra Lupo", tickets: null },
  { date: "2026-04-03", city: "Siracusa", country: "IT", venue: "Sonica Siracusa Circolo Arci", tickets: null },
  { date: "2026-05-22", city: "Palermo", country: "IT", venue: "Mind House", tickets: null },
  { date: "2026-07-03", city: "Quattromiglia", country: "IT", venue: "Black Velvet", tickets: null },
  { date: "2026-07-04", city: "Reggio Calabria", country: "IT", venue: "Interzone", tickets: null },
  { date: "2026-07-11", city: "Aci Sant'Antonio", country: "IT", venue: "Piazza Maggiore", tickets: null },
  { date: "2026-08-12", city: "Santa Elisabetta", country: "IT", venue: "Piazza San Carlo", tickets: null },
  { date: "2026-10-09", city: "Adrano", country: "IT", venue: "Casa Del Popolo", tickets: null },

  /* ---------- Date recenti e future ---------- */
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
    date: "2027-03-06",
    city: "Campobasso",
    country: "IT",
    venue: "Overground",
    tickets: null
  },
  {
    date: "2027-03-07",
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
