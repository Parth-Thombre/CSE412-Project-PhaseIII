BEGIN;

-- Fictional accounts for testing queries. The password markers disable sign-in.
INSERT INTO users (name, email, password_hash, role)
VALUES
    ('Demo Avery', 'cse412-demo-avery@asu.edu', '!', 'Student'),
    ('Demo Jordan', 'cse412-demo-jordan@asu.edu', '!', 'Student'),
    ('Demo Riley', 'cse412-demo-riley@asu.edu', '!', 'Student');

INSERT INTO tags (name)
VALUES ('PostgreSQL'), ('Next.js'), ('Python');

INSERT INTO projects (title, description, youtube_url, pdf_url, status, is_featured, semester)
VALUES
    ('Campus Study Room Finder',
     'Search campus study rooms by capacity and available equipment.',
     'https://www.youtube.com/watch?v=00000000001',
     'https://example.com/reports/study-room-finder.pdf',
     'Approved', TRUE, 'Fall 2026'),
    ('Student Org Event Planner',
     'Track events, venues, and attendance for student organizations.',
     'https://www.youtube.com/watch?v=00000000002',
     'https://example.com/reports/event-planner.pdf',
     'Approved', FALSE, 'Spring 2026'),
    ('Course Resource Exchange',
     'Organize course guides and study resources by subject.',
     'https://www.youtube.com/watch?v=00000000003',
     'https://example.com/reports/resource-exchange.pdf',
     'Pending', FALSE, 'Fall 2026');

INSERT INTO project_members (user_id, project_id, is_submitter)
SELECT u.user_id, p.project_id, m.is_submitter
FROM (VALUES
    ('cse412-demo-avery@asu.edu', 'Campus Study Room Finder', TRUE),
    ('cse412-demo-jordan@asu.edu', 'Campus Study Room Finder', FALSE),
    ('cse412-demo-jordan@asu.edu', 'Student Org Event Planner', TRUE),
    ('cse412-demo-riley@asu.edu', 'Course Resource Exchange', TRUE)
) AS m(email, title, is_submitter)
JOIN users AS u ON u.email = m.email
JOIN projects AS p ON p.title = m.title;

INSERT INTO project_tags (project_id, tag_id)
SELECT p.project_id, t.tag_id
FROM (VALUES
    ('Campus Study Room Finder', 'PostgreSQL'),
    ('Campus Study Room Finder', 'Next.js'),
    ('Student Org Event Planner', 'PostgreSQL'),
    ('Student Org Event Planner', 'Python'),
    ('Course Resource Exchange', 'Next.js')
) AS pt(title, tag_name)
JOIN projects AS p ON p.title = pt.title
JOIN tags AS t ON t.name = pt.tag_name;

INSERT INTO comments (body, user_id, project_id)
SELECT 'The room capacity filter makes it easy to compare spaces.', u.user_id, p.project_id
FROM users AS u
CROSS JOIN projects AS p
WHERE u.email = 'cse412-demo-riley@asu.edu'
  AND p.title = 'Campus Study Room Finder';

INSERT INTO upvotes (user_id, project_id)
SELECT u.user_id, p.project_id
FROM (VALUES
    ('cse412-demo-riley@asu.edu', 'Campus Study Room Finder'),
    ('cse412-demo-avery@asu.edu', 'Student Org Event Planner')
) AS v(email, title)
JOIN users AS u ON u.email = v.email
JOIN projects AS p ON p.title = v.title;

COMMIT;
