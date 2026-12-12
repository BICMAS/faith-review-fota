# Faith year in review (Next.js)

A self-examination survey (2 Corinthians 13:5) with 21 questions across seven areas, and an instant result based on Revelation 3:14–20 (Cold, Lukewarm or Hot).

Everything runs in the browser. Answers are saved only in the visitor's own browser (localStorage) and are never sent anywhere. There is no backend or database.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # open http://localhost:3000
```

## Publish it

```bash
npm run build      # writes a static site to ./out
```

Upload the **contents** of the `out` folder to your web host (for example the folder for fotaonline.org/faith-review/). No Node server is needed.

If you publish into a sub-folder rather than the site root, add `basePath: "/faith-review"` (your folder name) to `next.config.ts` before building.

You can also deploy the project straight to Vercel or Netlify.

## Where things are

| File | What it holds |
| --- | --- |
| `lib/survey.ts` | The seven areas, the 21 questions, verses, next steps, answer scale and scoring bands |
| `components/Survey.tsx` | Survey steps, results page and the Revelation 3 wording |
| `components/RoseWindow.tsx` | The stained-glass window graphic |
| `app/globals.css` | All styling |
| `app/layout.tsx` | Page title, description and fonts |

Your logo: put the image in `public/` and add it where the comment in the header of `components/Survey.tsx` says.

Older iPhones are supported through the `browserslist` setting in `package.json` (Safari 13 and newer).
