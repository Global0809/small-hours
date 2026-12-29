# Small Hours

A living city inside a pocket watch. One of our hours is one of their years. The people there are born, fall in love, invent things and grow old, whether somebody is watching or not, and real news from our world reaches them.

Since 29 December 2026, 13:00 UTC, they build whatever they like, for as long as they like: every plan is their own, and none is used twice. The red **LIVE** button shows the building sites as they are at this very second.

From 30 December 2026, 07:00 UTC, everybody there has a small brain of their own. It starts out empty and learns from what happens to them, and thoughts travel from friend to friend and from parents to children. **Their head** on a person's card shows what is in it.

**Open it: https://global0809.github.io/small-hours/**

It runs in the browser, best on a computer with a graphics card. The first start can take up to a minute.

## Looking after the page

`index.html` is the complete world. Everybody who opens it sees the same people at the same moment, because the city lives by the clock and by the news. Nothing has to run for that.

A free nightly job on GitHub (`nightly.sh`, started by `.github/workflows/keep.yml`) binds the days that have passed into the folder `life`, so that the page starts quickly. Beside the days (`day-`, `page-`) it lays small files (`far-`, `gist-`, `near-`, `old-`, `past-`), so that a visitor only loads what they look at: the land from afar first, a house when they come near it, an old day when they open it. By hand it is `node keep.mjs .` (Node 20 or newer). If nobody does it, the page still works; it only needs about three seconds longer to start for every day that has passed.

The nightly job replaces its own last commit. Before changing anything by hand, fetch first and start from `origin/main`; never force a push.

## Credits

- three.js, MIT licence, copyright the three.js authors
- Daily events and what the people read: Wikipedia (Portal:Current events, the article of the day, On this day), CC BY-SA 4.0
