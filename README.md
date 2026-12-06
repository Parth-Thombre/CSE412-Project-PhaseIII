# CSE 412 Project Showcase

The Project Showcase is a web app for browsing and sharing student database projects from CSE 412. It uses Next.js, React, and Tailwind CSS for the website, and Prisma to connect to the PostgreSQL database we built in Phase 2.

## Run the app locally

Use Node.js 22.12 or later in the Node 22 line, or Node.js 24. Start PostgreSQL before setting up the app. You can use either pgAdmin 4 or the PostgreSQL command-line tools for database setup.

### 1. Clone the repository

```bash
git clone https://github.com/Parth-Thombre/CSE412-Project-PhaseIII.git
cd CSE412-Project-PhaseIII
```

### 2. Set up the database

If you already have the seven Phase 2 tables, you can point the app at that database. For a fresh demo, create an empty database such as `cse412_project` and choose one setup method:

- **pgAdmin 4:** Open the Query Tool for the new database. Run [the Phase 2 schema](database/phase02_schema.sql), then run [the demo seed script](database/demo_seed.sql) once.
- **Command line with PostgreSQL 18:** Restore [the demo dump](database/demo_dump.sql), which includes both the schema and the sample rows. Replace the database name and username if needed.

  ```bash
  psql -X -v ON_ERROR_STOP=1 -h localhost -U postgres -d cse412_project -f database/demo_dump.sql
  ```

For an older PostgreSQL version, run the schema and seed scripts instead of restoring the PostgreSQL 18 dump.

### 3. Configure the environment

If you are setting up a fresh clone, copy [`.env.example`](.env.example) to `.env`. Fill in both values:

- `DATABASE_URL` points to your PostgreSQL database. Use your local username, password, host, port, and database name. Percent-encode any special characters in the password, such as `@`.
- `SESSION_SECRET` signs login sessions and must be at least 32 characters long. Run `openssl rand -hex 32` and paste its output as the value.

Keep `.env` local. It is ignored by Git.

### 4. Install dependencies, seed demo accounts, and start the app

```bash
npm ci
npm run db:generate
npm run db:check
npm run db:seed-accounts
npm run dev
```

`db:check` prints a row count for each of the seven tables. `db:seed-accounts` creates or resets the local **Test Student** and **Test Admin** accounts and prints their sign-in details. Use these accounts with local demo data.

Open the [gallery](http://localhost:3000/) in your browser. To manage submissions, sign in as **Test Admin** and open the [admin dashboard](http://localhost:3000/admin). If Next.js prints a different port, use the address printed in the terminal.

To run a production build locally, use `npm run build` followed by `npm start` with the same database and environment setup.

## Try the project workflow

1. **Query:** Open the public gallery and search for an approved project. You can also filter by technology or semester.
2. **Insert:** Sign in as **Test Student**, open **My projects**, and select **Submit a project**. The new project appears in your list as Pending.
3. **Update:** Select **Edit** from **My projects**, change a field, and save. The edited project returns to Pending review. An admin can approve, reject, or feature projects from the dashboard. Approved projects appear in the public gallery and signed-in users can comment or upvote.
4. **Delete:** In **My projects**, delete a test submission you own, confirm the prompt, and check that it disappears from the list.

The sample projects use placeholder PDF and YouTube URLs. Add working links to any project you plan to open during the demo.

Run `npm run db:test-crud` to verify the four operations directly through Prisma. The check rolls back its temporary rows. See the [CRUD feature notes and demo sequence](docs/person-3-crud.md) for more detail.

## Database design summary

We kept the Phase 2 schema. The main tables are `users`, `projects`, `tags`, and `comments`. Each uses an auto-generated integer primary key. Foreign keys connect each comment to its author and project. The `project_members`, `project_tags`, and `upvotes` tables use composite primary keys to prevent duplicate relationships.

PostgreSQL checks required fields, unique emails and tag names, project statuses, and which projects may be featured. A partial unique index allows at most one primary submitter for each project. The app creates a project and its submitter membership in the same transaction. It also hashes passwords, checks administrator permissions, and shows only approved projects in the public gallery.

## Using Prisma in the application

Import `prisma` from `lib/prisma.ts` in server-side Next.js code on the Node.js runtime. For example, a gallery query can use `prisma.project.findMany({ where: { status: "Approved" } })`. Run `npm run db:generate` as part of the application build setup.

Use the SQL files to initialize PostgreSQL. Prisma maps the existing tables, while the Phase 2 SQL defines the PostgreSQL CHECK constraints and partial unique index. Keep those SQL definitions when updating the schema.
