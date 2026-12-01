# Portafoglio digitale di Tania - Tenaly

Sito personale elegante e moderno, interamente in italiano, per presentare competenze e progetti.

## Sezioni

- **Inizio**: presentazione con titolo animato, sfera luminosa e nastro scorrevole
- **Competenze**: barre che si riempiono e percentuali che contano allo scorrimento
- **Progetti**: schede che si inclinano seguendo il puntatore (PinaLab e spazio per i prossimi lavori)

## File

- `index.html`: struttura e contenuti
- `stile.css`: grafica, colori e animazioni
- `script.js`: movimento e interazioni
- `favicon.svg`: icona della scheda del browser

## Come modificarlo

- **Competenze**: in `index.html`, ogni riga ha `--valore` (la percentuale) e `data-valore` (il numero mostrato). Cambiali entrambi.
- **Nuovo progetto**: copia una scheda dentro `griglia-progetti` e cambia titolo, testo ed etichette.
- **Colori**: sono tutti all'inizio di `stile.css`, nel blocco `:root`.

## Come metterlo online con GitHub Pages

1. Apri il repository su GitHub e vai in **Settings** (Impostazioni), poi in **Pages**.
2. In **Source** scegli il ramo `main` e la cartella `/ (root)`.
3. Salva: dopo circa un minuto il sito è raggiungibile all'indirizzo che GitHub mostra in alto.

## Accessibilità

Il sito rispetta le preferenze di movimento ridotto del dispositivo, si usa anche da tastiera e si adatta a telefono, tablet e computer.
