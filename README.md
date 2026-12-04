# Portafoglio digitale di Tania Giacoia

Sito personale interamente in italiano, ricreato dalla bozza Figma: sfondo chiaro, nero, carte bianche e schede granata, con animazioni.

## Sezioni

- **Inizio**: titolo che sale lettera per lettera, pulsante magnetico e forme morbide che fluttuano
- **Lavori** (progetti): schede granata che si inclinano seguendo il puntatore; la scheda PinaLab porta al sito https://pinalab.altervista.org/
- **Competenze**: carte con l'icona di ogni linguaggio e "per cosa lo uso" (HTML-CSS, C/C++, Python, Java, Arduino)
- **Contatti**: piede nero con "SCRIVIMI" e l'email

## Animazioni

- Menu con una sagoma nera che scivola sulla voce attiva o sotto il puntatore
- Barra di avanzamento rosa in alto e bagliore che segue il cursore
- Comparsa delle sezioni allo scorrimento (titoli, schede, carte che si girano)
- Carte delle competenze che si sollevano, con l'icona che ruota
- Il rispetto delle preferenze di movimento ridotto del dispositivo

## File

- `index.html`: struttura e contenuti
- `stile.css`: grafica, colori e animazioni
- `script.js`: movimento e interazioni
- `logo.svg`: logo con la scritta "Tania" (nella testata)
- `icona.svg` e `favicon.svg`: icona GT (anche nella scheda del browser)
- `pina-lab.png`: schermata della home di PinaLab
- `switch-scrivania.svg`: illustrazione del progetto Switch da scrivania

## Come modificarlo

- **Nuovo progetto**: copia un blocco `ingresso` dentro `griglia-progetti`, cambia immagine, titolo e testo; per ogni blocco aumenta `--n` di uno. Per renderlo cliccabile copia il titolo con `scheda-link` e la riga `visita` dalla scheda PinaLab.
- **Nuova competenza**: copia un blocco `carta-ingresso` dentro `competenze`, cambia icona, nome e testo; aumenta `--n` di uno.
- **Colori**: sono tutti all'inizio di `stile.css`, nel blocco `:root`.

## Come metterlo online con GitHub Pages

1. Apri il repository su GitHub e vai in **Settings** (Impostazioni), poi in **Pages**.
2. In **Source** scegli il ramo `main` e la cartella `/ (root)`.
3. Salva: dopo circa un minuto il sito è raggiungibile all'indirizzo che GitHub mostra in alto.
