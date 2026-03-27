# MyStore — E-Commerce Frontend

Angular storefront for the NTI eCommerce project: **Bootstrap 5**, **ngx-translate** (English / Arabic), JWT auth with **`jwt-decode`**.

**GitHub:** [E-Commerce-Frontend](https://github.com/A-khalifaa/E-Commerce-Frontend)

This app was generated with [Angular CLI](https://github.com/angular/angular-cli) 21.x.

## Tech stack

- Angular 21 · TypeScript
- Bootstrap 5
- `@ngx-translate/core` & `@ngx-translate/http-loader`
- RxJS · Angular Router · reactive forms
- `jwt-decode`

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS) and npm
- Backend API running — [E-Commerce-Backend](https://github.com/A-khalifaa/E-Commerce-Backend)  
  Point `src/environments/environment*.ts` at your API base URL and ensure the server’s `ALLOWED_ORIGINS` includes your dev URL (e.g. `http://localhost:4200`).

## Setup

```bash
cd myStore
npm install
```

Adjust **`src/environments/environment.ts`** (and **`environment.development.ts`** if used) for `apiUrl` / base URL.

## Development server

```bash
npm start
```

Same as `ng serve`. App: **http://localhost:4200/** — live reload on file changes.

## Build

```bash
npm run build
```

Artifacts go under **`dist/`** (see `angular.json` for the project output path).

## Tests

```bash
npm test
```

Uses the Angular test setup (e.g. Vitest per your Angular version).

## Code scaffolding

```bash
ng generate component component-name
ng generate --help
```

## Backend

All protected flows expect the REST API in **E-Commerce-Backend**. Start MongoDB and the Node server before testing checkout, auth, and admin features.

## Git (this folder as repo root)

If **`myStore`** is the root of your frontend repository:

```bash
cd path/to/myStore
git add .
git commit -m "Your message"
git push origin main
```

Ignore **`node_modules/`**, **`dist/`**, and local env files (Angular’s `.gitignore` already covers typical paths).

## More documentation

The parent **`FrontEnd/README.md`** describes the **FrontEnd** folder layout when the repo includes more than **`myStore`**.

## Author

Ahmed Khalifa — NTI eCommerce frontend.
