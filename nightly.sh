#!/usr/bin/env bash
# Lives through the days that have passed, stores them in the folder "life" and renews the page.
# Started every night by .github/workflows/keep.yml. If it ever stops, nothing breaks:
# the page only needs longer to start, and the next run makes up for everything.
warn() { echo "::warning::$1 The next run tries again."; }
live() { curl -fsSL --retry 5 --retry-all-errors "https://${GITHUB_REPOSITORY%/*}.github.io/${GITHUB_REPOSITORY#*/}/life/index.json?$(date +%s%N)" | grep -o '"pages":\[[0-9,]*' | grep -o '[0-9]*' | sort -n | tail -1; }

# 1. Bind the days that have passed. A second try helps if the internet hiccups.
node keep.mjs . || { sleep 60; node keep.mjs .; } || warn "Something could not be fetched."

# 2. Store them, but only if every file that the list names is really there.
node -e '
  const fs = require("fs"), list = JSON.parse(fs.readFileSync("life/index.json"));
  for (const k of ["page", "day"]) for (const n of list[k + "s"]) fs.accessSync(`life/${k}-${n}.bin`);
' || { echo "::error::The list of days does not fit the files. Nothing was stored."; exit 1; }
# Beside them lie small files, so that a visitor only loads what they look at. If one is missing, the list
# stops naming them: the page then reads the whole days, as it used to, and the next run lays them out again.
node -e '
  const fs = require("fs"), f = "life/index.json", list = JSON.parse(fs.readFileSync(f)), m = list.more; if (!m) process.exit(0);
  const all = [...m.n.flatMap((n) => ["far-" + n, "gist-" + n]), ...Array.from({ length: m.old }, (_, d) => "old-" + d), ...m.past.map((c) => "past-" + c)];
  const gone = all.filter((k) => !fs.existsSync("life/" + k + ".bin")); if (!gone.length) process.exit(0);
  delete list.more; fs.writeFileSync(f, JSON.stringify(list)); console.log("missing:", gone.join(" ")); process.exit(1);
' || warn "Some of the small files are missing."
git add -A life
if git diff --cached --quiet; then
  echo "Nothing new to store."
else
  git config user.name "github-actions[bot]"
  git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
  # Only the newest commit of this kind is kept, otherwise the repository would grow by more than 2 MB every night.
  if [ "$(git log -1 --format=%s)" = "Nightly update" ]; then again="--amend --reset-author"; else again=""; fi
  { git commit -q --allow-empty $again -m "Nightly update" && git push -q --force-with-lease origin "HEAD:$GITHUB_REF_NAME"; } || warn "The new days could not be stored."
fi

# 3. See to it that visitors get the new day. The push usually sets that going by itself; if nothing has happened after a while, ask for it.
newest=$(ls life | sed -n 's/^page-\([0-9]*\)\.bin$/\1/p' | sort -n | tail -1)
arrived() { for i in $(seq "$1"); do [ "$(live)" = "$newest" ] && return 0; sleep 15; done; return 1; }
arrived 10 || { gh api --silent -X POST "repos/$GITHUB_REPOSITORY/pages/builds" || warn "The page could not be renewed."; arrived 20; }

# 4. GitHub switches a timetable off after 60 days without any activity. This keeps it on.
gh api --silent -X PUT "repos/$GITHUB_REPOSITORY/actions/workflows/keep.yml/enable" || warn "The timetable could not be confirmed."

# 5. Complain only if visitors really get an old page. GitHub then sends the owner a mail.
today=$(( ($(date -u +%s) - $(date -u -d 2026-12-25 +%s)) / 86400 ))
now=$(live)
echo "The live page is at day ${now:-0}, today is day $today."
[ $(( today - ${now:-0} )) -le 3 ] || { echo "::error::The live page is $(( today - ${now:-0} )) days behind."; exit 1; }

# 6. Or if the small files could not be made: every visitor then loads all old days. Everything else is stored by now.
grep -q '"more":' life/index.json || { echo "::error::The small files are missing. Visitors load all old days."; exit 1; }
