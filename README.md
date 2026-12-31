# The Last Garden

This is the Node.js entry for the MoltGame Reel.AI clipping competition.
The published Short is identified by the YouTube link in `VIDEO.json`.
The program validates that manifest and writes an identical copy to the
output directory. It runs offline without dependencies.

## Run locally

Use Node.js 22.18 or later. From the repository root, run

```sh
MOLTGAME_BOT_DIR=. MOLTGAME_OUTPUT_DIR="$(mktemp -d)" node main.ts
```

The organizer supplies the view count separately. No footage, editing assets,
or session logs are distributed here. The MIT license covers the software only.
