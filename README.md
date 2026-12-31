# Forty-Nine Nights — Local Dev Guide (Vite + React)

## Run locally
1. Install dependencies (first time only):
   ```powershell
   npm install
   ```
2. Start the local dev server:
   ```powershell
   npm run dev
   ```
3. Open `http://localhost:5173/` in your browser.
   - In local dev (`npm run dev`), **image and video placeholder boxes automatically appear** with the exact template filename to use.
   - To preview how the live site hides any missing media, open `http://localhost:5173/?preview=0`.
   - In a production build (`npm run build`), missing media is automatically hidden unless you add `?preview=1`.

Press `Ctrl + C` in the terminal to stop the server.

## View at 390px mobile width
1. Open `http://localhost:5173/` in Chrome or Edge.
2. Press `F12` (or `Ctrl + Shift + I`) to open DevTools.
3. Click **Toggle device toolbar** (`Ctrl + Shift + M`).
4. Set width to **390** (also check `320` and `430`).

## Preview on your phone (same Wi-Fi)
`vite.config.js` is set with `host: true`, so `npm run dev` prints a **Network** URL (e.g., `http://192.168.x.x:5173`). Open that URL on your phone's browser.

## Template Filenames (Rename & Drop In — Auto-Shows!)
Rename your files to these exact lowercase names and place them in the folders below. Refresh the page and they will appear automatically:

### Images (`public/assets/images/`)
| Filename | Where it shows |
|----------|----------------|
| `peony.jpg` | Book cover, chapter peony progression, and letter (already generated!) |
| `1sthike1.jpg`, `1sthike2.jpg` | Prologue — Oct 31 first hike (2 photos) |
| `2ndhike1.jpg` … `2ndhike6.jpg` | Prologue — Nov 12 Kawa Falls, Toong (6 photos) |
| `topsview1.jpg`, `topsview2.jpg` | Chapter 1 — Tops, Cebu views (2 photos) |
| `tops1.jpg` … `tops5.jpg` | Chapter 1 — Us at Tops, Cebu (5 photos) |
| `campview1.jpg`, `campview2.jpg` | Chapter 2 — Tagaytay, Busay views (2 photos) |
| `camp1.jpg` … `camp3.jpg` | Chapter 2 — Us camping in Busay (3 photos) |
| `date3-1.jpg` | Chapter 3 — Ayala Central Bloc candid photo |
| `midtown.jpg` | Chapter 4 (Part 1) — Atua Midtown with her friends |
| `outlookcafeview.jpg`, `outlookcafe.jpg` | Chapter 4 (Part 2) — Outlook Cafe view + soft-launch photo |
| `cat.webp` | Her Shelf — "Cats" spine photo |
| `cat-cutout.webp` | Fixed bottom-right Persian cat music button |
| `signature.jpg` | The Letter — your handwritten signature |
| `preview.jpg` | Link preview thumbnail (1200×630, for chat shares) |

### Videos (`public/assets/videos/`)
| Filename | Where it shows |
|----------|----------------|
| `campvid1.mp4` … `campvid4.mp4` | Chapter 2 — Busay overnight camping clips (4 videos, 5–12s, 720p H.264) |

### Music (`public/assets/music/`)
| Filename | Where it shows |
|----------|----------------|
| `song1.mp3` | Soundtrack track 1 (plays on Cover tap) |
| `song2.mp3` | Soundtrack track 2 |
| `song3.mp3` | Soundtrack track 3 |

## Editing names & song titles
Open `src/data/content.js` to fill in `herName`, `myName`, `replyLink`, and your song titles/artists. Changes hot-reload immediately.
