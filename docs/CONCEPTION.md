# TravelTech – Conception

## 1. Acteurs et cas d'utilisation

```mermaid
flowchart LR
    V([Visiteur]) --> UC1[S'inscrire]
    V --> UC2[Se connecter]
    U([Utilisateur connecté]) --> UC3[Discuter avec le chatbot IA]
    U --> UC4[Générer un programme de voyage]
    U --> UC5[Obtenir des recommandations de destinations]
    U --> UC6[Gérer mes voyages : consulter, modifier le statut, supprimer]
    U --> UC7[Sauvegarder des destinations favorites]
    UC3 & UC4 & UC5 --> IA([API IA / LLM])
```

## 2. Diagramme de classes

```mermaid
classDiagram
    class User { id; email; fullName; password; roles; createdAt }
    class Destination { id; name; country; description; bestSeason; averageDailyCost; tags }
    class SavedDestination { id; savedAt }
    class Trip { id; title; country; days; budget; currency; interests; estimatedTotal; tips; status; createdAt }
    class Itinerary { id; summary }
    class ItineraryDay { id; dayNumber; title; location; description; activities; estimatedCost }
    class ChatConversation { id; title; createdAt }
    class ChatMessage { id; role; content; createdAt }

    User "1" --> "*" Trip
    User "1" --> "*" ChatConversation
    User "1" --> "*" SavedDestination
    Destination "1" --> "*" SavedDestination
    Trip "1" --> "0..1" Itinerary
    Itinerary "1" --> "*" ItineraryDay
    ChatConversation "1" --> "*" ChatMessage
```

## 3. Architecture

```
Client (React / demo.html)
        │  GraphQL (POST /graphql + JWT)
        ▼
Symfony 7 ── Firewall JWT (lexik)
   │  Résolveurs GraphQL (overblog) : Auth / Trip / Chat / Destination
   │  AiTravelService : prompts, appel IA, validation du JSON, sauvegarde
   │      └─ AiClientInterface ── AnthropicAiClient | MockAiClient (AI_PROVIDER)
   ▼
Doctrine ORM ── MySQL
```

## 4. Flux « générer un programme »

1. Le client envoie la mutation `createTripPlan` avec pays, nombre de jours, budget, centres d'intérêt.
2. Le résolveur vérifie l'utilisateur (JWT) et appelle `AiTravelService::planTrip`.
3. Les entrées sont validées (jours 1–21, budget > 0, devise ISO).
4. Le service envoie un prompt à l'IA qui doit répondre en JSON strict.
5. Le JSON est extrait, validé (nombre de jours, types, longueurs) puis converti en `Trip` + `Itinerary` + `ItineraryDay`.
6. Tout est enregistré en base et renvoyé au client.

## 5. Planning conseillé

| Phase | Contenu |
|---|---|
| 1 | Analyse des besoins, UML |
| 2 | Base de données, entités Doctrine |
| 3 | Symfony + GraphQL (auth, CRUD) |
| 4 | Intégration IA |
| 5 | Frontend React |
| 6 | Tests, rapport, présentation |

## 6. Pistes d'amélioration

- Tests automatisés (PHPUnit) des résolveurs et de `AiTravelService`.
- Prix réels de vols/hôtels via des API externes.
- Limitation du nombre de requêtes IA par utilisateur (rate limiting).
- Frontend React/Next.js avec Apollo Client.
