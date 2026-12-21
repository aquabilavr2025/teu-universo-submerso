# Repository instructions

Apply these instructions to every prompt in this repository.

## Start

- Read this file, the relevant documentation in `docs/` and the code involved.
- Check the current branch and working tree. Preserve the user's changes.
- Follow `docs/repair-roadmap.md` for the agreed repair sequence. Work on one feature at a time.

## Ponytail skills

- Before any code change, read and apply the `ponytail:ponytail` skill. Use its default full level unless the user specifies another.
- After all changes and local checks, read and apply `ponytail:ponytail-review` to the final diff. Fix confirmed issues and review the updated diff before delivery.
- If a skill is unavailable, report it and follow the same minimal-change and review principles locally.

## Work locally

- Implement, run tests, build, inspect screenshots and validate changes locally.
- Do not create GitHub Actions, workflows, pipelines or other remote automation.
- Use GitHub only to manage feature branches and open or update pull requests.
- Do not deploy, change live Google Sheets or merge pull requests. The owner merges.
- Before each new feature, confirm the previous PR is merged and the working tree is clean. Fetch `origin`, switch to `main`, and pull `origin main` with `--ff-only`. Create `codex/<feature>` from that updated `main`, then implement. If the update fails, stop and report it without resetting local work.
- When the user requests changes to an open or pending PR, update its existing branch.

## Validate and deliver

- Add tests for each changed behavior. Run `npm run check` locally and report failures accurately.
- The site is primarily used on smartphones. Ensure every change works on narrow screens and with touch input. Test affected flows at a smartphone viewport as well as desktop, including navigation, scrolling, dialogs and form controls where relevant.
- For visible changes, capture before/after screenshots using fixture data. Store evidence locally and include it in the PR when available.
- Include smartphone screenshots for visible changes.
- Update relevant documentation and the roadmap. Keep engineering documentation in English and customer-facing text in Portuguese.
- Commit and push the feature branch when requested. Use `docs/pr-template.md` for the PR description.
- Never claim a PR was opened or a check passed without verifying it.
