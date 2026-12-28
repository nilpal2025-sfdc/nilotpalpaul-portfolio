# Portfolio change milestones

This repository is updated in reversible, named milestones. Each milestone is a separate commit on `main`; use GitHub's **Revert** action on the relevant commit to undo only that milestone. To restore the exact pre-redesign site, revert the redesign commits in reverse order until the baseline commit below is reached.

## Baseline checkpoint

- Baseline commit: `d850af4cb34f0e6e5d49d339c5dd45972c5ea3ac`
- Baseline state: portfolio before the engagement redesign.
- Baseline includes: editorial portfolio, existing case-study content, Writing & Perspectives, and Ask Nilotpal assistant.

## Planned milestones

1. Homepage and visitor journeys — clarify positioning and help different visitors navigate to relevant content.
2. Case-study storytelling — add structured problem, leadership focus and evidence summaries without introducing unverified outcomes.
3. AI Product Playground — add interactive, explicitly fictional workflow examples.
4. Ask Nilotpal improvements — role-based question starters and clearer visitor paths.
5. Writing, experience and navigation polish — topic filters, featured LinkedIn writing, expandable career details, reading progress and back-to-top controls.

## Rollback guidance

- Undo one milestone: revert that milestone's commit.
- Undo the entire redesign: revert milestones 5, 4, 3, 2 and 1 in reverse chronological order.
- The baseline commit remains in Git history and is not overwritten.
- GitHub Pages deploys after each commit. If a deployment fails, the last successful deployment remains the live version until a successful deployment completes.

The exact commit hashes are recorded below after the implementation milestones are completed.
