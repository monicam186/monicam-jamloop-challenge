## Test Automation (Playwright + TypeScript)

End-to-end tests live in `src/tests/`. 
Supporting docs: [`docs/TEST_PLAN.md`](docs/TEST_PLAN.md) 
                 [`docs/BUG_REPORTS.md`](docs/BUG_REPORTS.md) 

### a. Setting up and running the tests

**Prerequisites:** Node 20+ and pnpm 9 (`corepack enable` or `npm i -g pnpm@9`).

```bash
pnpm install
pnpm exec playwright install chromium
pnpm exec playwright test
```

Playwright starts the app itself (`pnpm dev` locally, `pnpm build && pnpm start` when `CI=true`), or reuses a server already running on port 3000. To test another environment, set `BASE_URL`.

Useful variations:

```bash
pnpm exec playwright test test-login            # one spec file
pnpm exec playwright test -g "access control"   # by test title
pnpm exec playwright test --ui                  # interactive UI mode
pnpm exec playwright test --debug               # step through with the inspector
pnpm exec playwright show-report                # open the HTML report
```

Locally the browser runs headed; with `CI=true` it runs headless.

**How the suite is wired**

- `auth.setup.ts` logs in once as `1@test.com` and saves the session to `playwright/.auth/user.json` (git-ignored). Specs that need a logged-in user reuse it via `storageState`.
- The login, logout & homepage specs run in their own project because they test the login/logout flow itself and not needed for homepage.
- Page objects are in `src/tests/pages/`, shared data in `src/tests/test-data.ts`.

**Known-bug convention.** Tests for confirmed defects assert the *intended* behaviour and are marked `test.fail(true, "BUG: ...")`. The suite stays green while the bug exists and turns red once it's fixed, which is the cue to remove the marker. A green run therefore does **not** mean "no bugs"; see `docs/BUG_REPORTS.md`.

**Known limitations**

- The homepage screenshot baseline is macOS-only (`-darwin`). On Linux/CI, generate a baseline once (`--update-snapshots`) or exclude that test.
- `test_edit_campaign` is `test.fixme` until the bugs to save updated devices and start date/end date swap is fixed

### b. Why these workflows

I prioritised flows by risk and business impact. I automated flows around bugs and happy path scenarios.

1. **Authentication and session (login, logout).** It's also where the worst defects were (case-insensitive passwords, forgot password link not working, campaign pages readable after logout).
2. **Access control between users.** One user able to view another user's campaign is highly critical bug. 
3. **Create and edit campaign.** This is the core business function that allows user to create and edit campaign.
4. **Navigation and error handling (unknown ids, header links).** Easy checks that catch application routing and valid failures for invalid ids.
5. **Homepage visual check.** A single low-cost smoke test for the landing page.

### c. What I'd add with more time

- **Campaign Form validation:** 1. Add checks for value retention after creating and editing the campaign field values
                                   E.g dates field values are retained correctly
                                2. Add checks for errors for each field when incomplete form in submitted
                                3. Type check for valid field values - e.g. budget should be Integer 
                            

- **Campaigns Page validation:** 4. Add checks to comparw campaigns table data with created/edited fields
                                 5. Campaigns Table schema validation
                                 6. Only current users campaigns are shown in Campaign table

- **User Access:** A user can't modify another user's campaign, direct URL access to edit and create while logged out.
- **Double-submit and duplicate names:** Rapid double-click on Create Campaign; clarify whether duplicate names are allowed.
- **Non-functional:** Accessibility, keyboard navigation, responsive and mobile viewports, Firefox and WebKit
- **API-level tests**: Check 200 OK Status, 303 for create campaign redirection, payload and response validations

### d. Organising the suite at hundreds of tests

- **Structure by feature:** `tests/auth/`, `tests/campaigns/`, `tests/access-control/`, each with its own specs, instead of one `tests folder`. Keep `pages/` for page objects and add `components/` for reusable widgets (date picker, multi-select) so locator logic lives in one place.
- **Independent, parallel-safe data:** every test creates uniquely named data so no test depends on another's output, so `serial` mode is not required
- **Tags for selection:** `@smoke`, `@regression`, `@known-bug` run with `--grep`. Known-bug tests reference their ticket id in the annotation so they could be traced.
- **Conventions enforced by lint and review:** No hard-coded waits, Shared constants in one module, etc.
- **Flake management:** retries only in CI, traces on first retry, a `@quarantine` tag for unstable tests and a flaky-test report dashboard reviewed regularly.
- **Test pyramid:** push logic-heavy checks (validation rules, server actions) down to unit or API tests and keep E2E for critical journeys, so the E2E count stays bounded.

### e. CI/CD integration

- **Setup GHA workflow.ymls**: Add workflow.yml file with steps to install dependencies, builds & starts the app, runs playwright suite and uploads HTML report with traces and screenshots on failure.
- **On Pull requests:** Run the `@smoke` subset for fast feedback (target under 5 minutes). Make it a required status check with branch protection.
- **On Merge to main:** Run full regression, sharded across a matrix (for example 4 shards)
- **Nightly schedule:** Run full suite across Chromium, Firefox and WebKit with failures posted to Slack and linked to Jira.
- **Deployments on higher envs:** Run the suite against the staging URL by setting `BASE_URL`.
- **Reporting:** Retain the HTML reports and track pass rate, duration and flaky tests over time.


