# gha-shared-e2e-fe

This is an example repo / GitHub Actions Setup for how to set up Playwright tests from a frontend repo (this repo) to be executed from a backend repo (mechwire/gha-shared-e2e-fe).

This supports 2 modes:
* Frontend hits an external server (represented by a "stubbed" env, for lack of hosted env). This is the one triggered by the frontend repository.
* Frontend hits another server on `localhost` (represented by "local" env). This is the one triggered by the backend repository.

## Why?

* Sometimes your specific project is easiest tested with e2e tests, e.g. GraphQL usage, tedious user flows, etc.
* Duplicating e2e (end-to-end) test content is not desirable; it should stay with the party that 'owns' it and should 'sync' or otherwise be importable to secondary parties
* Despite the above, e2e tests cannot be solely broken by the frontend; it's important to give the backend the accountability to ensure their changes do not break production. It's not fair for the frontend to be "discovering" (in e2e tests) issues created by the backend.

## How?

1. In the frontend repo settings, allow GitHub Actions workflows to be shared.
    <img width="675" alt="Screenshot of PAT" src="https://github.com/user-attachments/assets/7faf72ec-0948-4f50-af56-49d36b6fecb3" />
2. Provision a PAT that can clone the frontend repository (this one). Note the limited permissions to read content in one repository.
    - This is because GitHub Action built-in tokens are scoped to the repo from which they originate.
        <img width="652" alt="Screenshot of created PAT" src="https://github.com/user-attachments/assets/9ab9a728-a62a-448a-953c-7c9fbd0497c0" />
3. In the reusable GitHub action, understand that you'll need to clone the frontend repo in your workflow.
   - Mind the path to the frontend repo at each step. Getting this path wrong will lead to many bugs.
4. Execute the e2e tests as normal!
