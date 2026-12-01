## Mkdocs

```
source ../.venv/bin/activate
```

| Action             | Command          |
|--------------------|------------------|
| View Locally       | `mkdocs serve`   |
| Build to `site/`   | `mkdocs build`   |
| Deploy on Github   | `mkdocs gh-deploy`  |

`gh-deploy` won't work here.  Site uses a Github action to build GH Pages
when pushed to master or main.

## VitePress

Requires npm on path.

| Action             | Command          |
|--------------------|------------------|
| View Locally       | `npm run dev`    |
| Build to ?         | `npm run build`  |
| Preview site       | `npm run preview`|
| Clean cache        | `npm run clean`  |
```
