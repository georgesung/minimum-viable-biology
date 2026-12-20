# Minimum Viable Biology

**Bio × AI Speedrun for Machine Learning Engineers (Top-Down Edition)**  
Live site: **[bioai.georgesung.com](https://bioai.georgesung.com)** · Author: **[Jou-ching (George) Sung](https://georgesung.com)** · License: **[MIT](LICENSE)**

---

## Overview

**Minimum Viable Biology** flips the traditional biology textbook on its head for experienced AI and machine learning engineers. Start immediately with the modern Bio × AI stack—ESM-2, Boltz-2, RFdiffusion, GRPO/RLVR post-training, and Perturb-seq baselines—watch where models reward-hack or fail, and peel back evaluation leakage, wet-lab assays, evolution, genetics, and aqueous molecular physics layer by layer.

## Curriculum & Google Colab Labs

### Part I — The Bio × AI Stack Today
- **Ch 0:** How Modern Bio × AI Actually Works: The Full Stack & Physical Scales
- **Ch 1:** Protein and Genomic Language Models (ESM-2, ESM3, ProGen2, Evo 2) — [`lab01_esm2_zeroshot_dms.ipynb`](notebooks/lab01_esm2_zeroshot_dms.ipynb)
- **Ch 2:** 3D Structure Prediction and All-Atom Co-Folding (AlphaFold 2/3, Boltz-2) — [`lab02_cofolding_diagnostics.ipynb`](notebooks/lab02_cofolding_diagnostics.ipynb)
- **Ch 3:** Generative Biodesign and Multi-Stage Virtual Screening — [`lab03_inverse_folding_filter.ipynb`](notebooks/lab03_inverse_folding_filter.ipynb)
- **Ch 4:** Post-Training Biology: RLVR, GRPO, Oracle Reward Hacking, and Bio-Agents — [`lab04_grpo_protein_steering.ipynb`](notebooks/lab04_grpo_protein_steering.ipynb)
- **Ch 5:** Single-Cell Foundation Models, Perturb-seq, and Linear Baselines — [`lab05_perturbseq_baseline.ipynb`](notebooks/lab05_perturbseq_baseline.ipynb)

### Part II — Why Your Evals & Data Lie
- **Ch 6:** 3D Structure, Binding Thermodynamics ($K_d$), and ML Evaluation Traps — [`lab06_pdb_geometry_and_leakage.ipynb`](notebooks/lab06_pdb_geometry_and_leakage.ipynb)
- **Ch 7:** Wet-Lab Assays, Small-Molecule Stereochemistry, and Bio Data Formats — [`lab07_bio_formats_tour.ipynb`](notebooks/lab07_bio_formats_tour.ipynb)

### Part III — Opening the Hood: Wetware Biology
- **Ch 8:** Evolution, Homology, MSA Co-evolution, and the Antibody CDR Exception — [`lab08_msa_coevolution.ipynb`](notebooks/lab08_msa_coevolution.ipynb)
- **Ch 9:** DNA, RNA, Alternative Splicing, Translation, and Gene Regulation — [`lab09_gene_splicing_translation.ipynb`](notebooks/lab09_gene_splicing_translation.ipynb)
- **Ch 10:** Molecular Physics in Water ($k_B T$, Hydrophobic Effect, $pK_a$, $\Delta G$) — [`lab10_peptide_physics.ipynb`](notebooks/lab10_peptide_physics.ipynb)

### Part IV — Closing the Loop: Going Physical
- **Ch 11:** From Colab to Physical Wetware: Cloud Labs, Benchmarks, and Starter Builds

## Local Website Development

```bash
npm install
npm run dev      # Local dev server at http://localhost:4321
npm run build    # Static build into dist/ + AI-friendly Markdown & ZIP exports
```

## License

Released under the [MIT License](LICENSE).
