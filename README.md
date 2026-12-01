# Portafoglio digitale di Tania

Sito personale elegante e moderno, interamente in italiano, in bianco e nero con qualche tocco di viola e rosa.

## Sezioni

- **Inizio**: presentazione con titolo animato, sfera luminosa e nastro scorrevole
- **Progetti**: schede che si inclinano seguendo il puntatore (PinaLab e Switch da scrivania)
- **Competenze**: barre che si riempiono e percentuali che contano allo scorrimento, su fondo bianco

## File

- `index.html`: struttura e contenuti
- `stile.css`: grafica, colori e animazioni
- `script.js`: movimento e interazioni
- `favicon.svg`: icona della scheda del browser
- `pina-lab.png`: immagine del progetto PinaLab
- `switch-scrivania.svg`: illustrazione del progetto Switch da scrivania

## Come modificarlo

- **Nuovo progetto**: copia un blocco `ingresso` dentro `griglia-progetti`, metti la tua immagine in `copertina` e cambia titolo, testo ed etichette.
- **Competenze**: ogni riga ha `--valore` (la percentuale) e `data-valore` (il numero mostrato). Cambiali entrambi.
- **Colori**: sono tutti all'inizio di `stile.css`, nel blocco `:root`.

## Come metterlo online con GitHub Pages

1. Apri il repository su GitHub e vai in **Settings** (Impostazioni), poi in **Pages**.
2. In **Source** scegli il ramo `main` e la cartella `/ (root)`.
3. Salva: dopo circa un minuto il sito è raggiungibile all'indirizzo che GitHub mostra in alto.

## Accessibilità

Il sito rispetta le preferenze di movimento ridotto del dispositivo, si usa anche da tastiera e si adatta a telefono, tablet e computer.
