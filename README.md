# Bancarella

### An independent art storefront, built for Bitcoin and Nostr.

[English](#english) · [Italiano](#italiano)

---

<a id="english"></a>

## English

Bancarella is an independent, self-hosted storefront for original artworks, developed and customized by **IsolabellArt**.

It brings together an artist's catalogue, a considered shopping experience, Bitcoin payments and Nostr integration — with a simple principle: **the artwork comes first**.

The project originates from [MaviLabArt/BoltCanvas](https://github.com/MaviLabArt/BoltCanvas). Bancarella preserves that upstream origin while developing its own identity and customizations for IsolabellArt.

**Repository:** [github.com/isolabellart/Bancarella](https://github.com/isolabellart/Bancarella)

### The idea

Bancarella is made for independent artists who want to present and sell original works directly, without depending on conventional marketplaces.

Its guiding principles are:

- A curated catalogue where artworks remain the focus.
- A clean, responsive storefront.
- Prices expressed in satoshis.
- Bitcoin payment integrations for Lightning and on-chain workflows, according to the selected provider.
- Optional Nostr identity and social features.
- Self-hosted infrastructure and control over store data.

### Features

#### Storefront and catalogue

- Responsive artwork catalogue and individual product pages.
- Artwork images, descriptions and prices.
- Shopping cart and checkout.
- Product availability and order management.
- Configurable shipping options.
- Image processing and optimized image delivery.

#### Bitcoin payments

Bancarella includes configurable integrations for:

- **Blink**
- **LND**
- **BTCPay Server**

The available payment methods and on-chain capabilities depend on the selected provider and its configuration. The application supports Lightning payment flows and on-chain payment flows where supported by the configured integration.

Prices are handled in satoshis.

#### Nostr integration

Nostr features are optional and can be configured by the store operator. The codebase includes Nostr authentication and relay configuration, as well as public product comments signed by visitors through a supported browser signer. Publishing is subject to the application's authorization checks.

#### Administration

The administration area is available at `/admin` and includes:

- Product management, including multiple product images.
- Order management and order-status updates.
- Store content and settings.
- Shipping and payment configuration.
- Optional email and ntfy notifications.
- Configurable visual themes.

### Technology

| Area | Technology |
|---|---|
| Frontend | React 19 |
| Build tool | Vite 7 |
| Styling | Tailwind CSS |
| Backend | Node.js and Express 5 |
| Database | SQLite with better-sqlite3 |
| Nostr | nostr-tools |
| Image processing | Sharp |
| Tests | Vitest |

### Self-hosting

Bancarella is designed to run on infrastructure controlled by the store owner.

You need Node.js and the credentials for the payment provider you intend to use. Optional integrations include Nostr, SMTP/IMAP and ntfy.

#### 1. Install dependencies

From the repository root:

```bash
cd server
npm install
cd ../client
npm install
```

#### 2. Build the frontend

From the `client/` directory:

```bash
npm run build
```

This creates the production frontend in `client/dist/`.

#### 3. Configure the server

From the repository root:

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and set the values required by your installation, including the administrator/session secrets, database path and payment-provider settings. Configure optional integrations only when you intend to use them.

**Never commit `.env` files, private keys, API tokens, macaroons or payment credentials.**

#### 4. Start the server

From `server/`:

```bash
npm start
```

The server serves the built frontend and exposes the API on the configured `PORT` (the example configuration uses port `8080`).

For production, place the application behind HTTPS using a properly configured reverse proxy and run the Node.js process under a process manager such as PM2 or systemd. Review the environment configuration and security settings before exposing the service publicly.

#### 5. Initial store setup

Open `/admin` on your configured domain and sign in using the administrator PIN configured in the environment. Complete the store profile, artwork catalogue, shipping and payment settings before accepting orders.

### Development status

The default `main` branch is the reference for the version currently published as the repository's default branch. Other branches may contain work in progress that has not yet been integrated into `main`.

A feature should be considered part of the published version only after it has been integrated and validated. Configuration options and provider capabilities can differ between installations.

### Security and backups

- Keep credentials and private keys outside version control.
- Use strong, unique administrator and session secrets.
- Serve the store over HTTPS.
- Restrict and protect administrative access.
- Back up the SQLite database and persistent artwork data regularly.
- Test backup restoration procedures.

### Origins and credits

Bancarella is derived from [MaviLabArt/BoltCanvas](https://github.com/MaviLabArt/BoltCanvas). The IsolabellArt project builds on that foundation with its own development direction, storefront identity and integrations.

### License

No license file is currently present in this repository. The applicable license and upstream obligations must be clarified before redistribution. Do not assume that this repository is independently licensed under MIT.

---

<a id="italiano"></a>

## Italiano

Bancarella è un negozio online indipendente e auto-ospitato per opere d'arte originali, sviluppato e personalizzato da **IsolabellArt**.

Unisce il catalogo di un artista, un'esperienza d'acquisto essenziale, i pagamenti Bitcoin e l'integrazione con Nostr, seguendo un principio semplice: **al centro ci sono le opere**.

Il progetto nasce da [MaviLabArt/BoltCanvas](https://github.com/MaviLabArt/BoltCanvas). Bancarella ne conserva le origini upstream, sviluppando al tempo stesso una propria identità e personalizzazioni per IsolabellArt.

**Repository:** [github.com/isolabellart/Bancarella](https://github.com/isolabellart/Bancarella)

### L'idea

Bancarella è pensato per artisti indipendenti che desiderano presentare e vendere direttamente le proprie opere originali, senza dipendere dai marketplace tradizionali.

I principi guida sono:

- Un catalogo curato, nel quale le opere restano protagoniste.
- Uno storefront pulito e responsive.
- Prezzi espressi in satoshi.
- Integrazioni di pagamento Bitcoin per flussi Lightning e on-chain, secondo il provider selezionato.
- Identità e funzionalità social Nostr facoltative.
- Infrastruttura auto-ospitata e controllo sui dati del negozio.

### Funzionalità

#### Negozio e catalogo

- Catalogo responsive e pagine dedicate alle singole opere.
- Immagini, descrizioni e prezzi.
- Carrello e checkout.
- Gestione della disponibilità dei prodotti e degli ordini.
- Opzioni di spedizione configurabili.
- Elaborazione delle immagini e distribuzione ottimizzata.

#### Pagamenti Bitcoin

Bancarella include integrazioni configurabili per:

- **Blink**
- **LND**
- **BTCPay Server**

I metodi di pagamento disponibili e le funzionalità on-chain dipendono dal provider selezionato e dalla relativa configurazione. L'applicazione supporta flussi di pagamento Lightning e flussi on-chain laddove previsti dall'integrazione configurata.

I prezzi sono gestiti in satoshi.

#### Integrazione Nostr

Le funzionalità Nostr sono facoltative e possono essere configurate dal gestore del negozio. Il codice include l'autenticazione Nostr e la configurazione dei relay, oltre ai commenti pubblici sui prodotti firmati dai visitatori tramite un signer browser supportato. La pubblicazione è soggetta ai controlli di autorizzazione dell'applicazione.

#### Amministrazione

L'area amministrativa è disponibile all'indirizzo `/admin` e comprende:

- Gestione dei prodotti, incluse più immagini per prodotto.
- Gestione degli ordini e aggiornamento dei relativi stati.
- Contenuti e impostazioni del negozio.
- Configurazione di spedizioni e pagamenti.
- Notifiche facoltative via email e ntfy.
- Temi grafici configurabili.

### Tecnologie

| Area | Tecnologia |
|---|---|
| Frontend | React 19 |
| Build tool | Vite 7 |
| Stili | Tailwind CSS |
| Backend | Node.js ed Express 5 |
| Database | SQLite con better-sqlite3 |
| Nostr | nostr-tools |
| Elaborazione immagini | Sharp |
| Test | Vitest |

### Installazione e hosting autonomo

Bancarella è progettato per funzionare su un'infrastruttura controllata dal proprietario del negozio.

Sono necessari Node.js e le credenziali del provider di pagamento che si intende utilizzare. Tra le integrazioni facoltative ci sono Nostr, SMTP/IMAP e ntfy.

#### 1. Installare le dipendenze

Dalla cartella principale del repository:

```bash
cd server
npm install
cd ../client
npm install
```

#### 2. Compilare il frontend

Dalla cartella `client/`:

```bash
npm run build
```

Il comando crea il frontend di produzione in `client/dist/`.

#### 3. Configurare il server

Dalla cartella principale del repository:

```bash
cd server
cp .env.example .env
```

Modificare `server/.env` inserendo i valori richiesti dalla propria installazione, inclusi i segreti amministrativi e di sessione, il percorso del database e le impostazioni del provider di pagamento. Configurare le integrazioni facoltative soltanto se si desidera utilizzarle.

**Non inserire mai nel repository file `.env`, chiavi private, token API, macaroon o credenziali di pagamento.**

#### 4. Avviare il server

Dalla cartella `server/`:

```bash
npm start
```

Il server distribuisce il frontend compilato ed espone le API sulla porta indicata da `PORT` (la configurazione di esempio utilizza la porta `8080`).

In produzione, collocare l'applicazione dietro HTTPS tramite un reverse proxy configurato correttamente e avviare il processo Node.js con un process manager come PM2 o systemd. Prima di rendere pubblico il servizio, verificare la configurazione delle variabili d'ambiente e le impostazioni di sicurezza.

#### 5. Configurazione iniziale del negozio

Aprire `/admin` sul dominio configurato e accedere con il PIN amministrativo impostato nell'ambiente. Completare il profilo del negozio, il catalogo delle opere, le spedizioni e le impostazioni di pagamento prima di accettare ordini.

### Stato dello sviluppo

Il branch predefinito `main` è il riferimento per la versione attualmente pubblicata come branch principale del repository. Altri branch possono contenere lavori in corso non ancora integrati in `main`.

Una funzionalità va considerata parte della versione pubblicata soltanto dopo essere stata integrata e verificata. Le opzioni di configurazione e le capacità dei provider possono variare da un'installazione all'altra.

### Sicurezza e backup

- Conservare credenziali e chiavi private fuori dal controllo versione.
- Utilizzare segreti amministrativi e di sessione robusti e univoci.
- Servire il negozio tramite HTTPS.
- Limitare e proteggere l'accesso amministrativo.
- Eseguire regolarmente il backup del database SQLite e dei dati persistenti delle opere.
- Verificare periodicamente le procedure di ripristino dei backup.

### Origini e crediti

Bancarella deriva da [MaviLabArt/BoltCanvas](https://github.com/MaviLabArt/BoltCanvas). Il progetto IsolabellArt sviluppa quella base secondo una propria direzione, identità dello storefront e integrazioni.

### Licenza

Al momento in questo repository non è presente un file di licenza. La licenza applicabile e gli obblighi derivanti dal progetto upstream devono essere chiariti prima di ridistribuire il software. Non si deve presumere che questo repository abbia una licenza MIT autonoma.

---

**Bancarella — Original art. Bitcoin. Independence.**

**Bancarella — Arte originale. Bitcoin. Indipendenza.**
