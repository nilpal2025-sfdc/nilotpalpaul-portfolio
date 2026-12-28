# Portfolio change milestones

This repository is updated in named, reversible milestones. The original working version is preserved in Git history, and every implementation phase has its own commit.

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
| 4 | `b017f82193e45b736ca007dc1c0841a0dd48182e` | Add guided Ask Nilotpal visitor perspectives and contextual questions from case studies and playground. |
| 5 | `e84ffcba678e379c033e5908e51d5f5109efc811` | Add Writing topic filters and LinkedIn essays, expandable career details, reading progress and back-to-top navigation. |
| 6 | `db07157edb6c99cd9c9092ae118503b57b2c5e80` | Refine case studies into challenge, strategic choices, leadership/execution and evidence. |
| 7 | `PENDING` | Record the completed milestone ledger and rollback instructions. |

## Rollback guidance

- **Undo the latest milestone:** revert its commit.
- **Undo one or more older milestones:** revert commits in reverse chronological order, starting with the latest milestone that touches the same files. This avoids overwriting later work.
- **Restore the original baseline:** revert milestones 7 through 1 and the checkpoint record, or reset the branch to the original baseline commit above.
- The original baseline commit is not modified or deleted.

Suggested local Git command for a single milestone:

```bash
git revert <milestone-commit-sha>
git push origin main
```

For a full rollback, revert the milestone commits in descending order (7, 6, 5, 4, 3, 2, 1, then the checkpoint record). Review each revert before pushing if there are any intervening changes.

## Deployment behaviour

GitHub Actions deploys the site from `main`. A commit is not considered live until the matching **Deploy portfolio to GitHub Pages** workflow completes successfully.
