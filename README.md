# Computer Systems Security

This repo contains course material for "*Computer Systems Security*" at Kasetsart University, Bangkok, Thailand.

For KU students, Github Classroom is the main access point for weekly syllabus and assignments.

This site is intended for notes, supplements, and reading material.

Formatted version of this site is on [Github Pages](https://jbrucker.github.io/security/).  I'm experimenting with 2 formatters:

- [Mkdocs](https://jbrucker.github.io/security/mkdocs/) 
- [VitePress](https://jbrucker.github.io/security/vitepress/)  

---

## Course Content

*These are my personal development notes*

1. Google Docs - linked to Google Classroom for this course
2. Markdown-based formatters
    - Mkdocs
    - VitePress, formatting same as VS Code markdown
    - Quarto
3. Diagrams in Markdown
    - Mermaid. Extension for Mkdocs or VitePress. Builtin to Quarto.
    - Use VSCode "Markdown Preview Mermaid Support"
4. Other graphics in Markdown
    - **Draw.io Integration** (VS Code extension) create `something.drawio.vsg` visually in VS Code and include it in Markdown file `![](something.drawio.svg)`
    - **Excalidraw extension** same idea using Excalidraw
    - **Pasting Screenshots** drag a screenshot into a Markdown file. VS Code generates an insert link automatically.
        - Set `markdown.copyFiles.destination` to the week's `assets` folder so that images are copied there.
    

## Organization

```
security/
├── .gitignore
├── mkdocs.yml            # site config + navigation
├── code/                 # code for exercises, a separate repo(s)
├── course/
│   ├── index.md          # syllabus, schedule table, policies
│   ├── week01/
│   │   ├── index.md          # the weekly page
│   │   ├── slides.md         # or slides.pdf
│   │   ├── exercise.md
│   │   └── assets/
│   ├── week02/
│   │   └── ...
│   └── resources/        # books, articles, lab setup
├── 00-indox/             # unprocessed
├── 10-sources/           # material to use
├── 11-articles/
├── 20-topics/            # not yet a draft
├── 30-drafts/            # not yet a weekly topic
├── private/              # your private notes, never published
├── site/                 # local site created by mkdocs
├── teaching/             # guides to teaching and technology
```


### Adding Topics to Navigation

Add to `nav:` list  in `mkdocs.yml`.

"exercise.md" and other files to exclude from nav are listed
under `not_in_nav` to avoid clutter.

**Links** use file paths to `exercise.md` and other excluded files
so Mkdocs checks them at build time.

**Callouts & Admonitions** use 4 spaces for content and the syntax:
```
!!! tip "Push to Github"
```


## Example VitePress Project Site

I'll build the project files now.

I've put the starter project in `security-course.zip`. I haven't run it, because this environment has no network access to install the npm packages. Unzip it and run:

```bash
cd security-course
npm install
npm run docs:dev
```

Then open `http://localhost:5173/security-course/`.

## Layout

```
security-course/
├── package.json
├── course/                        # your documents folder
│   ├── .vitepress/config.mts      # nav, sidebar, Mermaid
│   ├── index.md                   # syllabus + schedule table
│   ├── weeks/
│   │   ├── week01/ (index.md, exercise.md)
│   │   └── week02/ (index.md, exercise.md, assignment.md)
│   ├── resources/lab-setup.md
│   └── public/slides/             # put slide PDFs here
├── templates/week-template.md     # copy to start a new week
├── drafts/  notes/                # private, outside course/
└── .github/workflows/deploy.yml   # GitHub Pages deploy
```

## Things to know

- **Adding or reordering weeks:** edit the `weeks` array at the top of `config.mts`. Each week is one line.
- **Weekly template:** every week page has the same sections (Due this week, Before class, In class, After class, Key concepts). The "Due this week" box uses VitePress's `::: tip` and `::: warning` containers, so it stands out.
- **Diagrams:** each week has a Mermaid example, a flowchart in week 1 and a sequence diagram in week 2. Replace them with your own.
- **Slides:** the PDF links point to `/slides/week01.pdf` and so on. Put the files in `course/public/slides/`. Dead-link checking is disabled for PDFs so the build works before they exist.
- **Base path:** `base: '/security-course/'` suits GitHub Pages at `user.github.io/security-course/`. Change it to match your repo name, or to `'/'` if you host at a domain root.
- **Private material:** `drafts/` and `notes/` sit outside `course/`, so they can never be published. `notes/` is also in `.gitignore`.
- **Deploy:** push to `main` on GitHub and enable Pages with the source set to GitHub Actions. The included workflow builds and publishes the site. To use your own server instead, run `npm run docs:build` and rsync `course/.vitepress/dist/`.

The package versions in `package.json` are my best recollection of current ones, so if `npm install` complains, run `npm add -D vitepress vitepress-plugin-mermaid mermaid` to get the latest.

For Classroom, post one item per week with a link to that week's page, for example `.../weeks/02-week2/`, and attach the submission box there.
