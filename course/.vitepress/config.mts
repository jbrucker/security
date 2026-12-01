import { defineConfig } from 'vitepress';
import { withSidebar } from 'vitepress-sidebar';

// This causes errors. fastdom imports undefined module "default"
// import { withMermaid } from 'vitepress-plugin-mermaid'

// Add one entry per week. Reordering weeks = reordering this list.
const weeks = [
  { text: 'Week 1: Introduction',          link: '/week01/' },
  { text: 'Week 2: Encryption',            link: '/week02/' },
];

const vitePressConfig = {
  title:       'Computer Systems Security',
  description: 'Course material for 219411/204437',

  // GitHub Pages serves at https://<user>.github.io/<repo>/
  // Set base to '/<repo>/' there. Use '/' for your own web server root.
  //base: '/security/',
  base: '/security/vitepress/',
  cleanUrls: true,
  lastUpdated: true,

  // Slides (PDFs) live in course/public/slides/ and may not exist yet
  ignoreDeadLinks: [/\.pdf$/],

  // Turn ```mermaid blocks into a <Mermaid> component
  markdown: {
    config(md) {
      const fence = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        if (token.info.trim() === 'mermaid') {
          return `<Mermaid code="${encodeURIComponent(token.content)}" />`
        }
        return fence(tokens, idx, options, env, self)
      }
    },
  },

  themeConfig: {
    nav: [
      { text: 'Syllabus',  link: '/index' },
      { text: 'Week 1',   link: '/week01/' },
      { text: 'Resources', link: '/resources/' },
      { text: 'About',     link: '/about/course-description' },
    ],
    search: { provider: 'local', options: { detailedView: true } },
    outline: { level: [2, 3] },
    docFooter: { prev: false, next: false },
  },
};

// Configuration of vitepress-sidebar extension
const vitePressSidebarOptions = {
  documentRootPath: '/course/',
  collapsed: false,
  capitalizeFirst: true,
  sortMenusByFrontmatterOrder: true,
  useTitleFromFrontMatter: true
  // frontmatterTitleFieldName: 'navtitle' - alternative field to use in nav
};

export default defineConfig(
        withSidebar(vitePressConfig, vitePressSidebarOptions) );
