# Bug Reports

Environment for all: local, Chrome, http://localhost:3000. 
Test accounts `1@test.com` / `2@test.com`, password `Test123`.

**Expected:** Redirect to `/login`.
**Actual:** Full campaign details (name, budget, targeting) are shown.
**Test:** `test_logged_out_user_is_redirected_to_login`



---

## BUG-000:  

**Severity:** Critical (Fails pnpm build)
**Steps**
1. Run pnpm build to build the project in VS Code terminal

**Expected:** Build should complete without errors
**Actual:** Error: `./src/lib/mock-db.ts`
`182:5  Error: '_userId' is defined but never used.  @typescript-eslint/no-unused-vars`

---

## BUG-001: Campaign detail page is readable without a session
**Severity:** Critical (data exposure)
**Steps**
1. Log in as `1@test.com`, open `/customer/campaigns/1`.
2. Click **Log Out** (`SESSION_TOKEN` cookie is removed).
3. Open `/customer/campaigns/1` again.

**Expected:** Redirect to `/login`.
**Actual:** Full campaign details (name, budget, targeting) are shown.
**Test:** `test_logged_out_user_is_redirected_to_login`

---

## BUG-002: Users can view other users' campaigns by URL
**Severity:** Critical
**Steps**
1. Log in as `1@test.com`.
2. Open `/customer/campaigns/3` (owned by `2@test.com`).

**Expected:** 404 (or 403).
**Actual:** "Campaign Three" opens in the edit form.
**Note:** Saving is correctly blocked
**Test:** `test_user_cannot_view_others_campaign`

---

## BUG-003: Password check is case-insensitive
**Severity:** High (security)
**Steps:** Log in as `1@test.com` with `test123`, `TEST123`, or `tEST123`.
**Expected:** "Username or password is incorrect."
**Actual:** Login succeeds.
**Test:** `test_validate_password_case_sensitivity`

---

## BUG-004: "I forgot my password" link does nothing
**Severity:** Medium
**Steps:** Open `/login`, click **I forgot my password**.
**Expected:** A reset-password page or flow.
**Actual:** Only a request to `/login?_rsc=...`; the page doesn't change.
**Test:** `test_validate_forgot_password` 

---

## BUG-005: Editing a campaign swaps its start and end dates
**Severity:** High (data corruption)
**Steps**
1. Create a campaign (start earlier than end).
2. Open it, change only the name, save.
3. Compare Start/End in the list.

**Expected:** Dates unchanged.
**Actual:** Start and end values are swapped.

---

## BUG-006: Edited devices are not saved
**Severity:** High
**Steps:** Edit a campaign, change **Devices**, save, reopen.
**Expected:** New devices persisted.
**Actual:** Old devices remain; the save appears to succeed.

---

## BUG-007: Unauthenticated create/update shows a generic error instead of redirecting to login
**Severity:** Medium
**Steps:** For `/customer/campaigns/create` to create new campaign or `/customer/campaigns/1` to updated campaign 1 with no session.
**Expected:** Redirect to `/login`.
**Actual:** Shows error "Something went wrong, your campaign couldn't be updated right now. Please try again soon."; no redirect.
**Test:** `test_logged_out_user_is_redirected_to_login`

---

## BUG-008: Updating another user's or a nonexistent campaign appears to succeed
**Severity:** Medium
**Steps:** Submit an update for campaign id `3` as user 1, or for id `999`.
**Expected:** An error and no success redirect.
**Actual:** The action redirects to the list as if saved; nothing changed.
**Test:** `test_unknown_campaign_id_redirects_to_404`

---

## BUG-009: Strict Session timeout 
**Severity:** Medium
**Steps:** Stay logged in for 30 mins with no activity
**Expected:** User should be logged out after 30 mins and routed to login page 
**Actual:** User continues to stay logged in 

---

## Observations (lower priority)

- **Redundant elements:** `SIGN IN` button is still present on sign-in form Page. `CAMPAIGNS` present on Campaigns page.

 **Campaign Details Form:**
- Date message mismatch: error says "on or after start date" but same-day campaigns are not accepted.
- Campaign Budget field is not type-checked: values like `abc` or `-5` pass validation.
- No user prompts after creating and saving edited campaigns to indicate successful creation/updation.
- No intuitive navigation options on campaign details form to go back/cancel update.
  E.g. Cancel or back button should be present at the bottom next to Create Campaign/Save Campaign button to enable navigation away from the page.
- No format indicators for Geography fields on campaign details form. (Ideally these should be prepopulated dropdowns) 
  E.g. Country name could be USA or United States - Needs format checking. Zip Code could be ##### or #####-####.
- No indication of mandatory fields using asterisk * on campaign details page.
- Browser autofill styling turns the field blue and cuts off the field labels.
- No x button to deselect the selected options in the multiple-select dropdowns like Publishers, Devices, etc.
- Duplicate campaign names are allowed

**Logout**
- No prompt to confirm if the logout action was intentional. A user may accidentally click logout and be logged out from the application.

**Login
- No autofill suggestion fields for Login form fields