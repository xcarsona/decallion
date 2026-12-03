# Decallion

Rare-answer business trivia for DECA competitors. Every prompt has many correct answers; you type one, and the answer
fewer competitors would give climbs higher. Unofficial: not affiliated with or endorsed by DECA Inc.

## What is here

| Path | What it is |
|---|---|
| `app/` | Next.js App Router pages: the game (`/`, in `app/(game)`, a full-height layout), the leaderboard (`/leaderboard`) and the training log (`/log`) (both in `app/(site)`, a scrolling page layout), and the scores API (`/api/scores`) |
| `components/game/` | The game screens as React components, plus `scene.ts`, the canvas animation and sound |
| `lib/questions/bank/` | The question bank, one file per career cluster. Data only |
| `lib/questions/clusters.ts` | The five clusters: names, colours and icons |
| `lib/questions/defs/` | A short definition for every answer, one JSON file per cluster, loaded only when first needed |
| `lib/game-engine/` | Answer matching, round building, the daily seed, bank checks |
| `lib/scoring/` | The six answer levels and their points |
| `lib/stats/`, `lib/log/`, `lib/study/` | Personal stats, the training log and the study list, all saved in the browser |
| `components/study/` | The answer boards with their definition cards, and the study list page (`/study`) |
| `public/splash/` | The four tiles behind the loading screen (see Loading screen below) |
| `lib/leaderboard/` | Name rules and the checks on a posted round |
| `lib/supabase/`, `supabase/` | Leaderboard database client (server only), the table definition and its migrations |
| `docs/QUESTION_REVIEW.md` | Notes from the review of the question bank |
| `tests/` | Unit tests for the bank, matching, rounds, stats, the log and leaderboard submissions |
| `prototype/` | The original plain HTML/JS version, kept as a reference |

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests, including checks on the question bank
npm run build      # production build
```

The game works with no setup. The leaderboard says it is unavailable until the environment variables below exist.

## How the game works

You pick a career cluster, then a mode.

- **Clusters:** Business Management + Administration, Entrepreneurship, Finance, Hospitality + Tourism, Marketing,
  or All clusters (a mix of the five).
- **Daily climb:** seven prompts, 25 seconds each. An answer that is not on the board can be tried again until the
  clock runs out, or skipped; the first answer that is on the board is final. Each cluster has its own daily round.
  Only the first run of the day counts, and it counts from its first answer: starting again after that, or
  reloading mid-round, gives a run that is logged but not counted.
- **Near misses:** a typing slip is not taken silently. The game asks "Did you mean ...?" above the answer box and
  the player accepts it or types something else. A change that makes a different answer (a number, a one- or
  two-letter word, a prefix such as un- or im-, max for min) is never treated as a slip.
- **Practice:** seven prompts. You choose the difficulty and whether the timer runs.
- **Unlimited:** keeps going until three misses.
- **Levels:** Roll Call 10, Club Meeting 25, Districts 45, State 65, ICDC 80, DECA Glass 100. One point is 10 ft.
- Answer boards stay hidden until the round ends. The results screen then has a Review answers button that opens
  every board.

The game screen fills the window: altitude and score at the top, the prompt in the middle, the answer bar at the
bottom. A round opens with a short intro card (click, Enter or Space skips it) and the clock starts when the first
prompt appears. How to play, the answer levels and a short stats summary are in the How to play panel. Opening it
does not pause the clock.

The daily round is seeded from the date and the cluster. The date is always the date in US Eastern Time, wherever
the player is, so the round changes for everyone at midnight Eastern and everyone playing a cluster gets the same
seven prompts. The server uses the same clock, so it accepts only today's round (and yesterday's for an hour after
midnight): tomorrow's round cannot be posted early. A prompt is not repeated within three days. For that reason a cluster needs
at least 21 prompts before its daily round opens.

## Event guides

`/guides` lists study guides for DECA's competitive events. Five are written, one for each Principles event (codes
PMK, PHT, PFN, PBM and PEN). Each is a path of fifteen short units: one about the event's own setting, thirteen on
the Business Administration Core, and one on how a role-play works. A unit is five to seven cards of 80 words or
fewer, one worked example set in the event's kind of business, and a checkpoint of three prompts (two with credit
clears the unit). A guide also has an event test of seven prompts, either the one everybody gets that day
(`/guides/<code>/today`) or a fresh draw, and the test flags the units to read again.

Every guide page says "Unofficial study aid. Not affiliated with or endorsed by DECA Inc." and, until a person has
read the guide, "Written with AI and not yet checked by an advisor." Only a person who has read a guide may set
`reviewedBy` for its event in `lib/events/registry.ts`; nothing else removes the second line. The five Principles
guides were read by a DECA chapter advisor in December 2026 (recorded on the site owner's word; the advisor is not
named), so their pages say "Written with AI and read by a DECA chapter advisor." instead.

| Path | What it is |
|---|---|
| `lib/events/` | The registry of DECA events, the rules each event family shares, and the Core blueprint |
| `lib/guides/units/` | The lesson cards, one file per unit. Data only |
| `lib/guides/` | The path of units for an event, the checkpoint and event-test draws, and saved progress |
| `lib/questions/bank/<cluster>-guides.ts` | Prompts written for the guides. Guide pages and the event test load them; the home page and the game modes do not |
| `lib/questions/bank/promoted.ts` | Guide prompts that have been put in the game as well, each with a `since` day. Empty for now |
| `lib/guides/format-prompts.ts` | Prompts about how a role-play runs. Used by the guides only, never in a game round |
| `lib/questions/defs/guide.json` | The definitions for all of the guide prompts |
| `lib/questions/units.ts` | Which older prompts belong to which unit |
| `docs/guide-review/` | A reader's packet per event (`PMK.md` and so on) and the record of the AI review of every unit |

Guide progress is saved in the browser only (`localStorage`, key `decallion-guides-v1`): no account, no cookie and
nothing sent to the server. Event tests also appear in the training log.

The guides hold no DECA exam question, scenario, sample company or performance-indicator wording. Indicator codes
appear with a topic in the site's own words. `tests/originality.test.ts` compares the cards, prompts and review
records with DECA documents kept in `.cache/deca/`, which is not committed; without that folder the test is skipped.

## Training log

Every finished round is saved in the browser and listed at `/log`. It keeps the latest 500 rounds and can be
exported as a CSV file.

## Definitions and the study list

In the round review and in the training log, every answer on a board can be opened to read what it is. The
definitions live in `lib/questions/defs/`, keyed by prompt id and by the answer as displayed. `npm test` fails if an
answer has no definition or a definition is left over, so add one whenever you add an answer.

From an answer's card a player can add it to their study list, add a whole board, or add every board they missed in
that round. The list is at `/study`: terms grouped by cluster and prompt, with a learned toggle and filters. It is
saved in the browser only, up to 2,000 terms, and clearing the log does not clear it.

## Loading screen

The game opens on a short loading screen that cuts between four tiles in `public/splash/`. Each tile is a photo
shrunk to between 50 and 72 blocks across: enough to see that there are people and a place, too coarse to recognise
a face or read a name badge. Areas holding a logo are drawn four times coarser. Only those
tiles are in the repository, not the photos. Replace a tile with any small PNG of the same name to change it.

## Leaderboard

There is one board per cluster, with tabs for today, yesterday and all-time best. One entry per name, per day, per
cluster. `/leaderboard?cluster=fin` opens a cluster's tab directly.

Names are public, so they are filtered (`lib/leaderboard/names.ts`): offensive words, including with digits in
place of letters, phone numbers, web addresses and social handles are refused. No filter catches everything, so
there are two more layers. The name box tells players the name is public and not to use their full name, and a row
can be hidden without deleting it:

- In the Supabase dashboard, open the `daily_scores` table and tick `hidden` on the row. It disappears from the
  board at once. The name stays taken for that day, so it cannot simply be posted again.
- The leaderboard and privacy pages show a "report a name" address. It is set in `app/site-info.ts`, and
  `NEXT_PUBLIC_CONTACT_EMAIL` overrides it.

The board is an honour system. The server proves a score matches the answers that were typed. It cannot prove who
typed them or what they had seen first, because the answer boards ship with the game.

How scores stay honest: the browser posts the cluster and the seven answers it typed, not a score. The server
rebuilds that cluster's round for that day from the same seed and scores the answers with the same engine. A score
sent by the browser is ignored. The table allows public reads and no public writes.

### Setup (Supabase)

1. Create a Supabase project.
2. Open the SQL editor and run `supabase/schema.sql`.
3. Then run the files in `supabase/migrations/` in date order: `20261117_add_cluster.sql` (one board per
   cluster) and `20261123_moderation.sql` (the `hidden` flag).
4. Copy the project URL and the **secret** key (`sb_secret_...`, or the legacy service role key) from the project's
   API settings.
5. Put them in `.env.local` for local work (see `.env.example`), and in the host's environment variables for
   production:

   ```
   SUPABASE_URL=...
   SUPABASE_SERVICE_ROLE_KEY=...
   ```

**Already have the leaderboard running?** Run only the migrations you have not run yet. Each is safe to run more
than once. Until `20261123_moderation.sql` is run the board works as before but rows cannot be hidden. If the
database is further behind than that, the leaderboard says it is unavailable and the reason is in the server log.

If you ever run `schema.sql` again after the migration, run the migration again too. `schema.sql` puts back the old
one-entry-per-name-per-day rule, and the migration removes it.

### Environment variables

| Value | Names the server accepts |
|---|---|
| Project URL | `SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_URL` |
| Secret key | `SUPABASE_SERVICE_ROLE_KEY` or `SUPABASE_SECRET_KEY` |

The key must be the secret key (`sb_secret_...`) or the legacy service role key. The publishable key cannot save
scores. The secret key is read only on the server: never prefix it with `NEXT_PUBLIC_` and never commit it.

Two optional public values, safe to expose:

| Name | What it does |
|---|---|
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown as the address for reporting a leaderboard name, on the leaderboard and privacy pages. Overrides the default address set in `app/site-info.ts`. |
| `NEXT_PUBLIC_SITE_URL` | The site's own address, used in link previews and the sitemap. Defaults to the Vercel address; set it when you add a custom domain. |

## Deploy (Vercel) and custom domain

1. Import this repository as a new Vercel project. The defaults for Next.js work.
2. Add the project URL and the secret key in the project's environment variables, then redeploy.
3. Add your domain in the project's domain settings and create the DNS records Vercel shows you at your registrar.

## Adding prompts

Add an entry to the cluster's file in `lib/questions/bank/`, following the format described at the top of
`lib/questions/index.ts`, add a definition for each of its answers in `lib/questions/defs/`, then run `npm test`.
The tests fail if an id is duplicated, an alias matches two answers, a board has too few answers, a prompt has no
ICDC or DECA Glass answer, or an answer has no definition.

Give a new prompt `since: 20261201` (the day after you will deploy it, as a number). Daily rounds are worked out
forward from the first day, so a prompt with no `since` reshuffles every earlier day and changes today's round for
people already playing it. With `since`, the prompt joins the daily rotation from that day and nothing before it
moves. Practice and Unlimited use it straight away. Do not delete a prompt or change its id for the same reason.

A prompt in `<cluster>-guides.ts` is used by the event guides only: it is not in Daily, Practice or Unlimited, and
the home page does not download it. To put one in the game as well, cut its entry from that file, paste it at the
end of `lib/questions/bank/promoted.ts` and give it a `since` day. Its definitions stay where they are
(`lib/questions/defs/guide.json`) and the guides go on using it. `npm test` fails if a promoted prompt has no
`since` day or is still in a guides file.

## Known limits

- Answer levels are editorial estimates, not measured from players.
- The question bank ships to the browser, so a determined player can read the boards. The server check stops made-up
  scores, not looked-up answers. The 25-second limit is enforced in the browser only.
- Leaving the game page in the middle of a prompt counts that prompt as a timeout.
- The post rate limit (30 a minute per address) is per server instance, so it slows abuse but is not a hard cap on serverless hosting.
- Personal stats and the training log live in one browser. There are no accounts.
