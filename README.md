# DBMS ST2 practice

A practice site for a Database Management System test: multiple choice rounds with explained answers, and SQL coding steps that run on real MySQL.

It is a static site: plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Run it locally

You need Python 3 (any simple static file server works just as well).

```
git clone https://github.com/nikhil-partap/dbms-ce2-practice.git
cd dbms-ce2-practice
python -m http.server 8642
```

Then open http://localhost:8642 in a browser.

Opening `index.html` directly from the file system also works for the multiple choice rounds, but use the server so that everything loads the same way as on a host.

## What works locally

- **Multiple choice rounds:** fully. Pick one of the two placeholder profiles and start.
- **Progress:** saved in that browser only. A local copy never syncs with any server and asks for no PIN.
- **SQL coding steps:** the questions, hints and model solutions show. Run and Submit send your code to a MySQL runner through a relay function that belongs to the original deployment, so they need an internet connection and may stop working at any time. To be independent of it, copy a step's "Tables and data" script into your own MySQL and run your answer there.

## Files

| Path | What it is |
|---|---|
| `index.html` | Loads the styles, the question files and the app |
| `app.js` | The whole app: rounds, SQL steps, progress, sign-in |
| `style.css` | Light and dark themes |
| `topics/*.js` | Question sets, one file per topic |
| `topics/22-testpad.js` | The SQL steps with their test cases (generated, do not edit by hand) |
| `tools-build-ladder.js` | Rebuilds `topics/22-testpad.js` |
| `supabase.sql` | Database setup for online progress (optional) |

## Add or change questions

Each file in `topics/` pushes one set into `TOPICS`. A multiple choice question looks like this, with the correct option always first (the app shuffles them):

```js
{ l: 1, q: "Question text", o: ["Correct answer", "Wrong", "Wrong", "Wrong"], w: ["Explanation step 1", "Step 2"], tip: "One line to remember" }
```

`l` is the level, 1 (easy) to 3 (tricky). A new file must also be added to the list in `index.html`.

The SQL steps are written in `tools-build-ladder.js`. After editing them, rebuild the generated file (needs Node.js 18 or newer and an internet connection, because each model solution is run to record its expected output):

```
node tools-build-ladder.js
```

## Online progress (optional)

The hosted copy keeps progress in a Supabase database behind a PIN. To set that up for your own copy:

1. Create a Supabase project and run `supabase.sql` in its SQL editor.
2. Add one row per profile: `insert into public.dbms_progress (username) values ('some-name');`
3. Put your project's URL and publishable key in `SB_URL` and `SB_KEY` near the top of `app.js`.
4. Host the folder on any static host. The first PIN entered on the hosted site becomes its PIN.

Without this, the site still works; progress just stays in the browser.
