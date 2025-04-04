# gha-shared-e2e-fe

This is an example repo / GitHub Actions Setup for how to set up Playwright tests from a frontend repo (this repo) to be executed from a backend repo ([mechwire/gha-shared-e2e-fe](github.com/mechwire/gha-shared-e2e-fe)).

## Functionality

This supports...

1. Playwright tests triggered as part of Frontend PRs
   - Frontend hits a fixed, external server (represented by a "stubbed" env, for lack of hosted env)
2. Playwright tests triggered by a Backend repo
   - This is the same as the above, but meant to serve developers who are trying to validate their changes against a frontend
3. Playwright tests triggered by a Backend repo _which take semi-dynamic, localhost-served backends_
   - Frontend hits another server(s) on `localhost` (represented by "local" env).
     - **Caveat:**
       - This was only tested with 1 backend, though it theoretically should support multiple.
       - For GitHub actions, a locally-served backend needs its repo to be checked out and its dependencies to be set up.
         - In this project, it only works because both services are Node services and use identical versions. If not, it seems to be the case that you'd need to install Python dependencies, Go dependencies, etc.
         - It is recommended to go with approach 2 where possible (e.g. developer-exclusive environments).

## Why?

This is useful when

- making large backend changes
- supporting unclear contracts (GraphQL)
- user flows are long and tedious to test ad-hoc
- duplicating e2e (end-to-end) test content is undesirable, and it's deemed better to keep it in a single repo
  - Conversely, not having these tests runnable from a backend will lead to scenarios where Frontend discovers Backend has broken functionality, but it's Frontend developers who pay for the price in developer time.

### Do I recommend doing this in GitHub actions?

- Yes, if you can host your backend.
- Yes, if you can use custom Docker images (this seems to require self-hosted runners)
- Yes, if you can make the above happen.

Otherwise, installing the dependencies for a local backend to support your frontend is very tedious and not very clean.

## How?

1. In the frontend repo settings, allow GitHub Actions workflows to be shared.
   <img width="675" alt="Screenshot of PAT" src="https://github.com/user-attachments/assets/7faf72ec-0948-4f50-af56-49d36b6fecb3" />
2. Provision a PAT that can clone the frontend repository (this one). Note the limited permissions to read content in one repository.
   - This is because GitHub Action built-in tokens are scoped to the repo from which they originate.
     <img width="652" alt="Screenshot of created PAT" src="https://github.com/user-attachments/assets/9ab9a728-a62a-448a-953c-7c9fbd0497c0" />
3. In the reusable GitHub action, understand that you'll need to clone the frontend repo in your workflow.
   - Mind the path to the frontend repo at each step. It is a subfolder inside the directory where your parent repo is usually cloned.
   - Getting this path wrong will lead to many bugs.
4. Execute the e2e tests as normal!

## Future Work

- [ ] Redoing the local backend to be in a different GitHub Actions job, to create the pattern of 1 job per backend service.
- [ ] Proof of Concept for Playwright Tests that use Tags, to support multiple theoretical backends
  - **Use Case:** Some services depend on multiple backends, each of which serve different functionality in the primary service (the frontend). These should only run tests for the functionality they power.
