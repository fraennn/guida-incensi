# Scheda Struttura Dati - Guida agli Incensi

## 1. Descrizione della Sorgente Dati
I dati del catalogo incensi sono gestiti tramite un **Google Sheet pubblico esportato e letto in formato CSV** (o in alternativa tramite Supabase). 
Il dataset raccoglie le tipologie di incensi domestici, le loro note aromatiche, i benefici per il benessere e il momento consigliato della giornata.

- **Formato sorgente**: Google Sheet (Pubblicato sul Web come CSV)
- **Strumenti di parsing**: JavaScript `fetch()` / Papa Parse CDN

---

## 2. Entità e Campi (Schema della Tabella)

### Entità: `Incenso`
Ogni riga del dataset rappresenta un incenso, una resina o un legno aromatico.

| Campo (Header CSV) | Tipo di Dato | Obbligatorio | Descrizione ed Esempio |
| :--- | :--- | :--- | :--- |
| `id` | Stringa / ID | Sì | Identificativo univoco (es. `incenso-01`) |
| `nome` | Stringa | Sì | Nome comune dell'incenso (es. `Palo Santo`, `Sandalo`, `Salvia Bianca`) |
| `nome_botanico` | Stringa | No | Nome scientifico della pianta (es. `Bursera graveolens`) |
| `categoria` | Stringa | Sì | Categoria (es. `Resina`, `Legno`, `Erba`, `Bastoncino`) |
| `beneficio` | Stringa | Sì | Beneficio principale (es. `Relax`, `Concentrazione`, `Purificazione`, `Energia`) |
| `momento_giornata` | Stringa | Sì | Momento consigliato (es. `Mattino`, `Pomeriggio`, `Sera`, `Tutti`) |
| `note_olfattive` | Stringa | Sì | Profilo aromatico (es. `Legnoso, balsamico, dolce`) |
| `descrizione` | Stringa | Sì | Descrizione d'uso e consigli per l'ambiente domestico |
| `immagine_url` | URL Stringa | Sì | Link all'immagine illustrativa |
| `wiki_query` | Stringa | No | Chiave per interrogazione API Wikipedia (es. `Bursera_graveolens`) |

---

## 3. Diagramma della Struttura Dati (Mermaid)

```mermaid
erDiagram
    INCENSO {
        string id PK
        string nome
        string nome_botanico
        string categoria
        string beneficio
        string momento_giornata
        string note_olfattive
        string descrizione
        string immagine_url
        string wiki_query
    }
