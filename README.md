# mclaindevelopment.com

Ross McLain's portfolio site. Built with Next.js (App Router), React, TypeScript and Tailwind CSS, and hosted on Vercel.

## Run it

```bash
npm install
npm run dev
```

| Command             | What it does                      |
| ------------------- | --------------------------------- |
| `npm run dev`       | Starts the site on localhost:3000 |
| `npm run build`     | Makes the production build        |
| `npm start`         | Serves the production build       |
| `npm run typecheck` | Checks types                      |
| `npm test`          | Runs the tests                    |

## Pages

| Address         | Page                                                              |
| --------------- | ----------------------------------------------------------------- |
| `/`             | Home: name, tech stack and the branch timeline                    |
| `/portfolio`    | Every project, with a filter by tool. `/portfolio#slug` opens one |
| `/resume`       | Jobs, and the skills each one used                                |
| `/work-with-me` | Writes an email from the visitor's answers. Nothing is stored     |
| `/labs/[slug]`  | Unity games that run in the browser                               |

Addresses from older versions of the site redirect. The list is in `src/lib/redirects.ts`.

## Change the content

Everything the pages say is in `src/content`:

- `site.ts`: name, job title, headline, contact links and the resume PDF
- `projects.ts`: projects and case studies
- `timeline.ts`: the timeline on Home, newest first. The branch lines are drawn from the order of this list
- `resume.ts`: jobs, bullets and skills
- `inquiry.ts`: the choices on Work with me, and the email they write
- `tools.ts` and `tool-icons.json`: the tech stack rows, filters and icons
- `games.ts`: Unity builds in `public/unity`

Pictures go in `src/images`, so Next.js can size them for each screen.

To add a Mac app's download, give its entry in `projects.ts` a `link` and remove its `note`.
