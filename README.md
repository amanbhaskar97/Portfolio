# Developer portfolio

One portfolio, two themes. Light is an open book: yellowed pages, a bookshelf behind, and pages that turn. Dark is a VS Code style editor with language logos, file tabs and a command palette. Both show the same content at the same addresses.

The developer in it, Ira Venn, is fictional. Replace the sample content before you publish.

## Run it

You need Node 24 and JDK 21. Maven is downloaded by the wrapper.

```powershell
# Terminal 1: API on http://localhost:8080
cd backend
$env:SPRING_PROFILES_ACTIVE = "dev"
.\mvnw.cmd spring-boot:run

# Terminal 2: site on http://localhost:5173
cd frontend
npm install
npm run dev
```

If `mvnw` can't find Java, open a new terminal so it picks up `JAVA_HOME`, or set that variable to your JDK folder.

## Make it yours

Everything on the site comes from [content/portfolio.json](content/portfolio.json). Edit it, then restart the API.

- Set `profile.sample` to `false` to remove the "sample" notes.
- `logo` is the name of a file in `frontend/src/assets/logos`. Add an SVG there for a new one.
- A skill links to a project when its `name` matches an entry in that project's `stack` exactly.
- `snippet.language` can be `java`, `typescript` or `python`.
- Change the name in `<title>` and the description in [frontend/index.html](frontend/index.html) too. Those are what link previews read.

The site also contains a copy of this file, so the content still appears if the API is down. Rebuild both parts after editing.

## Read contact messages

Messages are stored in an H2 database file at `backend/data`. With the `dev` profile running, open http://localhost:8080/h2-console and connect with:

- JDBC URL: `jdbc:h2:file:./data/portfolio`
- User: `sa`, with an empty password

Then run `select * from contact_message order by created_at desc`. No email is sent when a message arrives.

## Check changes

```powershell
cd backend;  .\mvnw.cmd verify
cd frontend; npm run lint; npm test; npm run build
```

## Deploy

Build with `npm run build` (output in `frontend/dist`) and `.\mvnw.cmd package` (a jar in `backend/target`).

| Setting | Where | Purpose |
|---|---|---|
| `VITE_API_URL` | Frontend build | API address, if it is on a different domain |
| `ALLOWED_ORIGINS` | API | Site addresses allowed to call it, separated by commas |
| `DATABASE_URL`, `DATABASE_USER`, `DATABASE_PASSWORD` | API | Database file location and login |
| `PORT` | API | Port, 8080 by default |

- Have the web host serve `index.html` for unknown paths, so links such as `/projects/ledgerline` open directly.
- Don't use the `dev` profile in production. It turns on the database console.
- Behind a reverse proxy, set `SERVER_FORWARD_HEADERS_STRATEGY=native`. Otherwise every visitor shares one contact form limit.

## Layout

```
content/    portfolio.json, the single source of content
backend/    Java 21, Spring Boot: content API and contact form
frontend/   React, TypeScript, Vite
  src/worlds/book/     light theme
  src/worlds/editor/   dark theme
  src/features/        theme switching, contact form
  src/api/             Axios client, TanStack Query hooks, Zod checks
```

Language logos are from [Devicon](https://devicon.dev) (MIT). They are trademarks of their owners.
