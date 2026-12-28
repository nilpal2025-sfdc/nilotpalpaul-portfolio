# Portfolio change milestones

This repository is updated in named, reversible milestones. Each implementation phase is represented by a separate commit on `main`. The original working version is preserved in Git history.

## Baseline checkpoint

- **Original baseline commit:** `d850af4cb34f0e6e5d49d339c5dd45972c5ea3ac`
- **Checkpoint record commit:** `7e4b9532b223533deb998ee9928b902bf6a64e3e`
- Baseline state: the editorial portfolio before the engagement redesign.

## Implementation ledger

| Milestone | Commit | Scope |
|---|---|---|
| 1 | `25424a6a05ce2d4f601eb5e8b85adefe50473370` | Sharpen homepage positioning and add visitor journeys for recruiters, AI leaders and product peers. |
| 2 | `6bf5f6f6809472d37e39a742b7b711beb2bcf89f` | Add structured product case studies across Salesforce, Uber, PayPal, Ola and Naukri. |
| 3 | `f96a8792018bd1874b37845fabaaf4517cbeefbf` | Add the fictional-data AI Product Playground with HCP preparation and clinical-site comparison examples. |
| 4 | `b017f82193e45b736ca007dc1c0841a0dd48182e` | Add role-guided Ask Nilotpal visitor perspectives and contextual questions from the playground. |
| 5 | `e84ffcba678e379c033e5908e51d5f5109efc811` | Add Writing topic filters and LinkedIn essays, expandable career details, reading progress and back-to-top navigation. |
| 6 | `db07157edb6c99cd9c9092ae118503b57b2c5e80` | Refine case studies into challenge, strategic choices, leadership/execution and evidence. |
| 7 | `ea92d362afb63dfc1f80469833c4cbfd3b9563b3` | Record the implementation ledger and initial rollback instructions. |
| 8 | `6ef2efe86e99bbe7694c854023f3a96066b5df2a` | Restore contextual Ask Nilotpal entry points across all five case studies. |
| 9 | `8cef5d37d067c548409f8577ed6b1322acb41199` | Record the final milestone ledger and rollback sequence. |

## Registry maintenance

The registry's final correction is committed immediately after milestone 9. Its exact commit SHA is the latest `MILESTONES.md` update on `main`; this avoids a self-referential commit hash inside the file. The complete branch history remains the source of truth.

## Rollback guidance

- **Undo one milestone:** revert that milestone's commit.
- **Undo multiple milestones:** revert commits in reverse chronological order, starting with the newest milestone that touches the same files.
- **Restore the original baseline:** revert milestones 9 through 1 and the checkpoint record, or reset the branch to the original baseline commit above.
- The original baseline commit is not modified or deleted.

For a single milestone, from a local clone:

```bash
git revert <milestone-commit-sha>
git push origin main
```

For a full rollback, revert commits in descending order (9, 8, 7, 6, 5, 4, 3, 2, 1, then the checkpoint record). Review each revert before pushing if there are intervening changes.

## Deployment behaviour

GitHub Actions deploys the site from `main`. A change is considered live only when the matching **Deploy portfolio to GitHub Pages** workflow completes successfully.
