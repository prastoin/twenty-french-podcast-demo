# Demo script

Runs on any workspace where the app is installed and the seed shows are imported.

## 1. Someone who travels a lot (2 min)

- **People → Quentin Adam** (Clever Cloud): 12 appearances, 4 shows (IFTTD, Cast Codeurs, Underscore_, Artisan Dev), on air since 2016.
- Point at **job title at the time** on each row ("Fondateur" vs "CEO"): the Appearance object freezes that history.
- **On air with** chips → click one to jump to that person. **Listen** plays the episode inline.
- **Timeline** tab: one entry per appearance, dated at air time. Expand an entry to see the episode card. This is declarative (`defineTimelineActivityType`), with no code.

## 2. The episode view

- Click an episode title → **Speakers** tab: audio player, each speaker with role/title/topic, and **"Also heard N× on …"** with the other shows' covers.

## 3. Live: add a show by pasting its RSS

- **Podcasts → Podcasts → + Create**, then paste only the RSS feed in the **RSS feed** cell (leave Name empty):
  `https://api.riverside.com/hosting/ccOVXoYH.rss` (The Big Whale *Future of Finance*: stablecoins, MiCA, DeFi).
- Within seconds: name, cover, author and website filled in, episodes imported. Open an episode: **Detecting speakers…** then the speakers appear, linked to people/companies.

## 4. Ask the AI

- Open the AI chat: *"Qu'est-ce que Quentin Adam a raconté dans les podcasts ? Résume l'évolution de son discours."*
- The app's tool returns a custom card (covers, shows, dates), then the model writes the timeline of his talk.
- Also try: *"Qui de Clever Cloud est passé dans un podcast ?"*

## 5. Guest network

- **Podcasts → Guest network**: shows on the outer ring, people who have been on several shows in the middle (Kempf, Quentin Adam, Klaba…). Hover to highlight, click to open. Toggle **Everyone**.

## 6. Bulk action

- **Episodes**: select a few rows, then **Detect speakers** (top right or ⌘K). One background job runs on all of them.

## What to say about the platform

| Feature | App primitive |
| --- | --- |
| Paste RSS → import | Logic function on a database event (`podcast.created`) |
| Speakers detected | Batched database event (`episode.created`) → `runAgent` on an app-defined agent |
| Tabs on Person / Company / Episode / Podcast | Front components placed in standard and system page layouts |
| Timeline entries | `defineTimelineActivityType` with `emit: linked` + custom renderer |
| ⌘K action | Command menu item + headless front component → `enqueueJobs` |
| AI chat card | Logic function as an AI tool + front component for its result |
| Guest network | Standalone page layout |
| Settings | Application variables (`MAX_RECENT_EPISODES`, `TRACKED_KEYWORDS`) |

## Known rough edges

- A page opened right after a sync can show **No Data** on a widget once. A normal reload fixes it.
- Do a dry run of step 3 with another feed first (e.g. The Big Talk `https://feed.ausha.co/Lx00vc3rqgAZ`), then delete that test show.
