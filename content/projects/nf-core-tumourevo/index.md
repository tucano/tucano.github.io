---
title: nf-core/tumourevo
date: 2024-02-02
description: "A Nextflow pipeline for studying tumour evolution from whole-genome sequencing data."
summary: "A collaborative nf-core pipeline that models tumour clonal evolution from variant and copy-number calls."
schemaType: SoftwareSourceCode
repository: https://github.com/nf-core/tumourevo
author: ["Davide Rambaldi"]
tags: ["Bioinformatics", "Nextflow", "Cancer Genomics", "Tumour Evolution"]
hideMeta: false
hideSummary: false
cover:
  image: cover.webp
  alt: "Illustrated lineage tree branching from one tumour cell cluster into three distinct clusters."
  relative: true
---

I helped develop nf-core/tumourevo, a Nextflow pipeline that uses variant and copy-number calls from matched tumour–normal whole-genome sequencing to study how tumours evolve. It can analyse a single tumour sample or compare samples collected from different regions or time points. The workflow annotates cancer drivers, checks copy-number calls, estimates subclonal composition, and profiles mutational signatures.

[Development documentation on nf-core](https://nf-co.re/tumourevo/dev) · [Source code on GitHub](https://github.com/nf-core/tumourevo)
