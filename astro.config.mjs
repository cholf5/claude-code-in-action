// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cholf5.github.io',
  base: '/claude-code-in-action',
  markdown: {
    smartypants: false,
    syntaxHighlight: false,
  },
});
