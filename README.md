# Computer Systems Security

This repo contains raw course material for "*Computer Systems Security*" at Kasetsart University, Bangkok, Thailand.

For KU students, the places to look are:

- Github Classroom is the main source for weekly syllabus and assignments
- [Class notes on Github.io][mkdocs] created with `Mkdocs`
- [Class notes on Github.io][vitepress] created with `Vitepress`

If you visit both the Mkdocs & Vitepress sites, which one do you prefer?
Please [let me know](mailto:jbrucker@gmail.com?subject=Feedback%20on%20course%20site)

[mkdocs]: https://jbrucker.github.io/security/ 
[vitepress]: https://jbrucker.github.io/security/vitepress/

---

## Organization of Course Content

*These are my personal notes*

1. Google Docs - for dynamic content used in class, templates for assignments
    - link docs to Google Classroom
2. Course Notes and Supplementary material on [github.io][mkdocs] or [formatted with Vitepress][vitepress]
    - detailed course notes
    - references
    - storage for articles and other material from the Internet
3. Diagrams
    - Mermaid. Has extension for Mkdocs or VitePress. Builtin to Quarto.
    - Vitepress extension doesn't work. Use Javascript instead.
    - VSCode "Markdown Preview Mermaid Support" extension
4. Other Graphics in Markdown
    - **Draw.io Integration** (VS Code extension) create `something.drawio.vsg` visually in VS Code and include it in Markdown file `![](something.drawio.svg)`
    - **Excalidraw extension** same idea using Excalidraw
    - **Pasting Screenshots** drag a screenshot into a Markdown file. VS Code generates an insert link automatically.
        - Set `markdown.copyFiles.destination` to the week's `assets` folder so that images are copied there.
    
Static site generators I considered:

- Mkdocs
- VitePress, formatting same as VS Code markdown
- Quarto, more elaborate site creation


## Organization

```
security/
├── .gitignore
├── mkdocs.yml            # site config + navigation
├── package.json          # Vitepress dependencies and scripts
├── code/                 # code for exercises, a separate repo(s)
├── course/
│   ├── index.md          # syllabus, schedule table, policies
│   ├── week01/
│   │   ├── index.md          # the weekly page
│   │   ├── threat-model.md   # a topic file
│   │   ├── exercise.md
│   │   └── assets/
│   ├── week02/
│   │   └── ...
│   ├── resources/        # books, articles, lab setup
│   └── .vitepress/       # Vitepress config, default location
├── 00-indox/             # unprocessed
├── 10-sources/           # material to use
├── 11-articles/
├── 20-topics/            # not yet a draft
├── 30-drafts/            # not yet a weekly topic
├── private/              # private notes, not published
├── site/                 # local site created by mkdocs
├── teaching/             # guides to teaching and technology
```
