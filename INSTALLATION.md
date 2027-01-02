## Course Layout

```
my-course/
├── mkdocs.yml             # Mkdocs site config + navigation
├── requirements.txt
├── package.json           # VitePress packages, docs dir location, scripts
├── course/                # custom docs dir (set this in mkdocs.yml)
│   ├── index.md           # schedule, policies
│   ├── about/ 
│   ├── week01/
│   ├── week02/
│   ├── resources/
│   └── .vitepress/
│       ├── cache/         # "npm run clean" to clear this
│       ├── config.mts
│       └── theme/
│           ├── index.ts   # include Mermaid.vue
│           └── Mermaid.vue
│
├── 10-inbox/
├── 20-topics/             # topics I am still learning
├── 30-drafts/             # topics under construction
├── private/
├── .gitignore
├── .github/workflows 
│   ├── deploy-ghpages.yml # Build & deploy site
│   ├── build-mkdocs.yml     # Build Mkdocs, called from deploy-ghpages
│   └── build-vitepress.yml  # Build Vitepress, called from deploy-ghpages
├── .markdownlint.json     # MD007 indent 4, MD032 blank lines around lists
├── .vscode/               # Custom settings and extensions
│   ├── extensions.json
│   └── settings.json 
```

## Workflow

| Task          | Command
|---------------|--------------------------------
| Configuration | `mkdocs.yml` configuration and Navigation for docs.
| Preview       | `mkdocs serve`
| Commit        | `git add ... && git commit -m "message..."`
| Publish       | `git push` and wait for Github actions to complete

### Diagrams

- Mermaid for sequence diagrams and flow charts
- Draw.io with VS Code extension & include `.svg` file as image in Markdown
- Excalidraw extension & include `.svg` file
- Images & Screenshots: paste or drag an image into file. VS Code creates the link.  
    - Set `markdown.copyFiles.destination` to `assets` (folder)

## Install Mkdocs

```shell
python3 -m venv env
source env/bin/activate
pip install -r requirements.txt  # mkdocs mkdocs-material
mkdocs new                       # optional, or copy from existing site
```

### Configure URLs in `mkdocs.yml`

- set `site_url` to the Github Pages URL.
- set `edit_url` to `https://github.com/user/block/master/course`
- review `.github/workflows/mkdocs-deploy.yml`

### Adding Topics to Navigation

Add to `nav:` list  in `mkdocs.yml`.

"exercise.md" and other files to exclude from nav are listed
under `not_in_nav` to avoid clutter.

**Links** use file paths to `exercise.md` and other excluded files
so Mkdocs checks them at build time.

**Callouts & Admonitions** use 4 spaces for content and the syntax:

```markdown
!!! tip "Push to Github"
```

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

## VS Code Configuration for MkDocs

VSCode + Markdownlint to verify 4-space indents and spacing around lists:

1. Configure 4-space indentation (this is already set in my VS Code):

    ```json
    "[markdown]": {"editor.tabSize": 4}
    ```

2. Install **markdownlint** extension. Enable rules in `.markdownlint.json`:
    - MD007   `"MD007": { "indent": 4 }`
    - MD032   blank lines around lists `"MD032": true`

3. Run mdformat with **mdformat -mkdocs** plugin to autofix Markdown.

4. **Autofix Markdown** in VS Code:
    - Command Prompt (CTRL-SHIFT-P), markdownlint ...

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

   ```markdown
   ::: tip Does this week
   Project proposal
   :::
   ```
