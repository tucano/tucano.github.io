---
title: "FlowFit"
date: 2014-07-15
description: "FLowFit Paper"
summary: "flowFit: a Bioconductor package to estimate proliferation in cell-tracking dye studies - Bioinformatics, 2014"
author: ["Rambaldi D", "Pece S", "Di Fiore PP"]
tags: ["Paper","Bioconductor","Bioinformatics"]

showToc: true
TocOpen: false
draft: false
hidemeta: false
comments: false
canonicalURL: "https://tucano.github.io/papers/flowfit"
hideSummary: false
searchHidden: true
ShowReadingTime: false
ShowBreadCrumbs: true
ShowPostNavLinks: true
ShowWordCount: false
ShowRssButtonInSectionTermList: true
UseHugoToc: true

cover:
  image: "cover.gif"
  alt: "flowFit output"
  caption: "flowFit output"
  relative: true     # To use relative path for cover image, used in hugo Page-bundles
  hidden: false
---

# ABSTRACT

### Summary

Herein we introduce flowFit, a Bioconductor package designed to perform quantitative analysis of cell proliferation in tracking dye-based experiments. The software, distributed as an R Bioconductor library, is based on a mathematical model that takes into account the height of each peak, the size and position of the parental population (labeled but not proliferating) and the estimated distance between the brightness of a cell and the brightness of its daughter (in which the dye is assumed to undergo a 2-fold dilution). Although the algorithm does not make any inference on cell types, rates of cell divisions or rates of cell death, it deconvolutes the actual collected data into a set of peaks, whereby each peak corresponds to a subpopulation of cells that have divided N times. We validated flowFit by retrospective analysis of published proliferation-tracking experiments and demonstrated that the algorithm predicts the same percentage of cells/generation either in samples with discernible peaks (in which the peaks are visible in the collected raw data) or in samples with non-discernible peaks (in which the peaks are fused together). To the best of our knowledge, flowFit represents the first open-source algorithm in its category and might be applied to numerous areas of cell biology in which quantitative deconvolution of tracking dye-based experiments is desired, including stem cell research. 

#### PUBMED

[flowFit: a Bioconductor package to estimate proliferation in cell-tracking dye studies](https://pubmed.ncbi.nlm.nih.gov/24681909/)

**Bioinformatics**. 2014 Jul 15;30(14):2060-5.
doi: 10.1093/bioinformatics/btu127. Epub 2014 Mar 27. 

#### PDF

[FlowFit.pdf](flowFit.pdf)

#### REPOSITORY

[flowFit Github](https://github.com/tucano/flowFit)
