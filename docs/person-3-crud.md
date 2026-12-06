# Person 3: Project submission and CRUD

## Feature descriptions

**Create project.** Signed-in students submit a project title, description, semester, YouTube demo link, PDF write-up link, and optional comma-separated technology tags. The server validates required fields, length limits, and URL formats. It saves the project with Pending status and creates the submitter membership in the same transaction. New tags are reused when present and created when needed.

**Read and query projects.** The public gallery queries approved projects and supports text search, technology and semester filters, and sorting by recent activity or upvotes. The My Projects view queries only projects submitted by the signed-in student and displays review status, tags, comments, and upvote totals.

**Update project.** The original submitter can edit their project from My Projects. Server-side ownership checks protect the update. Saving updates the project fields and tags, clears featured status, and returns the project to Pending review so the revised content is reviewed before appearing in the public gallery.

**Delete project.** The original submitter can delete their project from My Projects. The database cascades the deletion to its comments, votes, memberships, and project-tag links. Other users cannot delete that project through the server action.

**Comment and upvote.** Signed-in users can add a 2–2,000 character comment and toggle one upvote per approved project. Composite database keys prevent duplicate votes. Visitors can read comments and vote totals; sign-in is required to participate.

**Validation and feedback.** Browser constraints and server-side validation enforce required fields, character limits, and URL formats. Form errors appear next to the form. Successful create, update, delete, and comment actions show confirmation or updated database values.

## Screenshot captions

1. **Project submission form.** A signed-in student enters project details, resource links, semester, and technology tags before submitting for review.
2. **Submission validation.** The form reports a missing or invalid value and keeps the project from being saved until the input is corrected.
3. **My Projects list.** The submitter sees their saved project, Pending review status, activity totals, and edit and delete actions.
4. **Edit project.** The submitter updates saved project details; after saving, the changes are stored and the project returns to Pending review.
5. **Project detail interactions.** A signed-in viewer posts a comment and toggles an upvote; the resulting comment and count are visible on the project page.
6. **Public gallery query.** Approved database records appear in the searchable, filterable gallery with sort-by-upvotes support.

## Video demonstration sequence

Sign in as a student, submit a new project, and show it in My Projects with Pending status. Edit a field and save, then show the updated value. Demonstrate a validation error with an invalid URL or missing field. Delete the test submission and show that it disappears from My Projects. For an approved project, add a comment, toggle an upvote on and off, and show the updated comment and count. Finish by searching or filtering the public gallery to demonstrate the read/query operation.
