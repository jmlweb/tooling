import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import starlightLlmsTxt from 'starlight-llms-txt';

// https://astro.build/config
export default defineConfig({
  site: 'https://jmlweb.github.io',
  base: '/tooling',
  integrations: [
    starlight({
      title: 'jmlweb-tooling',
      description:
        'Shared configuration packages for modern JavaScript and TypeScript projects',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/jmlweb/tooling',
        },
      ],
      plugins: [
        starlightLlmsTxt({
          projectName: 'jmlweb-tooling',
        }),
      ],
      sidebar: [
        {
          label: 'Home',
          link: '/',
        },
        {
          label: 'Getting Started',
          link: '/getting-started',
        },
        {
          label: 'Guides',
          items: [
            {
              label: 'Migrate to Oxc',
              link: '/guides/migrate-to-oxc',
            },
          ],
        },
        {
          label: 'Oxfmt',
          items: [
            {
              label: 'base',
              link: '/oxfmt/base',
            },
          ],
        },
        {
          label: 'Oxlint',
          items: [
            {
              label: 'base',
              link: '/oxlint/base',
            },
            {
              label: 'react',
              link: '/oxlint/react',
            },
            {
              label: 'node',
              link: '/oxlint/node',
            },
          ],
        },
        {
          label: 'TypeScript',
          items: [
            {
              label: 'base',
              link: '/typescript/base',
            },
            {
              label: 'node',
              link: '/typescript/node',
            },
            {
              label: 'react',
              link: '/typescript/react',
            },
            {
              label: 'nextjs',
              link: '/typescript/nextjs',
            },
            {
              label: 'astro',
              link: '/typescript/astro',
            },
          ],
        },
        {
          label: 'Testing',
          items: [
            {
              label: 'vitest',
              link: '/testing/vitest',
            },
          ],
        },
        {
          label: 'Build Tools',
          items: [
            {
              label: 'tsdown',
              link: '/build-tools/tsdown',
            },
          ],
        },
      ],
      customCss: [],
    }),
  ],
});
