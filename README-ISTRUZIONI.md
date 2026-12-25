# Portfolio Riccardo Oscar Marchesini

Sito statico HTML, CSS e JavaScript, con Guestbook su Firebase.

## Contenuto
- `index.html`: homepage con La fiducia, senza testo aggiuntivo.
- `opere.html`: galleria asimmetrica e lightbox.
- `pensiero.html`: testo concordato e La montagna dorata.
- `riccardo.html`: biografia, mostre, attività e pubblicazioni.
- `guestbook.html`: Guestbook pubblico con consenso obbligatorio e moderazione.
- `privacy.html`: informativa privacy.
- `admin.html`: area privata di moderazione.
- `css/style.css`: stile e responsive.
- `js/`: script per galleria, lightbox e Firebase.
- `images/`: logo, foto e opere ottimizzate in WebP.
- `firebase/firestore.rules`: regole Firestore da pubblicare.

## Prima di pubblicare
1. Apri `firebase/firestore.rules` e sostituisci `INSERISCI_UID_MODERATORE` con l'UID dell'account moderatore Firebase Authentication.
2. Pubblica queste regole in Firebase Console > Firestore Database > Regole. Le regole attuali del progetto vanno sostituite integralmente.
3. Controlla che la località del database Firestore sia `europe-west8`.
4. Verifica che il moderatore creato in Firebase Authentication sia l'unico account abilitato all'accesso. Non attivare registrazione pubblica.
5. Crea in Firestore l'indice composito richiesto se la console lo segnala per le query `stato` + `data`.
6. Prova invio, moderazione, pubblicazione, eliminazione e revoca/rimozione di un messaggio prima del lancio.

## Nota importante sul Guestbook
La configurazione Firebase web è inclusa in `js/firebase.js`. La chiave API web è visibile nel browser per progettazione e non è una password amministrativa. La protezione dipende dalle regole Firestore e dall'autenticazione. Non inserire password o chiavi private nel sito.

Le regole fornite sono una base da testare con il simulatore Firestore e con prove reali prima di pubblicare. In particolare, la query pubblica legge esclusivamente documenti con `stato == "approved"`. Le regole non sostituiscono un controllo di sicurezza completo.

Il Guestbook usa Firebase Spark; non attivare Blaze o collegare un account di fatturazione senza una decisione esplicita. Le quote Spark non sono illimitate e il servizio può essere limitato al raggiungimento dei limiti.

## Aggiornare le opere
Aggiungi il file immagine ottimizzato in `images/opere/` e inserisci una voce nell'array `window.ARTWORKS` in `js/artworks.js` con:
- `file`: percorso relativo dell'immagine;
- `title`: titolo dell'opera (stringa vuota per l'opera senza titolo);
- `show`: nome della mostra;
- `alt`: descrizione alternativa sintetica.

Per le opere della mostra attuale, `show` è `GOCCE DI PUREZZA`. Le tre opere `Le rose` hanno file distinti e titolo identico.

## Pubblicazione su GitHub Pages
1. Crea un repository GitHub, ad esempio `portfolio-riccardo`.
2. Carica il contenuto di questa cartella nella radice del repository (non caricare la cartella contenitore come sottocartella).
3. In Settings > Pages scegli Deploy from a branch, branch `main`, folder `/ (root)`.
4. Attendi il link GitHub Pages e verifica tutte le pagine.
5. Il collegamento del dominio personalizzato si configura successivamente in GitHub Pages e nel pannello DNS del registrar. Prima di modificare i DNS controlla se il dominio ospita email o altri servizi.

## Percorsi
Tutti i collegamenti e le immagini usano percorsi relativi, compatibili con GitHub Pages come sito di progetto e con un dominio personalizzato.

## Controlli svolti in generazione
- Verificata la presenza dei 30 file immagine nello ZIP.
- Convertite le fotografie in WebP senza ritaglio, mantenendo le proporzioni.
- Controllata la presenza delle pagine e degli script generati.
- Non è stato eseguito un test end-to-end con Firebase né una verifica online su GitHub Pages.
