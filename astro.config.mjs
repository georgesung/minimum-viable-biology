import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const courseJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Minimum Viable Biology: Bio x AI Speedrun for Machine Learning Engineers',
  description:
    'A code-first technical guide teaching molecular biology, biophysics, wet-lab assays, structural evaluation traps, co-folding, generative protein design, and RLVR post-training to AI/ML engineers.',
  url: 'https://bioai.georgesung.com',
  author: {
    '@type': 'Person',
    name: 'George Sung',
    url: 'https://georgesung.com',
  },
  educationalLevel: 'Advanced',
  inLanguage: 'en',
};

export default defineConfig({
  site: 'https://bioai.georgesung.com',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    starlight({
      title: 'Minimum Viable Biology',
      tagline: 'A Code-First Bio × AI Speedrun for Machine Learning Engineers',
      description:
        'Biology and Bio × AI for ML engineers: molecular physics, central dogma, MSAs, wet-lab assays, leakage traps, ESM-2, AlphaFold 3, Boltz-2, RFdiffusion, single-cell baselines, and GRPO/RLVR.',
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
      editLink: {
        baseUrl: 'https://github.com/georgesung/minimum-viable-biology/edit/main/',
      },
      customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
      head: [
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
            content: 'George Sung',
          },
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
        {
          label: 'Start Here',
          items: [
            { label: 'Overview & Roadmap', slug: 'index' },
            { label: '0. Physical Scales & Modalities', slug: '00-scales-and-modalities' },
          ],
        },
        {
          label: 'Part I: Molecular & Physical Foundations',
          items: [
            { label: '1. Molecular Physics in Water', slug: '01-wetware-physics' },
            { label: '2. DNA, RNA & Gene Regulation', slug: '02-central-dogma' },
            { label: '3. Evolution, MSAs & Antibodies', slug: '03-evolution-and-msas' },
          ],
        },
        {
          label: 'Part II: Wet-Lab I/O & Eval Pitfalls',
          items: [
            { label: '4. Wet-Lab Assays & Data Formats', slug: '04-wetlab-io-and-formats' },
            { label: '5. 3D Structure & ML Eval Traps', slug: '05-3d-structures-and-eval-traps' },
          ],
        },
        {
          label: 'Part III: The Bio × AI Architecture Stack',
          items: [
            { label: '6. Protein & Genomic LMs', slug: '06-bio-language-models' },
            { label: '7. Structure & All-Atom Co-Folding', slug: '07-cofolding-and-affinity' },
            { label: '8. Generative Biodesign & Screening', slug: '08-generative-biodesign' },
            { label: '9. Single-Cell Models & Baselines', slug: '09-virtual-cells' },
            { label: '10. RLVR, Reward Hacking & Agents', slug: '10-rlvr-and-bio-agents' },
          ],
        },
        {
          label: 'Build Next',
          items: [
            { label: '11. Cloud Wet-Labs & Starter Builds', slug: '11-where-to-build-next' },
          ],
        },
      ],
    }),
  ],
});
