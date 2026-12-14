# Podcasts

French tech podcasts in your CRM. Paste a show's RSS feed and its episodes are imported. An AI agent then reads each episode's show notes, works out who speaks, and links them to People and Companies. Open anyone in the CRM to see every show they've been on and who they shared the mic with.

## Features

| What you see | How it is built |
| --- | --- |
| Create a show with an RSS URL and its episodes appear | `on-podcast-created` / `on-podcast-feed-updated` logic functions (database event triggers) + a dependency-free RSS parser |
| Speakers linked to People and Companies, with their job title *at the time* | `on-episodes-created` (batched database event) → `runAgent` on the `podcast-speaker-extractor` agent |
| **Podcasts** tab on Person and Company pages | `podcast-footprint` front component in a page layout tab added to the standard record pages |
| **Speakers** widget on Episode pages: audio player, live detection status, "also heard on…" | `episode-speakers` front component in the episode's Home tab |
| "spoke on a podcast" entries on the Person timeline, dated at air time | Declarative `defineTimelineActivityType` (`emit: linked` through `appearance.person`), plus a custom renderer |
| ⌘K **Detect speakers with AI** on selected episodes | Command menu item + headless front component → `enqueueJobs` → bulk `detect-speakers` logic function |
| Ask the AI chat *"what has Quentin Adam said on podcasts?"* | `find-podcast-appearances` logic function exposed as an AI tool, rendered by `podcast-appearances-tool-card`, with the `podcast-research` skill |
| **Guest network** page | Standalone page layout + `guest-network` front component (SVG + positioned avatars) |
| Shows seeded on install | `post-install` hook |

## Data model

- **Show** (the `podcast` object): name, RSS feed, author, cover, website, import status.
- **Episode** → Show: title, air date, duration, audio, page, show notes, speaker detection status.
- **Appearance**: joins an Episode to a Person, with the Company, role (host/guest), job title and topic as of that episode. It also links directly to its Podcast, because nested many-to-one relations only resolve one hop.

## Settings

Under **Settings → Apps → Podcasts**:

- `MAX_RECENT_EPISODES`: how many of the latest episodes to import per feed (default 8).
- `TRACKED_KEYWORDS`: older episodes whose title or notes mention any of these names are imported too.

## Development

```bash
yarn install
yarn twenty auth login --url https://your-workspace.twenty.com --name dev
yarn twenty app apply --create --remote dev      # register and install
yarn twenty app exec --post-install --remote dev # seed the demo shows
yarn test:unit
```

Applying the app does not run its install hooks, so run the post-install by hand after the first apply.
