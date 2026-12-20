import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const courseJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Minimum Viable Biology: Bio x AI Speedrun for Machine Learning Engineers',
  description:
    'A top-down, code-first technical guide for AI/ML engineers: start with ESM-2, AlphaFold 3, Boltz-2, RFdiffusion, GRPO/RLVR, and Perturb-seq—then peel back evaluation leakage, wet-lab assays, evolution, central dogma, and molecular water physics.',
  url: 'https://bioai.georgesung.com',
  isAccessibleForFree: true,
  author: {
    '@type': 'Person',
    name: 'Jou-ching (George) Sung',
    url: 'https://georgesung.com',
  },
  educationalLevel: 'Advanced',
  inLanguage: 'en',
};

function rehypeExternalLinks() {
  return (tree) => {
    const walk = (node) => {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'element' && node.tagName === 'a') {
        const href = node.properties?.href;
        if (
          typeof href === 'string' &&
          /^https?:\/\//i.test(href) &&
          !href.startsWith('https://bioai.georgesung.com')
        ) {
          node.properties.target = '_blank';
          node.properties.rel = 'noopener noreferrer';
        }
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) walk(child);
      }
    };
    walk(tree);
  };
}

export default defineConfig({
  site: 'https://bioai.georgesung.com',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeExternalLinks],
  },
  integrations: [
    starlight({
      title: 'Minimum Viable Biology',
      tagline: 'Bio × AI Speedrun for Machine Learning Engineers',
      logo: {
        src: './src/assets/logo.svg',
      },
      description:
        'Top-down Bio × AI speedrun for ML engineers: ESM-2, AlphaFold 3, Boltz-2, RFdiffusion, GRPO/RLVR, Perturb-seq baselines, leakage traps, wet-lab assays, MSAs, central dogma, and molecular physics.',
      favicon: '/favicon.svg',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/georgesung/minimum-viable-biology',
        },
        {
          icon: 'external',
          label: 'georgesung.com',
          href: 'https://georgesung.com',
        },
      ],
      components: {
        Footer: './src/components/Footer.astro',
        Header: './src/components/Header.astro',
        SocialIcons: './src/components/SocialIcons.astro',
      },
      customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
      head: [
        {
          tag: 'script',
          attrs: {
            async: true,
            src: 'https://www.googletagmanager.com/gtag/js?id=G-JBMPXGG0W6',
          },
        },
        {
          tag: 'script',
          content:
            "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-JBMPXGG0W6');",
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:site_name',
            content: 'Minimum Viable Biology — Bio × AI for ML Engineers',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'author',
            content: 'Jou-ching (George) Sung',
          },
        },
        {
          tag: 'script',
          content:
            "try{if(localStorage.getItem('mvb-sidebar-collapsed')==='1')document.documentElement.dataset.sidebarCollapsed='true';}catch(e){}",
        },
        {
          tag: 'script',
          attrs: {
            type: 'application/ld+json',
          },
          content: JSON.stringify(courseJsonLd),
        },
      ],
      sidebar: [
        { label: 'Overview', slug: 'index' },
        {
          label: 'Part I — Bio × AI Stack Today',
          items: [
            { label: 'Ch 0. Bio × AI Stack & Scales', slug: '00-bio-ai-stack-map' },
            { label: 'Ch 1. Protein & Genomic LMs', slug: '01-bio-language-models' },
            { label: 'Ch 2. Structure & All-Atom Co-Folding', slug: '02-cofolding-and-affinity' },
            { label: 'Ch 3. Generative Biodesign & Screening', slug: '03-generative-biodesign' },
            { label: 'Ch 4. RLVR, Reward Hacking & Agents', slug: '04-rlvr-and-bio-agents' },
            { label: 'Ch 5. Single-Cell Models & Baselines', slug: '05-virtual-cells' },
          ],
        },
        {
          label: 'Part II — Evals & Data Reality',
          items: [
            { label: 'Ch 6. 3D Structure & ML Eval Traps', slug: '06-3d-structures-and-eval-traps' },
            { label: 'Ch 7. Wet-Lab Assays & Data Formats', slug: '07-wetlab-io-and-formats' },
          ],
        },
        {
          label: 'Part III — Under the Hood',
          items: [
            { label: 'Ch 8. Evolution, MSAs & Antibodies', slug: '08-evolution-and-msas' },
            { label: 'Ch 9. DNA, RNA & Gene Regulation', slug: '09-central-dogma' },
            { label: 'Ch 10. Molecular Physics in Water', slug: '10-wetware-physics' },
          ],
        },
        {
          label: 'Part IV — Going Physical',
          items: [
            { label: 'Ch 11. Cloud Wet-Labs & Starter Builds', slug: '11-where-to-build-next' },
          ],
        },
      ],
    }),
  ],
});
