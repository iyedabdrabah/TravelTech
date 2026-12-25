# TravelTech — AI-Powered Travel Assistant (PHP 7.4 / Symfony 5.4)

**A GraphQL travel backend combining a trip planner, destination recommendations, conversations, favorites, and an AI travel assistant.**

TravelTech is an academic full-stack project: a Symfony 5.4 / PHP 7.4 API built with Doctrine ORM, JWT authentication, and Overblog GraphQL, plus a small browser client (`public/app/`). The AI service is pluggable: Anthropic Messages API, a local OpenAI-compatible server (Ollama, LM Studio, llama.cpp, vLLM), or a deterministic mock provider that works without any API key.

> **Status:** Academic backend/API project — functional locally with the demo account and local database (PHP 7.4 / Symfony 5.4). Source code is published on GitHub at <https://github.com/iyedabdrabah/TravelTech>; not production-ready and not publicly deployed.

> **Important:** This code targets **PHP 7.4**, which reached end of life in 2022. PHP 7.4 / Symfony 5.4 is the original development environment of this academic project; it is kept as-is for reference. Upgrading PHP and dependencies is required before any public production deployment.

---

## Objective

Provide a clean GraphQL API for planning and managing trips:

- Authenticate users with JWT.
- Generate a multi-day trip plan from a country, number of days, budget, currency, interests, and optional starting point.
- Chat with a travel assistant while persisting conversation history per user.
- Recommend and search destinations and save favorites.
- Keep each user's trips, conversations, and favorites isolated, and validate AI output as untrusted JSON.

---

## Technologies

| Layer | Technology |
|---|---|
| Language | PHP `>=7.4` (original development environment; tested with PHP 7.4.0 CLI) |
| Framework | Symfony `5.4.*` LTS (no Symfony Flex) |
| API | Overblog GraphQL Bundle `^0.13` (`GET\|POST /graphql`) |
| Auth | LexikJWTAuthenticationBundle `^2.16` (RSA key pair, 24 h TTL) |
| ORM / database | Doctrine ORM `^2.14`, MySQL / MariaDB (`utf8mb4`) |
| CORS | NelmioCorsBundle `^2.2` |
| HTTP / AI | Symfony HttpClient `5.4.*`; Anthropic Messages API or OpenAI-compatible `/chat/completions`; MockAiClient fallback |
| Frontend demo | Static HTML/CSS/JS client in `public/app/` and `public/demo.html` |
| Quality | Composer validation, PHP syntax lint |

---

## Features

- **Accounts & auth:** `register`, `login`, `me`; bcrypt password hashing via Symfony's password hasher; JWT bearer tokens for protected operations.
- **AI travel assistant:** `sendMessage` creates or continues a conversation, stores messages, and sends travel-related questions to the configured AI provider; `conversations` / `conversation` retrieve history; `deleteConversation` removes a conversation.
- **Trip planner:** `createTripPlan` asks the AI for a structured JSON itinerary, validates and normalizes it (domain rules, size limits, days capped at 21), saves `Trip`, `Itinerary`, and `ItineraryDay` rows, and returns estimated total, budget status, and tips. `trips`, `trip`, `updateTrip` (status), and `deleteTrip` manage saved trips.
- **Destinations:** `destinations(search)` searches the seeded catalog; `recommendDestinations(input)` ranks destinations by interests, budget, and limit (AI or mock); `saveDestination` / `removeSavedDestination` / `savedDestinations` manage favorites.
- **Per-user data isolation:** trips, conversations, and saved destinations are filtered by the authenticated user.
- **Demo client:** `public/app/` is a browser UI for auth, chat, trip planning, trips, and destinations; `public/demo.html` is an additional standalone client.
- **Seed data:** `AppFixtures` creates a demo account (`demo@traveltech.tn` / `Demo1234!`) and destination catalog entries.
- **AI safety/validation:** AI responses are treated as untrusted; the service extracts/validates JSON, limits string lengths, clamps day counts to 21, and returns GraphQL user errors instead of leaking raw provider errors.

---

## Architecture overview

```text
public/
├── index.php          Symfony front controller (from public/)
├── app/               Demo browser client (HTML/CSS/JS)
└── demo.html          Standalone demo client
config/
├── routes.yaml        GET / -> HomeController redirect to /app/; GET|POST /graphql
├── services.yaml      binds AI_PROVIDER / AI_API_KEY / AI_MODEL / AI_BASE_URL;
│                      selects provider through AiClientFactory
├── graphql/types/     Query, Mutation, models, inputs (YAML schema)
├── packages/          doctrine, security, lexik_jwt, nelmio_cors, overblog_graphql, framework
└── jwt/               private.pem / public.pem (ignored by Git)
src/
├── Entity/            User, Destination, SavedDestination, Trip, Itinerary,
│                      ItineraryDay, ChatConversation, ChatMessage
├── GraphQL/Query/     UserQuery, TripQuery, ChatQuery, DestinationQuery
├── GraphQL/Mutation/  AuthMutation, TripMutation, ChatMutation, DestinationMutation
├── Service/
│   ├── CurrentUser.php            resolves the JWT-authenticated user
│   └── Ai/                        AiClientInterface, AiClientFactory,
│                                  AnthropicAiClient, OpenAiCompatibleAiClient,
│                                  MockAiClient, AiTravelService, AiException
├── DataFixtures/      AppFixtures.php
└── Controller/        HomeController.php (redirects to /app/)
docs/                  CONCEPTION.md (UML/Mermaid), examples.graphql, images/
```

### AI provider selection

`AiClientFactory` reads `AI_PROVIDER`:

| Value | Client | Notes |
|---|---|---|
| `anthropic` | `AnthropicAiClient` | Calls `https://api.anthropic.com/v1/messages`; requires `AI_API_KEY` and `AI_MODEL` |
| `local`, `ollama`, `openai` | `OpenAiCompatibleAiClient` | Calls `{AI_BASE_URL}/chat/completions`; `AI_API_KEY` is optional; useful for Ollama / LM Studio / llama.cpp / vLLM |
| `mock` or anything else | `MockAiClient` | Deterministic demo responses; no network or key required |

The local example: Ollama at `AI_BASE_URL=http://127.0.0.1:11434/v1`, `AI_MODEL=qwen2.5-coder:3b`, `AI_API_KEY=` empty. For Anthropic, use `AI_PROVIDER=anthropic` and set the API key and model.

---

## GraphQL API

**Endpoint:** `POST /graphql` (also accepts `GET`). Protected operations require `Authorization: Bearer <token>`.

| Type | Operations |
|---|---|
| Public mutation | `register`, `login` |
| Query | `me`, `trips`, `trip(id)`, `conversations`, `conversation(id)`, `destinations(search)`, `recommendDestinations(input)`, `savedDestinations` |
| Mutation | `createTripPlan(input)`, `updateTrip(id, input)`, `deleteTrip(id)`, `sendMessage(input)`, `deleteConversation(id)`, `saveDestination(destinationId)`, `removeSavedDestination(destinationId)` |

Full query examples: [`docs/examples.graphql`](docs/examples.graphql). Schema ownership: `config/graphql/types/*.yaml`; resolvers in `src/GraphQL/`.

### Example requests

**1. Log in and get a JWT (bash/curl):**

```bash
curl -s http://127.0.0.1:8000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"mutation { login(email: \"demo@traveltech.tn\", password: \"Demo1234!\") { token user { id email fullName } } }"}'
```

**2. Ask the assistant (replace `$TOKEN`):**

```bash
curl -s http://127.0.0.1:8000/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"query":"mutation { sendMessage(input: { message: \"Quel est le meilleur moment pour visiter la Turquie ?\" }) { content conversation { id } } }"}'
```

**3. Generate a trip plan:**

```bash
curl -s http://127.0.0.1:8000/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"query":"mutation { createTripPlan(input: { country: \"Turquie\", days: 7, budget: 1500, currency: \"EUR\", interests: [\"nature\", \"histoire\"] }) { id title estimatedTotal withinBudget tips itinerary { summary days { dayNumber title location estimatedCost } } } }"}'
```

**4. Query destinations:**

```bash
curl -s http://127.0.0.1:8000/graphql \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"query":"{ destinations(search: \"tur\") { id name country averageDailyCost tags } }"}'
```

On Windows PowerShell, use `Invoke-RestMethod` with a JSON body, or use the bundled client at `/demo.html` / `/app/` which builds the GraphQL requests for you.

### GraphQL operation examples (`.graphql` syntax)

```graphql
mutation Login {
  login(email: "demo@traveltech.tn", password: "Demo1234!") {
    token
    user { id email fullName }
  }
}

mutation Chat {
  sendMessage(input: { message: "Quel est le meilleur moment pour visiter la Turquie ?" }) {
    content
    conversation { id }
  }
}

mutation PlanTrip {
  createTripPlan(input: {
    country: "Turquie", days: 7, budget: 1500, currency: "EUR",
    interests: ["nature", "histoire"]
  }) {
    id title estimatedTotal withinBudget tips
    itinerary {
      summary
      days { dayNumber title location description activities estimatedCost }
    }
  }
}

query MyTrips {
  trips { id title country days budget estimatedTotal status }
}
```

---

## Security review

Performed before publishing the repository:

- **Published-tree and history check:** `.env`, `config/jwt/*.pem`, `var/`, and `vendor/` are ignored by `.gitignore` and were not committed. The initial publication history contains no real credentials or private keys.
- **Secrets and local configuration:** `.env` and `config/jwt/*.pem` must never be committed. `.env.example` contains placeholders only; no real API key, JWT passphrase, database password or private key is present in it.
- **Provider credentials:** AI keys are read from environment variables through `config/services.yaml`; no API key is hardcoded in the PHP clients or browser files.
- **Authentication and authorization:** only `register` and `login` are public. Every other GraphQL operation calls `CurrentUser::require()`, and trip/conversation/saved-destination operations check ownership against the authenticated user. JWT tokens use a local RSA key pair with a 24-hour TTL.
- **Inputs and database:** Doctrine ORM is used for database access; validation covers email, password length, trip days/currency/budget, message lengths and AI response sizes. AI output is treated as untrusted and validated before persistence.
- **CORS:** the default allowed-origin regex is restricted to localhost/127.0.0.1; update it deliberately for any deployment.
- **Known limitations / requirements before any public deployment:**
  - PHP 7.4 and the current dependency versions are end-of-life; plan an upgrade before exposing the app.
  - There is no rate limiting on `login` or AI endpoints.
  - The demo account (`demo@traveltech.tn` / `Demo1234!`) is seeded by `AppFixtures` and used by the demo client; it is not a secret, but remove or change it before any real deployment.
  - The browser demo clients store the JWT in `localStorage` (`public/app/app.js`, `public/demo.html`); that is simple for a local demo but needs an XSS/cookie strategy review for production.
  - `docker-compose.yml` is for local development only (empty MySQL root password).
  - The GraphQL endpoint accepts `GET` and `POST`; consider POST-only and query-depth/complexity limits in a hardened deployment.
  - No automated security tests or third-party security audit have been run; review dependency advisories as part of any upgrade.

---

## Screenshots

Genuine captures of the running application in French with the demo account, copied from the portfolio media set into [`docs/images/`](docs/images/):

| | |
|---|---|
| ![TravelTech app home](docs/images/traveltech-home.webp) **Application home** | ![Explore destinations](docs/images/traveltech-explore.webp) **Explore destinations** |
| ![Generate a trip plan](docs/images/traveltech-plan.webp) **Generated trip plan** | ![AI assistant](docs/images/traveltech-assistant.webp) **AI assistant conversation** |

### Live demo

**No public demo URL yet.** Run locally with the setup below and open <http://127.0.0.1:8000/> (redirects to `/app/`) or <http://127.0.0.1:8000/demo.html>.

---

## My contributions

TravelTech is my academic project. I worked on:

- Backend architecture: Symfony 5.4 application structure (without Flex), routes, services, security, CORS, and environment configuration.
- GraphQL schema (YAML types, queries, mutations, inputs) and resolvers for auth, trips, chat, destinations, and favorites.
- Doctrine entities and MySQL schema, fixtures/demo data, and per-user data filtering.
- JWT authentication flow with LexikJWTAuthenticationBundle and RSA key pair.
- AI integration layer: provider abstraction/factory, Anthropic client, local OpenAI-compatible client, mock client, prompt construction, JSON validation, and error handling.
- Browser demo client (`public/app/`, `public/demo.html`) and project documentation (`docs/CONCEPTION.md`, `docs/examples.graphql`).

---

## Getting started

### Prerequisites

- **PHP 7.4** with extensions: `pdo_mysql`, `intl`, `openssl`, `mbstring`, `curl`, `fileinfo`, `ctype`, `iconv`, `json` (verify with `php -m`).
- **Composer 2**.
- **MySQL / MariaDB** (XAMPP, WAMP, or Docker).
- A local AI server (optional; only for `AI_PROVIDER=local`) or an Anthropic API key (optional; only for `AI_PROVIDER=anthropic`).

### Install and configure

1. Copy `.env.example` to `.env` and fill in local values. **Never commit `.env` or `config/jwt/*.pem`.**
   - `APP_SECRET`: random string.
   - `DATABASE_URL`: point to your MySQL/MariaDB database, e.g. `mysql://root:your_password@127.0.0.1:3306/traveltech?serverVersion=mariadb-10.4.0&charset=utf8mb4`.
   - `JWT_SECRET_KEY` / `JWT_PUBLIC_KEY`: paths or values for the key pair; `JWT_PASSPHRASE`: passphrase used when generating the key pair.
   - `CORS_ALLOW_ORIGIN`: regex matching allowed origins (defaults to localhost/127.0.0.1).
   - AI settings: `AI_PROVIDER`, `AI_BASE_URL`, `AI_MODEL`, `AI_API_KEY` (see provider table above).
2. Install dependencies:

```powershell
composer install
```

3. Generate JWT keys (if `config/jwt/private.pem` and `public.pem` do not already exist):

```powershell
php bin/console lexik:jwt:generate-keypair
```

4. Create the database and schema, then load fixtures:

```powershell
php bin/console doctrine:database:create
php bin/console doctrine:schema:update --force
php bin/console doctrine:fixtures:load --no-interaction
```

5. Start the local server from the project folder:

```powershell
php -S 127.0.0.1:8000 -t public
```

6. Open <http://127.0.0.1:8000/> (redirects to `/app/`) or <http://127.0.0.1:8000/demo.html>.
   Demo account: `demo@traveltech.tn` / `Demo1234!`.

If your database password is empty on XAMPP, omit `:your_password` in `DATABASE_URL`. The example uses MariaDB 10.4; for MySQL 8 change `serverVersion=8.0`.

### Enabling a real AI provider

- **Local model (no API key):** run Ollama (or LM Studio/llama.cpp/vLLM), then set for example:

```dotenv
AI_PROVIDER=local
AI_BASE_URL=http://127.0.0.1:11434/v1
AI_MODEL=qwen2.5-coder:3b
AI_API_KEY=
```

- **Anthropic:** set `AI_PROVIDER=anthropic`, `AI_API_KEY=your_key`, and `AI_MODEL=<model name>`.
- **Demo/mock:** `AI_PROVIDER=mock` returns deterministic sample data without network access.

Check the active routes/schema:

```powershell
php bin/console debug:router
php bin/console graphql:dump-schema --format=graphql
```

---

## Known limitations

- **PHP 7.4 is EOL.** It is the original development environment of this academic project. Upgrade PHP, Symfony, and dependencies before public deployment.
- **No AI rate limiting per user.** Add throttling/quota before exposing the API publicly.
- **AI prices are estimates**, not real prices; the UI/prompts tell users to verify before booking.
- **No automated test suite** (no `tests/` directory). Local QA: `composer validate` passes; all 29 PHP files in `src/`, `config/`, and `public/` pass PHP 7.4 lint; HTTP smoke test verified `/` redirect, `/app/` and `/demo.html`, demo login, and JWT-protected GraphQL requests against the local demo database.
- **Published source, not deployed:** the source code is published on GitHub (<https://github.com/iyedabdrabah/TravelTech>), but no public deployment or demo URL exists. The initial publication history was checked to confirm that `.env`, `config/jwt/*.pem`, `var/`, and `vendor/` were not committed; keep those paths ignored.
- **AI provider calls:** the deterministic mock provider and local GraphQL flows were tested; live Anthropic or local-model calls were not exercised in QA.
- **Licence:** `composer.json` marks the project as `proprietary`; personal academic project.

---

## Links

- **Portfolio:** <https://iyedabdrabah.github.io/>
- **GitHub profile:** <https://github.com/iyedabdrabah>
- **LinkedIn:** <https://www.linkedin.com/in/iyed-abdrabbah>

Code and project documentation © Iyed Abedrabbou, unless otherwise stated.
