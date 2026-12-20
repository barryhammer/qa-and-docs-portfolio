# QA API Mock Server & Test Suite

This repository contains a lightweight, zero-dependency Node.js mock server (`server.js`) and a suite of API QA test scripts covering CRUD operations, boundary limits, validation errors, and async/sync payloads.

## Project Structure

- `server.js` — In-memory mock API server implementing `/v3/content/*`, `/sync/v3/content/text`, `/v3/flags`, and `/v3/users/upsert`.
- `tests/` — Individual API test scripts pointing to `process.env.API_BASE_URL || 'http://localhost:3000'` and `process.env.API_KEY || 'demo-api-key'`.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the mock server** (in one terminal):
   ```bash
   npm start
   ```
   The server starts at `http://localhost:3000` with default API key `demo-api-key`.

3. **Run any test script** (in a second terminal):
   ```bash
   node tests/combine_test_001.js
   node tests/combine_test_002.js
   node tests/combine_test_003.js
   ```

## Test Coverage Highlights

- **Content (Image / Audio / Video / Text):** Create, update, delete, blank `content_id` validation (`combine_test_004.js`), async 10,000-char payload (`content_test_001.js`), sync 2,000-char payload (`content_test_002.js`).
- **Flags:** Flag user entities with violation metadata (`flag_test_001.js`).
- **Users Upsert:** Minimal create, verify (GET), update with custom fields, delete, blank `user_id` partial failure (`users_test_005.js`), 50-user batch boundary pass (`users_test_006.js`), and 51-user batch limit rejection (`users_test_007.js`).
