# Auth, JWT, API Keys

```bash
npm run dev

npx drizzle-kit generate
npx drizzle-kit migrate

bru run create.yml author.yml update.yml --env dev
```

## Code History

- Use Bruno for api testing instead of postman
- the code in this repo is based on
  - https://youtu.be/U_D14T5TYuk?si=AAj_TM80hUh5mwvD

## Creation History

```bash
npm create hono@latest
cd hono-auth-web-dev

npm i zod @hono/standard-validator
npm i drizzle-orm@rc
npm i -D drizzle-kit@rc
npm i pg
npm i -D @types/pg
npm i dotenv

npm i -D vite
npm i -D @hono/vite-dev-server
npm i -D @hono/vite-build
```
