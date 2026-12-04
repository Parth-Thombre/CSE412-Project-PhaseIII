-- CSE 412 Project Showcase - Phase 02
-- Relational Schema Implementation

BEGIN;

-- 1. Registered students and administrators
CREATE TABLE users (
    user_id         INTEGER GENERATED ALWAYS AS IDENTITY,
    name            VARCHAR(100) NOT NULL,
    email           VARCHAR(255) NOT NULL,
    password_hash   VARCHAR(255) NOT NULL,
    role            VARCHAR(10) NOT NULL DEFAULT 'Student',

    CONSTRAINT pk_users PRIMARY KEY (user_id),
    CONSTRAINT uq_users_email UNIQUE (email),
    CONSTRAINT chk_users_name_not_blank
        CHECK (LENGTH(BTRIM(name)) > 0),
    CONSTRAINT chk_users_asu_email
        CHECK (email ~* '^[A-Z0-9._%+-]+@asu\.edu$'),
    CONSTRAINT chk_users_role
        CHECK (role IN ('Student', 'Admin'))
);

-- 2. Student database projects
CREATE TABLE projects (
    project_id      INTEGER GENERATED ALWAYS AS IDENTITY,
    title           VARCHAR(200) NOT NULL,
    description     TEXT NOT NULL,
    youtube_url     VARCHAR(500) NOT NULL,
    pdf_url         VARCHAR(500) NOT NULL,
    created_date    TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status          VARCHAR(10) NOT NULL DEFAULT 'Pending',
    is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
    semester        VARCHAR(20) NOT NULL,

    CONSTRAINT pk_projects PRIMARY KEY (project_id),
    CONSTRAINT chk_projects_title_not_blank
        CHECK (LENGTH(BTRIM(title)) > 0),
    CONSTRAINT chk_projects_description_not_blank
        CHECK (LENGTH(BTRIM(description)) > 0),
    CONSTRAINT chk_projects_youtube_url
        CHECK (youtube_url ~* '^https?://(www\.)?(youtube\.com|youtu\.be)/.+'),
    CONSTRAINT chk_projects_pdf_url
        CHECK (pdf_url ~* '^https?://.+'),
    CONSTRAINT chk_projects_status
        CHECK (status IN ('Pending', 'Approved', 'Rejected')),
    CONSTRAINT chk_projects_featured_only_if_approved
        CHECK (is_featured = FALSE OR status = 'Approved'),
    CONSTRAINT chk_projects_semester
        CHECK (semester ~ '^(Spring|Summer|Fall) [0-9]{4}$')
);

-- 3. Technology tags such as PostgreSQL, Next.js, and Python
CREATE TABLE tags (
    tag_id          INTEGER GENERATED ALWAYS AS IDENTITY,
    name            VARCHAR(100) NOT NULL,

    CONSTRAINT pk_tags PRIMARY KEY (tag_id),
    CONSTRAINT uq_tags_name UNIQUE (name),
    CONSTRAINT chk_tags_name_not_blank
        CHECK (LENGTH(BTRIM(name)) > 0)
);

-- 4. Comments written by registered users on projects
CREATE TABLE comments (
    comment_id      INTEGER GENERATED ALWAYS AS IDENTITY,
    body            TEXT NOT NULL,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_id         INTEGER NOT NULL,
    project_id      INTEGER NOT NULL,

    CONSTRAINT pk_comments PRIMARY KEY (comment_id),
    CONSTRAINT fk_comments_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_comments_project
        FOREIGN KEY (project_id)
        REFERENCES projects(project_id)
        ON DELETE CASCADE,
    CONSTRAINT chk_comments_body_not_blank
        CHECK (LENGTH(BTRIM(body)) > 0)
);

-- 5. Many-to-many relationship between users and projects
CREATE TABLE project_members (
    user_id         INTEGER NOT NULL,
    project_id      INTEGER NOT NULL,
    is_submitter    BOOLEAN NOT NULL DEFAULT FALSE,

    CONSTRAINT pk_project_members PRIMARY KEY (user_id, project_id),
    CONSTRAINT fk_project_members_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_project_members_project
        FOREIGN KEY (project_id)
        REFERENCES projects(project_id)
        ON DELETE CASCADE
);

-- Limits each project to one primary submitter.
CREATE UNIQUE INDEX uq_project_members_one_submitter
    ON project_members(project_id)
    WHERE is_submitter = TRUE;

-- 6. Many-to-many relationship between projects and technology tags
CREATE TABLE project_tags (
    project_id      INTEGER NOT NULL,
    tag_id          INTEGER NOT NULL,

    CONSTRAINT pk_project_tags PRIMARY KEY (project_id, tag_id),
    CONSTRAINT fk_project_tags_project
        FOREIGN KEY (project_id)
        REFERENCES projects(project_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_project_tags_tag
        FOREIGN KEY (tag_id)
        REFERENCES tags(tag_id)
        ON DELETE CASCADE
);

-- 7. Users may upvote projects, but only once per project
CREATE TABLE upvotes (
    user_id         INTEGER NOT NULL,
    project_id      INTEGER NOT NULL,

    CONSTRAINT pk_upvotes PRIMARY KEY (user_id, project_id),
    CONSTRAINT fk_upvotes_user
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_upvotes_project
        FOREIGN KEY (project_id)
        REFERENCES projects(project_id)
        ON DELETE CASCADE
);

-- Indexes improve common joins and lookups on foreign-key columns.
CREATE INDEX idx_comments_user_id ON comments(user_id);
CREATE INDEX idx_comments_project_id ON comments(project_id);
CREATE INDEX idx_project_members_project_id ON project_members(project_id);
CREATE INDEX idx_project_tags_tag_id ON project_tags(tag_id);
CREATE INDEX idx_upvotes_project_id ON upvotes(project_id);

COMMIT;
