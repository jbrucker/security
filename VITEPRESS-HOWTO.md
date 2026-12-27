# How to Configure VitePress for Course Material

## Excluding Pages

- Exclude a page from navigation and sidebar. Page is still accessible through its URL.
- Exclude a page from build entirely.

1. **Exclude via page front matter** - used by `vitepress-sidebar` plugin

    ```yaml
    ---
    title: Internal use only
    exclude: true
    ---
    ```
    and in VitePress config file:

    ```typescript
    export default defineConfig(
      withSidbar(
        { ... },
        { excludeFilesByFrontmatterFieldName: 'exclude' }
      )
    );
    ```


## Requirement

I like the appearance of VitePress and the more standard Markdown, but creating the navigation bar in VitePress seems to be less well documented and more tedious than with MkDocs.

Features I like in MkDocs are:

- top level sections shown as tabs
- subsection can have its own page, so selecting the section show the page, rather than requiring all content inside a section
- subsections are collapsable
- the current page table of contents (TOC) can be disployed on the nav bar under the current page, instead of consuming space on the right side.  (I wish I could toggle this behavior while the site is running.)

## Solution

The key is to distinguish between two things:

1. **Navigation structure:** The hierarchy of sections, subsections, and\
   pages. This can be generated automatically rather than maintained\
   manually.
2. **Navigation presentation:** How the navbar, sidebar, collapsible\
   sections, and table of contents are displayed. This can be customized\
   in VitePress.

Approach this by making the directory structure the authoritative\
definition of the course organization, and generating the navigation from it.

That avoids maintaining two separate representations of the same structure.

## 1. Mapping my preferred MkDocs features to VitePress

| Desired feature                        | VitePress approach                 |
| -------------------------------------- | ---------------------------------- |
| Top-level sections as tabs             | Navbar links                       |
| Selecting a section opens its own page | Section `index.md`                 |
| Subsections have their own pages       | Directory-based Markdown files     |
| Subsections are collapsible            | Sidebar `collapsed` setting        |
| Current page TOC in sidebar            | Custom theme or sidebar component  |
| Toggle TOC position                    | Custom theme with a display toggle |

The first four are supported by VitePress's standard configuration.
The last two require some customization.

## 2. Make the directory structure generate the sidebar

There is a third-party package specifically for this purpose:

[vitepress-sidebar][vitepress-sidebar] at <https://vitepress-sidebar.cdget.com/>

[vitepress-sidebar]: https://vitepress-sidebar.cdget.com/

It automatically scans your documentation directory and generates the
VitePress sidebar configuration.

Features include:

- Directory structure determines the hierarchy.
- Markdown filenames become navigation entries.
- Titles can be taken from Markdown headings or frontmatter.
- Sorting by filename, title, or explicit ordering.
- Excluding selected files and directories.
- Collapsible groups.
- Different sidebars for different sections.
- Automatic refresh when files are added or removed during development.

This is what one would want for a course website.

[image](https://www.google.com/s2/favicons?domain=https://vitepress-sidebar.cdget.com\&sz=32)

VitePress Sidebar+1

### Example directory structure

I would organize your course something like this:

```
docs/
│
├── index.md
│
├── course/
│   ├── index.md
│   ├── syllabus.md
│   └── schedule.md
│
├── lectures/
│   ├── index.md
│   ├── 01-introduction/
│   │   ├── index.md
│   │   ├── security-principles.md
│   │   └── security-models.md
│   │
│   ├── 02-threat-modeling/
│   │   ├── index.md
│   │   ├── stride.md
│   │   └── attack-trees.md
│   │
│   └── 03-access-control/
│       ├── index.md
│       ├── dac.md
│       └── mac.md
│
├── practical/
│   ├── index.md
│   ├── exercises/
│   └── tools/
│
└── resources/
    ├── index.md
    ├── readings/
    └── references.md
```

Every major section and lecture has an `index.md`.

> [Important] 
> the index page is actual content, not merely a navigation heading.

For example, selecting *Threat Modeling* in the sidebar can open its
overview page, which might contain:

- Introduction.
- Learning objectives.
- Summary of the lecture.
- Links to its individual topics.
- Required readings.
- In-class activities.

This is the behavior you described wanting from MkDocs.

### Installing automatic sidebar generation

```
npm install --save-dev vitepress-sidebar
```

Then, in `.vitepress/config.mts`:

```
import { defineConfig } from 'vitepress'
import { withSidebar } from 'vitepress-sidebar'

export default defineConfig(
  withSidebar(
    {
      title: 'Computer System Security',
      themeConfig: {
        nav: [
          { text: 'Course', link: '/course/' },
          { text: 'Lectures', link: '/lectures/' },
          { text: 'Practical', link: '/practical/' },
          { text: 'Resources', link: '/resources/' }
        ]
      }
    },
    {
      documentRootPath: 'docs',
      collapseDepth: 2,
      sortMenusByFrontmatterOrder: true
    }
  )
)
```

This is an example configuration; check the current plugin options
when implementing it.

The important point is that the sidebar is generated automatically,
while the navbar contains just four manually maintained entries.

You could add or remove dozens of lecture pages without changing the
navigation configuration.

## **3. Top-level sections as tabs**

VitePress already supports this through its `themeConfig.nav` setting.

For example:

```
nav: [
  { text: 'Course', link: '/course/' },
  { text: 'Lectures', link: '/lectures/' },
  { text: 'Practical', link: '/practical/' },
  { text: 'Resources', link: '/resources/' }
]
```

The links point to the respective `index.md` files.

This gives you the top-level navigation bar you want.

One difference from MkDocs Material is that VitePress treats the navbar\
and sidebar as separate configurations. The navbar does not automatically\
derive its entries from the sidebar.

This is not a serious deficiency. There are relatively few top-level sections, 
and the automatic sidebar generator eliminates most of the maintenance.

If you want a single source of truth for both, you can define the four\
sections in a small JavaScript array and generate both configurations\
from that array.

[image](https://www.google.com/s2/favicons?domain=https://vitepress.dev\&sz=32)


## **4. Collapsible subsections and section landing pages**

VitePress supports collapsible sidebar groups natively.

For example:

```
sidebar: [
  {
    text: 'Threat Modeling',
    link: '/lectures/02-threat-modeling/',
    collapsed: false,
    items: [
      {
        text: 'STRIDE',
        link: '/lectures/02-threat-modeling/stride'
      },
      {
        text: 'Attack Trees',
        link: '/lectures/02-threat-modeling/attack-trees'
      }
    ]
  }
]
```

This achieves two things:

1. Clicking the section title takes the student to its landing page.
2. The section's individual topics can be expanded or collapsed.

The `collapsed` property controls the initial state:

- `false`: expanded initially.
- `true`: collapsed initially.

Students can expand and collapse the group themselves.

One detail worth mentioning: the `link` property on the group and its\
`items` property can be used together. This is what makes the section\
heading both navigable and expandable.

[image](https://www.google.com/s2/favicons?domain=https://vitepress.dev\&sz=32)


## **5. Moving the current-page TOC into the sidebar**

This is the one requirement that needs some customization.

VitePress's default behavior is to display the current page's outline\
(TOC) in the right-hand column.

It provides two relevant configuration options:

```
themeConfig: {
  aside: false,
  outline: [2, 3]
}
```

Actually, `aside: false` disables the right-hand outline altogether.\
The `outline` setting controls which heading levels are included.

There is also:

```
---
aside: left
---
```

This moves the aside to the left, but it does not integrate the TOC\
directly into the navigation sidebar as MkDocs does.

Documentation:
[VitePress default theme configuration](https://vitepress.dev/reference/default-theme-config).

### Solution: extend the default theme

VitePress provides an official mechanism for extending its default theme
using Vue components and layout slots.

One particularly useful slot is:

`sidebar-nav-after`

It allows you to insert additional content immediately after the\
navigation entries in the sidebar.

You could use it to insert the current page's TOC.

The basic architecture would be:

**VitePress sidebar**

LECTURES

**01. Introduction**

2\. Security Principles

3\. Security Models

**02. Threat Modeling**

STRIDE

Attack Trees

**On this page**

TOC

Introduction

Threat identification

STRIDE methodology

Risk assessment

The implementation would involve:

1. Create a Vue component that displays the current page's headings.
2. Obtain the headings using VitePress's page data or `useLayout()`.
3. Insert the component into the sidebar using the\
   `sidebar-nav-after` layout slot.
4. Disable the standard right-hand TOC when the sidebar version is active.

The relevant documentation:

- [Extending the default theme](https://vitepress.dev/guide/extending-default-theme)
- [VitePress runtime API](https://vitepress.dev/reference/runtime-api)

### **Making the TOC position selectable**

A runtime toggle for the TOC is feasible.

Create a small control with two choices:

**Table of contents position**

Left sidebarRight columnHidden

Illustrative control only; this is not connected to a VitePress site.

The actual implementation would use Vue state to control which TOC\
component is displayed. It could also remember the student's preference\
in browser storage.

This would require a little custom theme code, but it is a one-time\
development task, not something you would need to maintain for every\
lecture.

I would regard this as worthwhile customization.

## Overall Recommendation

Elements in favor of VitePress are:

| Requirement                     | Implementation                  |
| ------------------------------- | ------------------------------- |
| Top-level tabs                  | VitePress navbar                |
| Section landing pages           | `index.md`                      |
| Automatically generated sidebar | `vitepress-sidebar`             |
| Collapsible subsections         | Native VitePress functionality  |
| Sidebar ordering                | Directory names and frontmatter |
| Mermaid                         | Your existing integration       |
| Current-page TOC                | Custom sidebar component        |
| TOC position toggle             | Small custom theme extension    |
| Search                          | Built-in local search           |
| Publishing                      | GitHub Pages                    |

The one potential complication is the TOC customization. However,
VitePress explicitly supports extending its default theme, so this is
not an attempt to work around an inflexible framework.

**Implement the automatic sidebar first, without changing the theme.** 
- That should show how well the feature works in VitePress.
- If it works, it eliminates most navigation maintenance.

Then implement the sidebar TOC as a separate enhancement.

**Organization**: keep the sidebar generator's configuration and
your custom theme components in separate files. That way, changes to the
navigation structure won't interfere with the TOC implementation.
