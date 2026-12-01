# NaijaMarket Core
A small dependency-free JavaScript library for validating Nigerian market price observations and calculating changes only when observation dimensions match exactly. Uses integer kobo and explicit units. It includes synthetic test fixtures only, no actual price feed, market database, photographs or deployment integrations.

Requires Node.js 20+. Run `node --test`. Compare prices using `compare(previous, current)` from `src/prices.mjs`. Incompatible dimensions, invalid dates, missing provenance and unknown grades are rejected. A calculated percentage is an arithmetic comparison, not an independently verified market trend.

License: Apache-2.0. No live data or nationwide coverage claims.
