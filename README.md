# gha-shared-e2e-fe

Pattern for triggering Playwright Frontend tests from a backend repository. Frontend portion

This is an example repo for how to set up Playwright tests from a frontend repo (this repo) to be executed from a backend repo (mechwire/gha-shared-e2e-fe).

* Why?
    - Sometimes your specific project is easiest tested with e2e tests, e.g. GraphQL usage, tedious user flows, etc.
    - Duplicating e2e (end-to-end) test content is not desirable; it should stay with the party that 'owns' it and should 'sync' to secondary parties
* How? In the backend repository's GitHub action, you must
    0. Provision a PAT that can
        a. This is because GitHub Action built-in tokens are scoped to the repo from which they originate.
    1. Clone the frontend repo.
      a. Mind the path to the frontend repo. Getting this path wrong will lead to many bugs.
    2. Execute the e2e tests as normal.
