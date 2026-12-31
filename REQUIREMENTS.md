# REQUIREMENTS: "Forty-Nine Nights", a New Year 2027 Letter Website

## 1. Goal
A one-page, mobile-first website: a sweet New Year letter for a girl I like.
She will open it on her phone from a chat link and may show her friends.

**Tone:** warm, playful, sincere, a little shy. We are in the talking stage.
She knows I like her, and she likes me back. The letter can say "I like you"
openly. Do NOT use "girlfriend", "anniversary", "forever" or "I love you".

**Rule for the AI:** never invent memories, quotes or facts about us.
Keep my `[BRACKETED]` placeholders until I fill them in.

## 2. Our story
| Date | What happened |
|------|---------------|
| Oct 31, 2026 | First hike. We met through my friend. (group photo) |
| Nov 12, 2026 | Second hike: Kawa Falls, Toong. (group photo) |
| Nov 13, 2026 | First chat and my first move. She liked me back. |
| Date 1 | Tops, Cebu (photos) |
| Date 2 | Overnight camping, Tagaytay, Busay (photos) |
| Date 3 | Ayala Central Bloc, IT Park (candid photo) |
| Date 4 | Atua Midtown with her 2 friends, then Outlook Cafe, Tisa (soft-launch photo) |
| Date 5 | Private movie house, Punta Princesa (no photo) |
| Jan 1, 2027 | She opens this website |
| Jan 12, 2027 | Her 20th birthday |

## 3. About her (guides the design)
- Loves classic books and novels. I gave her two for Christmas.
- Loves K-pop, anime, K-dramas, manhwa and manga.
- SEVENTEEN fan. Her ult bias is The8, and we share the same bias.
- Loves cats and adores our Persian cat.
- Favorite flower: peonies.
- Always out: hiking, cafes, malls.
- Works full-time at Seoul Black, IT Park, while in 2nd year BSHM at CTU.
  Currently on sembreak.
- Loves zodiac signs. Capricorn, born January 12.

Use these as small, thoughtful details. Do not turn it into a fan page.
Do not add interests that are not listed here.

## 4. Tech
- Plain HTML, CSS and JavaScript. No framework, build step or backend.
- Load `content.js` and `script.js` as normal scripts, so the site also works
  by opening `index.html` directly.
- Deploys to Vercel as a static site with no configuration.
- All text, dates, songs and media paths live in `content.js`.
  Only exception: link preview tags, which must be written in `index.html`.
- Self-host fonts as WOFF2. No CDN dependencies.

```
/
├── index.html
├── styles.css
├── script.js
├── content.js          <- the main file I edit
├── vercel.json
└── assets/
    ├── images/
    ├── videos/
    ├── music/
    └── fonts/
```

## 5. Visual concept
The site is a classic novel read over one night, ending at sunrise.

**Three details run through the page:**
1. **Sky:** midnight blue with stars, warming to plum, rose, then sunrise.
2. **Peony:** a closed bud that opens a little with each chapter and reaches
   full bloom at the letter. Original SVG, 6 stages.
3. **Persian cat:** a small original illustration asleep on the music button.
   It opens its eyes when music plays and blinks when tapped.

**Palette**
- #0E1430 midnight, #2B2350 plum, #FFF4E3 paper cream, #FFD27A star gold
- #F7CAC9 rose and #92A8D1 soft blue: a quiet nod to SEVENTEEN's colors

**Style**
- Headings: a classic book serif. Body: a highly readable serif or sans.
- Chapter openings use numerals, thin ornaments and a drop cap.
- Photos look like prints tucked between book pages.
- Avoid floating hearts, glitter, neon and generic card grids.
- Do not use book covers, idol photos, group logos, or anime/drama
  characters. All illustrations must be original.
- Text stays readable at every point of the background change.

## 6. Page sections

### 6.0 Countdown lock (optional)
- If `lockUntilNewYear` is true and it is before
  `2027-01-01T00:00:00+08:00`, show the closed book, a countdown, and
  "This book opens at midnight."
- Unlock automatically without a refresh. `?preview=1` bypasses the lock.

### 6.1 Book cover
- Full-screen original cover: "Forty-Nine Nights", "for [her name]",
  a peony bud and gold line details.
- "Tap to open" opens the cover AND starts the music. Call `audio.play()`
  directly inside the tap handler, because browsers block sound before a tap.
- Preload the first images behind this screen.
- Small secondary option: "Open without music".

### 6.2 Prologue: how we met
Three short scenes joined by a thin trail line that draws in on scroll:
1. **October 31, 2026: The first hike.** Group photo.
2. **November 12, 2026: Kawa Falls, Toong.** Group photo with a small
   original waterfall illustration.
3. **November 13, 2026: My first move.** Chat bubbles.

- Show group photos full width and uncropped so no one is cut off.
- Main line: "It took me two hikes and one night to find the courage."
- Then: "A Friday the 13th. Turns out it was a lucky one."
- Final beat, alone on the screen: "And then you liked me back."
- Counter: "49 days from my first move to the first day of 2027",
  calculated from `content.js`.

### 6.3 Chapters 1 to 5: our dates
Vertical story, not a carousel. The peony opens slightly after each chapter.

| Ch. | Place | Treatment |
|-----|-------|-----------|
| 1 | Tops | Large photo over glowing city lights |
| 2 | Tagaytay, Busay | Photo stack, stars, small glowing tent |
| 3 | Ayala Central Bloc | One candid photo, shown large |
| 4 | Atua Midtown, then Outlook Cafe | Two-part story; soft-launch photo is the highlight |
| 5 | Movie house | NO PHOTO: a movie ticket stub, "Admit Two", captioned "No photo of this one. I was busy enjoying it." |

If a chapter has no media, use a designed text layout. No empty boxes.

### 6.4 Her shelf
- An illustrated bookshelf. Each spine is one of her favorites.
- Tapping a spine slides it out and shows one short, personal line.
- Spines wrap onto multiple shelves on small screens. No sideways scroll.
- Add a peony vase and a small sleeping cat as decoration.
- The "Cats" spine shows a real photo of our Persian cat.

### 6.5 Written in the stars
- Draw a simplified Capricornus constellation. Its lines connect once as it
  scrolls into view.
- Show the heading, three lines and closing line from `content.js`.

### 6.6 What I admire
- One quiet, simple section about how hard she works while studying.

### 6.7 Our soundtrack
- List of her favorite songs: title, artist and one line on why it's here.
- Tap to play. Only one song plays at a time.

### 6.8 The letter
- The emotional center: cream paper, comfortable line length, my signature,
  and the peony in full bloom.
- Show all the text at once. No typewriter effect.

### 6.9 Epilogue: sunrise
- "Happy New Year, [name]." with one subtle burst of light and a few petals.
- "Chapter Six is still blank."
- "I heard a certain Capricorn turns 20 on January 12. Can I help plan it?"
- One button, "Let's write it", opening `replyLink`.
- Below it: "No rush. I just wanted you to start the year smiling."
- No "No" button, and no button that runs away from her finger.

## 7. Mobile requirements (highest priority)
- Design at 390px first. Support 320px to 430px, then tablet and desktop.
- Natural one-finger vertical scrolling. No scroll hijacking, forced snap,
  or `preventDefault()` on touch events.
- The book is a visual theme only. She scrolls; she does not flip pages.
- No horizontal overflow at any width.
- Use `100svh` with a `100vh` fallback for full-screen sections.
- Respect `env(safe-area-inset-*)` on notched phones.
- Tap targets at least 44x44px. Body text at least 17px.
- Must work in Safari, Chrome and Messenger/Instagram in-app browsers.

## 8. Music
- One shared `<audio>` element controls all songs.
- The fixed cat button toggles play/pause and has a clear play/pause icon.
  It must never cover text or buttons.
- Music continues while scrolling and moves to the next song when one ends.
- Pause when the tab is hidden. Resume only if it was playing before.
- If a file fails, skip it quietly. Never block the page.
- Do not depend on JavaScript volume fades; iOS ignores them.

## 9. Media with no visible loading
- No spinners, blank boxes or layout jumps.
- Set width and height (or aspect-ratio) on every image and video.
- Show a tiny blurred placeholder or matching color, then fade in.
- Load the first two images early. Preload the rest about two screens
  before they appear, using IntersectionObserver.
- Images: WebP, max 1400px on the long side, ideally under 250KB.
- Videos: MP4 (H.264), 5 to 12 seconds, 720p, under 3MB, "fast start".
- Video tag: `muted loop playsinline preload="metadata"` plus a poster.
- Play videos only while visible. If autoplay is blocked, keep the poster
  and show a small play button.
- First load before the cover is usable: under 1MB.

**Missing content**
- With `?preview=1`: show a labeled placeholder for missing media and
  highlight any unfilled `[BRACKETED]` text.
- Without it: hide missing media and unfilled text completely.

## 10. Motion and accessibility
- Animate only `transform` and `opacity`, aiming for smooth 60fps.
- Respect `prefers-reduced-motion`.
- Alt text on all photos. Buttons work with a keyboard.

## 11. Privacy and link preview
- Add `<meta name="robots" content="noindex, nofollow">`.
- No analytics or tracking.
- In `index.html`, write Open Graph tags with the title
  "I wrote you something" and an absolute URL to
  `assets/images/preview.jpg` (1200x630, the book cover, not her photo).
  Add a comment showing where I paste my Vercel URL.

## 12. content.js
```js
const CONTENT = {
  herName: "[HER NICKNAME]",
  myName: "[MY NAME]",
  replyLink: "https://m.me/[MY_USERNAME]",
  bookTitle: "Forty-Nine Nights",
  lockUntilNewYear: true,
  firstMove: "2026-11-13",
  newYear: "2027-01-01",

  prologue: {
    scenes: [
      {
        date: "2026-10-31",
        title: "The first hike",
        text: "[My first impression of her]",
        media: [
          { type: "image", src: "assets/images/hike1.webp",
            alt: "Our group on the first hike",
            caption: "The day I met you." }
        ]
      },
      {
        date: "2026-11-12",
        title: "Kawa Falls, Toong",
        text: "[The moment I knew I had to message her]",
        media: [
          { type: "image", src: "assets/images/hike2.webp",
            alt: "Our group at Kawa Falls",
            caption: "One day before I found the courage." }
        ]
      },
      {
        date: "2026-11-13",
        title: "My first move",
        text: "It took me two hikes and one night to find the courage.",
        media: [],
        chatBubbles: [
          { from: "me", text: "[My first message]" },
          { from: "her", text: "[Her reply]" }
        ]
      }
    ],
    luckyLine: "A Friday the 13th. Turns out it was a lucky one.",
    finalLine: "And then you liked me back."
  },

  chapters: [
    {
      number: 1,
      place: "Tops, Cebu",
      title: "The whole city, and I kept looking at you",
      message: "[What I remember most]",
      media: [
        { type: "image", src: "assets/images/date1-1.webp",
          alt: "Us at Tops", caption: "[Short caption]" }
      ]
    },
    {
      number: 2,
      place: "Tagaytay, Busay",
      title: "Cold air, warm company",
      message: "[Camping memory]",
      media: [
        { type: "image", src: "assets/images/date2-1.webp",
          alt: "Our overnight camping", caption: "[Short caption]" },
        { type: "video", src: "assets/videos/date2.mp4",
          poster: "assets/images/date2-poster.webp",
          alt: "Camping video", caption: "" }
      ]
    },
    {
      number: 3,
      place: "Ayala Central Bloc, IT Park",
      title: "My favorite candid",
      message: "[Why I love this photo]",
      media: [
        { type: "image", src: "assets/images/date3-1.webp",
          alt: "Candid photo at Central Bloc", caption: "" }
      ]
    },
    {
      number: 4,
      place: "Atua Midtown + Outlook Cafe, Tisa",
      title: "Met your friends. Then stole you for a while.",
      message: "[Meeting her friends, then the cafe]",
      media: [
        { type: "image", src: "assets/images/date4-1.webp",
          alt: "Our soft-launch photo", caption: "The soft launch." }
      ]
    },
    {
      number: 5,
      place: "Movie house, Punta Princesa",
      title: "Admit Two",
      message: "[Movie title or a funny moment]",
      media: []
    }
  ],

  shelf: [
    { label: "Classics", line: "I hope the two from Christmas earned a good spot on your shelf." },
    { label: "The8", line: "Same ult bias. I knew you had good taste." },
    { label: "K-Dramas", line: "[One we should watch together]" },
    { label: "Anime & Manga", line: "[Her favorite, or one we both love]" },
    { label: "Manhwa", line: "[One she told me to read]" },
    { label: "Cats", line: "I'm fairly sure you visit for the cat.",
      photo: "assets/images/cat.webp" },
    { label: "Peonies", line: "Noted. Permanently." },
    { label: "Trails & Cafes", line: "You were never going to stay home anyway." }
  ],

  zodiac: {
    heading: "Of course you're a Capricorn.",
    lines: [
      "Hardworking, even on days nobody sees it.",
      "Determined, especially uphill.",
      "Always on the move. The house never stood a chance."
    ],
    closing: "The new year begins in your season."
  },

  admire: "Full-time at Seoul Black, second year of BSHM at CTU, and somehow you still have energy for a hike. I see how hard you work, and I admire you for it. I hope this sembreak gives you real rest.",

  songs: [
    { title: "[SEVENTEEN song]", artist: "SEVENTEEN",
      src: "assets/music/song1.mp3", note: "[Why this song]" },
    { title: "[The8 solo song]", artist: "THE 8",
      src: "assets/music/song2.mp3", note: "For our shared bias." },
    { title: "[Her favorite song]", artist: "[Artist]",
      src: "assets/music/song3.mp3", note: "[Why this song]" }
  ],

  letter: [
    "Hi [HER NICKNAME],",
    "On October 31, I went on a hike because of a friend. I didn't know I was about to meet you.",
    "Then came Kawa Falls. The next day, I finally made my move. It was a Friday the 13th, and it's still the luckiest one I've had.",
    "Because you liked me back. I still smile when I think about that.",
    "Since then: city lights at Tops, a cold night in Busay, coffee, your friends, and a movie.",
    "[One moment with her I keep thinking about]",
    "I like how you get lost in a good story. I like how you talk about the stars as if they already know you. I like that you can never stay home for long, because that's how I got to meet you.",
    "So, simply: I like you. I don't want to rush this. Good stories take their time, and I'm really enjoying ours.",
    "Thank you for making the end of my 2026 so good. I hope 2027 is gentle with you, and I hope I get to be there for the next chapters.",
    "Happy New Year."
  ],

  epilogue: {
    blank: "Chapter Six is still blank.",
    birthday: "I heard a certain Capricorn turns 20 on January 12. Can I help plan it?",
    button: "Let's write it",
    closing: "No rush. I just wanted you to start the year smiling."
  }
};
```

## 13. Deployment
- Create `vercel.json` with long-lived cache headers for `/assets/*`.
- `index.html`, `styles.css`, `script.js` and `content.js` must always
  revalidate so edits appear.
- Use lowercase filenames with no spaces. Vercel paths are case-sensitive.

## 14. Build phases (stop after each one so I can test)
1. File structure, `content.js`, and all sections in a mobile layout
2. Cover tap, music player and cat button
3. Media loading, sky color change, letter and epilogue
4. Peony stages, shelf interaction, constellation, trail line
5. Countdown lock, link preview, full checklist test

Phases 1 to 3 are the must-haves. Phase 4 is optional if time is short.

## 15. Done when
- [ ] Works with placeholders before I add real media
- [ ] Music starts from the cover tap on iPhone and Android
- [ ] Scrolls smoothly by finger from top to bottom
- [ ] No horizontal scroll at 320px, 390px or 430px
- [ ] No spinners, layout jumps, broken images or console errors
- [ ] Prologue dates are in order and group photos are not cropped
- [ ] Chapter 5 looks intentional without a photo
- [ ] Cat button never covers text or other buttons
- [ ] Countdown unlocks at midnight and `?preview=1` works
- [ ] No `[BRACKETED]` text is visible without `?preview=1`