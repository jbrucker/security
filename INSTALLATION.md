## Course Layout

```
my-course/
├── mkdocs.yml            # Mkdocs site config + navigation
├── requirements.txt
├── package.json          # VitePress packages and docs dir location
├── course/               # custom docs dir (set this in mkdocs.yml)
│   ├── index.md          # schedule, policies
│   ├── about/ 
│   ├── week01/
│   ├── week02/
│   ├── resources/
│   └── .vitepress/
│       ├── cache/        # "npm run clean" to clear this
│       ├── config.mts
│       └── theme/
│           ├── index.ts  # include Mermaid.vue
│           └── Mermaid.vue
│
├── 10-inbox/
├── 20-topics/            # topics I am still learning
├── 30-drafts/            # topics under construction
├── private/
├── .gitignore
├── .github/workflows
│   ├── deploy-mkdocs.yml
│   └── deploy-vitepress.yml
├── .markdownlint.json    # MD007 indent 4, MD032 blank lines around lists
├── .vscode/              # Custom settings and extensions
│   ├── extensions.json
│   └── settings.json 
```

## Workflow

| Task          | How to 
|---------------|--------------------------------
| Configuration | `mkdocs.yml` configuration and Navigation for docs.
| Creation      | Use VS Code + diagram tools
| Preview       | `mkdocs serve`
| Commit        | `git add ... && git commit -m "message..."`
| Publish       | `git push` and wait for GH Pages to update

### Diagrams

- Mermaid for sequence diagrams and flow charts
- Draw.io with VS Code extension & include `.svg` file as image in Markdown
- Excalidraw extension & include `.svg` file
- Images & Screenshots: paste or drag an image into file. VS Code creates the link.  Set `markdown.copyFiles.destination` to `assets` (folder)
  ```
  markdown.copyFiles.destination  to assets (folder)
  ```


## Install Mkdocs

```shell
python3 -m venv env
source env/bin/activate
pip install -r requirements.txt  # mkdocs mkdocs-material
mkdocs new                       # optional, or copy from existing site
```

MkDocs Files
```
my-course/
├── mkdocs.yml            # site config + navigation
├── course/               # custom documents location
│   ├── assets/
│       ├── extra.css     # optional
│
└── site/                 # created by "mkdocs build"
```

Configuration in `mkdocs.yml`:

- set `site_url` to the Github Pages URL.
- set `edit_url` to `https://github.com/user/block/master/course`
- review .github/workflows/mkdocs-deploy.yml

### Mkdocs Markdown Issues

1. Blank line before list items
2. Nested lists require 4 space indentation
3. Code or paragraph inside nested list indented 4 spaces as well
4. Admonition and tab content require 4 space indent

### Mermaid Processing in Mkdocs

When using the Material theme for Mkdocs, then add this to `mkdocs.yml`

```yml
markdown_extensions:
  - pymdownx.superfences:
      custom_fences:
        - name: mermaid
          class: mermaid
          format: !!python/name:pymdownx.superfences.fence_code_format
```

If **not** using Material for MkDocs, \
then add the [mkdocs-mermaid2-plugin](https://pypi.org/project/mkdocs-mermaid2-plugin/) extention:

```shell
(env)$  pip install mkdocs-mermaid2-plugin
```
and add this to `mkdocs.yml`

```yml
plugins:
  - search
  - mermaid2
```

### VS Code Configuration for MkDocs

1.  Configure 4-space indentation (this is already set in my VS Code):
    ```
    "[markdown]": {"editor.tabSize": 4}
    ```
2.  Install **markdownlint** extension. Enable rules in `.markdownlint.json`:
    * MD007   `"MD007": { "indent": 4 }`
    * MD032   blank lines around lists `"MD032": true
3.  Run mdformat with **mdformat -mkdocs** plugin to autofix Markdown.
4.  Autofix markdown in VS Code:
    * Command Prompt (CTRL-SHIFT-P), ...

## VitePress version


## Differences Between Mkdocs & VitePress

**Navigation** 
- `nav:` list in `mkdocs.yml`, `not_in_nav:` for pages to exclude
- multiple places in `course/vitepress/config.mts`

**Links** 
- Both have `/` anchored at document root (`course`)
- Mkdocs use file paths `../resources/references.md`, so MkDocs checks them at build time
- VitePress use file paths `/week1/introduction.md`

**Callouts** 
- Mkdocs uses admonition syntax `!!! tip "Due this week"`
- VitePress uses a `:::` block
   ```
   ::: tip Does this week
   Project proposal
   :::
   ```

- **Slides** are placeholder PDFs sitting in each week's folder, so there is no separate `public/` folder. Replace them with your real slides.

- **Guardrails for the spacing issue:** the markdownlint config and VS Code settings enforce 4-space indentation and blank lines around lists. Keeping `mkdocs serve` open in a browser is still the surest check.

