# guida-incensi

**Sito pubblico:** `https://[tuonomeutente].github.io/atlante-incensi/`  
**Repository:** `https://github.com/[tuonomeutente]/atlante-incensi`

## 1. Tema
**Guida agli incensi** è una guida web informativa dedicata agli incensi naturali utilizzabili in casa (resine, bastoncini, coni e legni sacri), alle loro origini botaniche, ai benefici sulla salute e alle buone pratiche di combustione e aerazione degli ambienti.

## 2. A chi si rivolge il sito
Il sito si rivolge a chi è interessato al benessere domestico, alla meditazione, allo yoga o semplicemente a profumare gli spazi in modo naturale e consapevole, cercando una guida chiara e priva di gergo tecnico eccessivo.

**Cosa può fare chi visita il sito:**
* Scoprire l'origine e le caratteristiche degli incensi, comprendendo cosa sono e quali sono gli usi possibili.
* Esplorare le varie tipologie disponibili di incensi tramite il catalogo.
* Effettuare una ricerca mirata, filtrando il catalogo in base alle proprie preferenze ed esigenze (tipologia, beneficio o per caratteristiche aromatiche).
* Approfondire le singole varietà attraverso schede dedicate con dettagli su aroma, benefici, origine, utilizzo e momento della giornata consigliate.
* Consultare box informativo sulla pianta/resina da cui deriva tramite link.
* Verificare la finestra temporale della giornata in tempo reale, così da valutare l'incenso opportuno da utilizzare.
* Personalizzare ulteriormente la ricerca, compilando un breve quiz per scoprire l'incenso più adatto alle proprie abitudini, gusti personali ed attitudini.

* Leggere la guida pratica alla combustione sicura e alla scelta del bruciatore.

*(Il sito non è un e-commerce, non prevede login e non fornisce pareri medici o terapeutici.)*




## 3. Elenco delle pagine
* `index.html` — **Home Page:** presentazione del progetto, sezione con l'API in tempo reale sulla qualità dell'aria e anteprima dei percorsi consigliati.
* `catalogo.html` — **Catalogo:** archivio completo degli incensi generato dinamicamente dai dati esterni, con filtri interattivi e gestione dei quattro stati dell'interfaccia (caricamento, dati, nessun dato, errore)[cite: 10].
* `guida.html` — **Guida all'uso:** approfondimento su come bruciare in sicurezza resine, legni e bastoncini, scelta del braciere e corretta aerazione degli spazi.

## 4. Sorgente dei dati e aggiornamento
I contenuti del catalogo (`catalogo.html`) sono generati dinamicamente tramite JavaScript a partire da un **Foglio Google pubblicato sul web in formato CSV** (scelta che permette di aggiornare i dati senza modificare il codice del sito)[cite: 10].

* **Come si aggiornano:** l'autore modifica, aggiunge o rimuove righe direttamente nel Foglio Google collegato. Il sito legge il file CSV aggiornato in tempo reale a ogni caricamento della pagina.
* **Documentazione completa:** la descrizione delle entità, dei campi, delle relazioni e il diagramma Mermaid sono disponibili in [`dati/SCHEMA.md`](dati/SCHEMA.md)[cite: 10].

## 5. API esterna usata
Il sito integra **Open-Meteo Air Quality API** (gratuita, senza chiave di accesso e compatibile con GitHub Pages tramite CORS) per leggere in tempo reale la qualità dell'aria (indice europeo AQI e polveri sottili PM2.5) e mostrare un consiglio pratico sull'aerazione della stanza prima di accendere un incenso[cite: 10].
* **Gestione degli errori:** in caso di mancata risposta dell'API, viene mostrato un messaggio d'errore isolato esclusivamente all'interno del suo riquadro, senza bloccare il resto del sito[cite: 10].
* **Endpoint utilizzato:** `https://air-quality-api.open-meteo.com/v1/air-quality`
* *(Nota: la fonte e la licenza sono citate anche nella pagina, vicino ai dati[cite: 10].)*

## 6. Librerie da CDN e motivo della scelta
* **Papa Parse** (`https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.4.1/papaparse.min.js`) — Utilizzata per leggere e convertire in modo affidabile il file CSV proveniente da Google Fogli in oggetti JavaScript, gestendo correttamente virgole e caratteri speciali nei testi.

## 7. Strumenti AI usati
Per lo sviluppo del sito, la stesura della bozza del codice, la verifica dell'accessibilità e il debug sono stati utilizzati:
* **[Es. Gemini / Claude.ai / ChatGPT]** (indicare i modelli specifici utilizzati, es. *Gemini 2.5 Pro*, *Claude Sonnet*).

Il diario dettagliato di ogni sessione di lavoro con l'AI è documentato in [`progettazione/resoconto-ai.md`](progettazione/resoconto-ai.md)[cite: 10].

## 8. Fonti e licenze dei contenuti di altri
* **Dati API esterna:** [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) — Licenza [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
* **Caratteri tipografici (Google Fonts):** *Cormorant Garamond* e *Inter* — Licenza [SIL Open Font License (OFL)](https://scripts.sil.org/OFL).
* **Immagini:** fotografie reperite su [Unsplash](https://unsplash.com/) e [Pexels](https://www.pexels.com/) con licenza gratuita per uso non commerciale e commerciale (nessun dato personale reale di terzi)[cite: 10].
  * *[Aggiungi qui l'elenco sintetico delle foto usate, es: foto 1 di Nome Autore su Unsplash, foto 2 di Nome Autore su Pexels, ecc.]*

## 9. Documentazione del progetto
* [`progettazione/moodboard.pdf`](progettazione/moodboard.pdf) — scelte visive, palette colori, font e riferimenti stilistici[cite: 10].
* [`dati/SCHEMA.md`](dati/SCHEMA.md) — scheda dati e diagramma ER in Mermaid[cite: 10].
* [`progettazione/resoconto-ai.md`](progettazione/resoconto-ai.md) — resoconto delle sessioni di lavoro con l'AI[cite: 10].
