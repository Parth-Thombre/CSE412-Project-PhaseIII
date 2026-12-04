--
-- PostgreSQL database dump
--

\restrict wht1NtZA8sdvw6DeSR1XQoA4MQpVM4AijUC9yNaxmz3YffXKidRKtJtMTH0bO6t

-- Dumped from database version 18.6 (Homebrew)
-- Dumped by pg_dump version 18.6 (Homebrew)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: comments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.comments (
    comment_id integer NOT NULL,
    body text NOT NULL,
    created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    user_id integer NOT NULL,
    project_id integer NOT NULL,
    CONSTRAINT chk_comments_body_not_blank CHECK ((length(btrim(body)) > 0))
);


--
-- Name: comments_comment_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.comments ALTER COLUMN comment_id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.comments_comment_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: project_members; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.project_members (
    user_id integer NOT NULL,
    project_id integer NOT NULL,
    is_submitter boolean DEFAULT false NOT NULL
);


--
-- Name: project_tags; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.project_tags (
    project_id integer NOT NULL,
    tag_id integer NOT NULL
);


--
-- Name: projects; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.projects (
    project_id integer NOT NULL,
    title character varying(200) NOT NULL,
    description text NOT NULL,
    youtube_url character varying(500) NOT NULL,
    pdf_url character varying(500) NOT NULL,
    created_date timestamp with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    status character varying(10) DEFAULT 'Pending'::character varying NOT NULL,
    is_featured boolean DEFAULT false NOT NULL,
    semester character varying(20) NOT NULL,
    CONSTRAINT chk_projects_description_not_blank CHECK ((length(btrim(description)) > 0)),
    CONSTRAINT chk_projects_featured_only_if_approved CHECK (((is_featured = false) OR ((status)::text = 'Approved'::text))),
    CONSTRAINT chk_projects_pdf_url CHECK (((pdf_url)::text ~* '^https?://.+'::text)),
    CONSTRAINT chk_projects_semester CHECK (((semester)::text ~ '^(Spring|Summer|Fall) [0-9]{4}$'::text)),
    CONSTRAINT chk_projects_status CHECK (((status)::text = ANY ((ARRAY['Pending'::character varying, 'Approved'::character varying, 'Rejected'::character varying])::text[]))),
    CONSTRAINT chk_projects_title_not_blank CHECK ((length(btrim((title)::text)) > 0)),
    CONSTRAINT chk_projects_youtube_url CHECK (((youtube_url)::text ~* '^https?://(www\.)?(youtube\.com|youtu\.be)/.+'::text))
);


--
-- Name: projects_project_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.projects ALTER COLUMN project_id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.projects_project_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: tags; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.tags (
    tag_id integer NOT NULL,
    name character varying(100) NOT NULL,
    CONSTRAINT chk_tags_name_not_blank CHECK ((length(btrim((name)::text)) > 0))
);


--
-- Name: tags_tag_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.tags ALTER COLUMN tag_id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.tags_tag_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: upvotes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.upvotes (
    user_id integer NOT NULL,
    project_id integer NOT NULL
);


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    user_id integer NOT NULL,
    name character varying(100) NOT NULL,
    email character varying(255) NOT NULL,
    password_hash character varying(255) NOT NULL,
    role character varying(10) DEFAULT 'Student'::character varying NOT NULL,
    CONSTRAINT chk_users_asu_email CHECK (((email)::text ~* '^[A-Z0-9._%+-]+@asu\.edu$'::text)),
    CONSTRAINT chk_users_name_not_blank CHECK ((length(btrim((name)::text)) > 0)),
    CONSTRAINT chk_users_role CHECK (((role)::text = ANY ((ARRAY['Student'::character varying, 'Admin'::character varying])::text[])))
);


--
-- Name: users_user_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

ALTER TABLE public.users ALTER COLUMN user_id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.users_user_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Data for Name: comments; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.comments (comment_id, body, created_at, user_id, project_id) FROM stdin;
1	The room capacity filter makes it easy to compare spaces.	2026-12-04 13:28:19.793234-07	3	1
\.


--
-- Data for Name: project_members; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.project_members (user_id, project_id, is_submitter) FROM stdin;
1	1	t
2	2	t
2	1	f
3	3	t
\.


--
-- Data for Name: project_tags; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.project_tags (project_id, tag_id) FROM stdin;
2	1
1	1
3	2
1	2
2	3
\.


--
-- Data for Name: projects; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.projects (project_id, title, description, youtube_url, pdf_url, created_date, status, is_featured, semester) FROM stdin;
1	Campus Study Room Finder	Search campus study rooms by capacity and available equipment.	https://www.youtube.com/watch?v=00000000001	https://example.com/reports/study-room-finder.pdf	2026-12-04 13:28:19.793234-07	Approved	t	Fall 2026
2	Student Org Event Planner	Track events, venues, and attendance for student organizations.	https://www.youtube.com/watch?v=00000000002	https://example.com/reports/event-planner.pdf	2026-12-04 13:28:19.793234-07	Approved	f	Spring 2026
3	Course Resource Exchange	Organize course guides and study resources by subject.	https://www.youtube.com/watch?v=00000000003	https://example.com/reports/resource-exchange.pdf	2026-12-04 13:28:19.793234-07	Pending	f	Fall 2026
\.


--
-- Data for Name: tags; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.tags (tag_id, name) FROM stdin;
1	PostgreSQL
2	Next.js
3	Python
\.


--
-- Data for Name: upvotes; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.upvotes (user_id, project_id) FROM stdin;
1	2
3	1
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (user_id, name, email, password_hash, role) FROM stdin;
1	Demo Avery	cse412-demo-avery@asu.edu	!	Student
2	Demo Jordan	cse412-demo-jordan@asu.edu	!	Student
3	Demo Riley	cse412-demo-riley@asu.edu	!	Student
\.


--
-- Name: comments_comment_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.comments_comment_id_seq', 1, true);


--
-- Name: projects_project_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.projects_project_id_seq', 3, true);


--
-- Name: tags_tag_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.tags_tag_id_seq', 3, true);


--
-- Name: users_user_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_user_id_seq', 3, true);


--
-- Name: comments pk_comments; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.comments
    ADD CONSTRAINT pk_comments PRIMARY KEY (comment_id);


--
-- Name: project_members pk_project_members; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_members
    ADD CONSTRAINT pk_project_members PRIMARY KEY (user_id, project_id);


--
-- Name: project_tags pk_project_tags; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_tags
    ADD CONSTRAINT pk_project_tags PRIMARY KEY (project_id, tag_id);


--
-- Name: projects pk_projects; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.projects
    ADD CONSTRAINT pk_projects PRIMARY KEY (project_id);


--
-- Name: tags pk_tags; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT pk_tags PRIMARY KEY (tag_id);


--
-- Name: upvotes pk_upvotes; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.upvotes
    ADD CONSTRAINT pk_upvotes PRIMARY KEY (user_id, project_id);


--
-- Name: users pk_users; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT pk_users PRIMARY KEY (user_id);


--
-- Name: tags uq_tags_name; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tags
    ADD CONSTRAINT uq_tags_name UNIQUE (name);


--
-- Name: users uq_users_email; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT uq_users_email UNIQUE (email);


--
-- Name: idx_comments_project_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_comments_project_id ON public.comments USING btree (project_id);


--
-- Name: idx_comments_user_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_comments_user_id ON public.comments USING btree (user_id);


--
-- Name: idx_project_members_project_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_project_members_project_id ON public.project_members USING btree (project_id);


--
-- Name: idx_project_tags_tag_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_project_tags_tag_id ON public.project_tags USING btree (tag_id);


--
-- Name: idx_upvotes_project_id; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_upvotes_project_id ON public.upvotes USING btree (project_id);


--
-- Name: uq_project_members_one_submitter; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX uq_project_members_one_submitter ON public.project_members USING btree (project_id) WHERE (is_submitter = true);


--
-- Name: comments fk_comments_project; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.comments
    ADD CONSTRAINT fk_comments_project FOREIGN KEY (project_id) REFERENCES public.projects(project_id) ON DELETE CASCADE;


--
-- Name: comments fk_comments_user; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.comments
    ADD CONSTRAINT fk_comments_user FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE CASCADE;


--
-- Name: project_members fk_project_members_project; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_members
    ADD CONSTRAINT fk_project_members_project FOREIGN KEY (project_id) REFERENCES public.projects(project_id) ON DELETE CASCADE;


--
-- Name: project_members fk_project_members_user; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_members
    ADD CONSTRAINT fk_project_members_user FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE CASCADE;


--
-- Name: project_tags fk_project_tags_project; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_tags
    ADD CONSTRAINT fk_project_tags_project FOREIGN KEY (project_id) REFERENCES public.projects(project_id) ON DELETE CASCADE;


--
-- Name: project_tags fk_project_tags_tag; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.project_tags
    ADD CONSTRAINT fk_project_tags_tag FOREIGN KEY (tag_id) REFERENCES public.tags(tag_id) ON DELETE CASCADE;


--
-- Name: upvotes fk_upvotes_project; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.upvotes
    ADD CONSTRAINT fk_upvotes_project FOREIGN KEY (project_id) REFERENCES public.projects(project_id) ON DELETE CASCADE;


--
-- Name: upvotes fk_upvotes_user; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.upvotes
    ADD CONSTRAINT fk_upvotes_user FOREIGN KEY (user_id) REFERENCES public.users(user_id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict wht1NtZA8sdvw6DeSR1XQoA4MQpVM4AijUC9yNaxmz3YffXKidRKtJtMTH0bO6t
