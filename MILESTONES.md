# Portfolio milestones

This log records reversible changes to the portfolio. The live website content is kept in `index.html`; the readability template revision changes CSS only.

## Preserved baseline

- Original portfolio baseline: `d850af4cb34f0e6e5d49d339c5dd45972c5ea3ac`
- Exact baseline restoration commit: `571abe110b959940ef80c784875245d34095a7a9`

## Current changes

| Commit | Change | Scope |
|---|---|---|
| `b6cc92538283bc7b6bb9efa60bc3557248490c03` | Typography size adjustment | CSS only |
| `51ab620e9b103c42d70686c27e0cebe890337e8e` | Readability-first professional template | CSS only; high-contrast typography, larger body copy, wider case-study text area, more whitespace, clearer cards and responsive layouts |

## Content-preservation check

For the readability-first template commit:
- `index.html` was not modified.
- All existing copy, headings, metrics, links, images, sections and assistant markup remain unchanged.
- Only `style.css` was changed in the website.

## Rollback

To return to the pre-template styling, revert the readability-first template commit:

```bash
git revert 51ab620e9b103c42d70686c27e0cebe890337e8e
git push origin main
```

To return to the original baseline, revert the visual-only commits in reverse order or restore the baseline commit recorded above. Keep commit history; do not force-push over it.
