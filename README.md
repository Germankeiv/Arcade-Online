# GermanKeiv Online

A standalone GermanKeiv multiplayer hub. This repository is independent from Party Arcade and Solo Arcade.

## Current milestone

- Responsive floating-island hub with three interactive portals.
- Keyboard movement (WASD / arrows), mobile direction controls, and portal interaction.
- Room-code creation and joining backed by Supabase RPC functions (server-generated six-character codes).
- Realtime player presence, movement updates, ready state, and shared game selection using Supabase Realtime.
- Game lobby selections for Imposter, This or That, Charades, Most Likely To, Skyfall, and GermanKeiv Café.
- The hub lobby supports Solo, Duos, Trios, Squads, and Custom team sizes from 1 to 30, with optional AI roster-fillers for open team slots.
- Starting a room game broadcasts the launch to every connected room member so the whole room opens the same game together.
- Skyfall now uses team-specific relay missions: Solo teams power three relays, Duos power three, Trios power four, Squads power five, and larger custom crews power up to six. Players collect crystal energy and activate checkpoints to unlock the summit.
- AI teammates appear as in-game companions in Skyfall and provide timed team-energy supply drops that help power the relay objectives. They are not yet autonomous platform runners.

## Publish the website for free

1. Open **Settings → Pages** in this repository.
2. Choose **Deploy from a branch**, select **main** and **/ (root)**, then save.
3. Your site will be published at `https://germankeiv.github.io/Arcade-Online/` after GitHub finishes deploying.

## Enable online rooms (free-tier setup)

The hub works as an offline preview before backend configuration. For real online rooms, create a free Supabase project at https://supabase.com/.

1. In Supabase, open **SQL Editor → New query**.
2. Paste and run the complete contents of [supabase/schema.sql](supabase/schema.sql).
3. Open **Project Settings → API** and copy the Project URL and anon/public key.
4. In `index.html`, replace:
   - `YOUR_SUPABASE_PROJECT_URL`
   - `YOUR_SUPABASE_ANON_KEY`
5. Commit the change and reload the site.

The anon key is intended for browser use. Never put a Supabase service-role key or database password in this website. The SQL uses server-side RPC functions to generate room codes and validate joins. Supabase Realtime Presence/Broadcast carries live player positions and lobby updates.

## Important current limitations

- The first milestone is a hub and room/lobby foundation, not the finished game collection.
- Room codes are public-room codes in this first pass. The UI has not yet exposed private-room creation.
- Realtime channels use room UUIDs; do not treat an invite code as an authentication credential.
- Player movement is ephemeral; it is not saved as a permanent profile.
- Supabase free-tier quotas and inactivity policies apply. GitHub Pages hosts only the static frontend; it does not provide WebSocket servers or private database credentials.
- Add rate limits, room capacity enforcement, abuse controls, and robust host migration before a large public launch.

## Planned game roadmap

1. **Party Plaza:** full multiplayer rounds for Imposter, This or That, Charades, and Most Likely To.
2. **Skyfall:** three original obstacle-course maps, checkpoints, races, and personal bests. Inspired by the broad high-altitude obstacle-course genre, not copied maps or assets.
3. **GermanKeiv Café:** expanded menu, recipes, customers, kitchen and décor upgrades, staff, and unlockable locations.

All artwork and mechanics should remain original GermanKeiv creations.


### Shared online game sessions

The six activities in the online lobby load `games/online-room.js`. The bridge uses Supabase Broadcast for game actions and Presence for the live player count. It relays game controls between clients and uses a room-derived seed for matching random setup. The current implementation is a first shared-input layer, not a server-authoritative game engine: games should be tested with multiple browsers, and role secrecy, late-join state recovery, and high-frequency physics synchronization still need game-specific work. Skyfall also retains its existing team-energy and relay channel.

## Arcade content added

The `games/` folder now contains the Party Arcade games (Imposter, Charades, Most Likely To, and This or That), the Audius + eligible Internet Archive Music Lounge, and two original games:
- **Skyfall** — three original platform maps, checkpoints, timer, falls counter, and local best times.
- **GermanKeiv Café** — customer orders, recipes, unlocks, upgrades, coins, and locally saved progress.

The game pages use the winter/Christmas visual treatment and link back to the Online Hub, Party Arcade, Solo Arcade, and Music Lounge. The site tab icon is `favicon.svg`.

### Important multiplayer note

Room creation, joining, presence, movement in the hub, game selection, ready state, team settings, and coordinated game launch use Supabase Realtime. Room members are sent into the selected game together, including rooms with more than two human players. Each supported game page joins a room-and-game-specific Supabase Realtime channel; trusted player clicks, form choices, keyboard controls, and café canvas selections are relayed to the other connected clients. The launch URL carries the room UUID, host ID, and a shared random seed so clients enter the same selected game and begin from matching randomized setup.

AI teammates can fill open team slots up to a custom team size of 30. In Skyfall, they appear alongside the player and periodically deliver team energy, helping unlock the relay objectives. The Skyfall room shares map selection, team energy, and relay activation progress through Supabase Realtime. AI teammates do not yet navigate the platform course independently, and each human's character movement remains local.

The other game pages still run their rounds and scores separately in each browser. Shared rounds, votes, roles, and scores for those games require separate realtime game-state integrations.
