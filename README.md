# Music Playlist API

REST API for a music playlist simulator built with **Node.js + Express + TypeScript**. Uses a **Doubly Linked List** as the core data structure — no database, everything runs in-memory.

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy env file and fill in values
cp .env.example .env

# 3. Start dev server
npm run dev
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3001` | Port the server listens on |
| `NODE_ENV` | `development` | `development` or `production` |
| `ALLOWED_ORIGIN` | — | Allowed CORS origin in production |

---

## Scripts

```bash
npm run dev    # ts-node-dev with hot reload
npm run build  # compile to dist/
npm start      # run compiled dist/server.js
npm test       # jest --coverage
```

---

## Base URL

```
/api/v1/playlist
```

---

## Endpoints

### GET /health
Health check.

**Response**
```json
{ "success": true, "data": { "status": "ok", "uptime": 42.3 }, "message": "API is healthy" }
```

---

### POST /songs
Add a song. `position` controls where it's inserted.

**Body**
```json
{
  "title": "Bohemian Rhapsody",
  "artist": "Queen",
  "album": "A Night at the Opera",
  "duration": 354,
  "genre": "Rock",
  "coverUrl": "https://...",
  "position": "last"
}
```

`position` accepts: `"first"` | `"last"` | `number` (0-based index)

**Response 201**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Bohemian Rhapsody",
    "artist": "Queen",
    "album": "A Night at the Opera",
    "duration": 354,
    "durationFormatted": "05:54",
    "genre": "Rock",
    "coverUrl": "https://..."
  },
  "message": "Song added at the end"
}
```

---

### DELETE /songs/:id
Remove a song by id.

**Response**
```json
{ "success": true, "data": null, "message": "Song removed" }
```

---

### GET /songs
Get all songs in playlist order.

**Response**
```json
{ "success": true, "data": [ ...songs ], "message": "5 song(s) in playlist" }
```

---

### GET /songs/current
Get the currently playing song.

**Response**
```json
{ "success": true, "data": { ...song }, "message": "Current song retrieved" }
```

---

### POST /navigation/next
Move to the next song.

**Response**
```json
{ "success": true, "data": { ...song }, "message": "Moved to next song" }
```

---

### POST /navigation/prev
Move to the previous song.

**Response**
```json
{ "success": true, "data": { ...song }, "message": "Moved to previous song" }
```

---

### POST /shuffle
Shuffle the playlist (Fisher-Yates).

**Response**
```json
{ "success": true, "data": [ ...shuffledSongs ], "message": "Playlist shuffled" }
```

---

## Error Response Format

```json
{ "success": false, "message": "Song title is required", "error": "stack trace (dev only)" }
```

---

## Deploy on Render.com

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Render auto-detects `render.yaml` — build and start commands are pre-configured
5. Add the `ALLOWED_ORIGIN` environment variable in the Render dashboard (your frontend URL)
6. Deploy — the API will be live at `https://your-service.onrender.com`

> The service starts with 5 seed songs pre-loaded in memory.
