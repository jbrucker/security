import { defineConfig } from 'vitepress';
import { withSidebar } from 'vitepress-sidebar';

// "withMermaid" causes errors. fastdom imports undefined module "default"
// import { withMermaid } from 'vitepress-plugin-mermaid'

const vitePressConfig = {
  title:       'Computer Systems Security',
  description: 'Course material for 204437/219411',

  // GitHub Pages serves at https://<user>.github.io/<repo>/
  // Set base to '/<repo>/' there. Use '/' for your own web server root.
  //base: '/security/',
  base: '/security/vitepress/',
  cleanUrls: true,
  lastUpdated: true,
  // ignoreDeadLines: true,  // to ignore all
  // slides (PDFs) may not exist yet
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
      };
      // Insert front matter `title:` as an H1 if the page has no H1 of its own
      md.core.ruler.after('inline', 'frontmatter-title-h1', (state) => {
        const fm = state.env.frontmatter;
        if (!fm?.title || fm.layout === 'home') return;
        if (state.tokens.some((t) => t.type === 'heading_open' && t.tag === 'h1')) return;

        const open = new state.Token('heading_open', 'h1', 1);
        open.markup = '#';
        const inline = new state.Token('inline', '', 0);
        inline.content = fm.title;
        const text = new state.Token('text', '', 0);
        text.content = fm.title;
        inline.children = [text];
        const close = new state.Token('heading_close', 'h1', -1);
        close.markup = '#';

        state.tokens.unshift(open, inline, close);
      })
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
  useTitleFromFrontmatter: true,
  excludeFilesByFrontMatterFieldName: 'exclude',
  //frontmatterTitleFieldName: 'navtitle',  // alternative field to use in nav
  // Glob pattern to exclude files from nav
  excludeByGlobPattern: [
    'draft/',
    'exercises/',
    'README.md',
    '**-solution.md',
    'solution/'
  ]
};


export default defineConfig(
        withSidebar(vitePressConfig, vitePressSidebarOptions) );
