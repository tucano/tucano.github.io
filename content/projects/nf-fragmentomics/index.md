---
title: nf-fragmentomics
date: 2023-11-20
description: "A Nextflow pipeline for profiling cell-free DNA fragmentation from sequencing data."
summary: "A Nextflow pipeline that generates normalized cell-free DNA coverage profiles across selected genomic regions."
schemaType: SoftwareSourceCode
repository: https://github.com/sottorivalab/nf-fragmentomics
author: ["Davide Rambaldi"]
tags: ["Bioinformatics", "Nextflow", "Fragmentomics", "cfDNA"]
hideMeta: false
hideSummary: false
---

nf-fragmentomics analyzes fragmentation patterns in cell-free DNA (cfDNA). It takes aligned sequencing reads, selects fragments by length, corrects for GC bias, and produces normalized coverage profiles across genomic regions such as transcription factor binding sites.

The December 2026 study in *Clinical Cancer Research* used the pipeline for its fragmentomics analysis of chromatin accessibility changes during acquired resistance to anti-EGFR therapy in metastatic colorectal cancer.

[Source code and documentation on GitHub](https://github.com/sottorivalab/nf-fragmentomics)
