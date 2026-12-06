# CSE 412 Project Showcase

The Project Showcase is a web application for browsing and sharing student database projects. This repository's database setup uses the seven PostgreSQL tables from Phase 2.

## Local database setup

1. Install Node.js 22.12 or newer in the Node 22 line, or use Node.js 24. Install PostgreSQL and start the server. pgAdmin 4 is optional for managing the database.
2. If your Phase 2 database already has all seven tables, use that database and continue to step 3. To start from scratch, create an empty PostgreSQL database such as `cse412_project`.
   - In pgAdmin 4, open the Query Tool for the new database and run `database/phase02_schema.sql`. Then run `database/demo_seed.sql` once to add sample rows.
   - Alternatively, restore the ready-to-use dump into the empty database with `psql -X -v ON_ERROR_STOP=1 -h localhost -U postgres -d cse412_project -f database/demo_dump.sql`. The dump was generated with PostgreSQL 18. For older versions, use the two setup scripts.
3. Copy `.env.example` to `.env` and update `DATABASE_URL` with your own PostgreSQL username, password, host, port, and database name. If the password contains URL-reserved characters such as `@`, percent-encode them in the URL. Keep `.env` local.
4. From the repository root, run:

   ```bash
   npm ci
   npm run db:generate
   npm run db:check
   ```

The last command prints a count for each of the seven tables. A fresh setup with the included demo data reports 3 users, 3 projects, 3 tags, 1 comment, 4 project memberships, 5 project tags, and 2 upvotes. The demo rows use fictional accounts and placeholder PDF and YouTube URLs. Create test accounts through the application's auth flow when it is ready and use working links for the recorded demo.

## Project CRUD demo

Signed-in students can submit projects, manage their submissions from **My projects**, and add comments or toggle upvotes on approved projects. New and edited projects enter Pending review. After configuring `.env` and initializing the schema, run `npm run db:test-crud` to exercise project Insert, Update, Query, and Delete operations inside a transaction that rolls back its temporary rows. Person 3's feature descriptions, screenshot captions, and CRUD video sequence are in [`docs/person-3-crud.md`](docs/person-3-crud.md).

## Database design summary

We kept the Phase 2 schema. The main tables are `users`, `projects`, `tags`, and `comments`. Each uses an auto-generated integer primary key. Foreign keys connect each comment to its author and project. The `project_members`, `project_tags`, and `upvotes` tables use composite primary keys to prevent duplicate relationships.

PostgreSQL checks required fields, unique emails and tag names, project statuses, and which projects may be featured. A partial unique index allows at most one primary submitter for each project. The submission flow should create the project and its submitter membership together in a transaction. The application handles administrator permissions, password hashing, and which projects appear in the public gallery.

## Using Prisma in the application

Import `prisma` from `lib/prisma.ts` in server-side Next.js code on the Node.js runtime. For example, a gallery query can use `prisma.project.findMany({ where: { status: "Approved" } })`. Run `npm run db:generate` as part of the application build setup.

Use the SQL files to initialize PostgreSQL. Prisma maps the existing tables, while the Phase 2 SQL defines the PostgreSQL CHECK constraints and partial unique index. Keep those SQL definitions when updating the schema.
