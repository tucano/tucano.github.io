---
title: "MTRandom"
date: 2012-04-17
description: "An alternative Random library for Unity3d designed to generate uniform Pseudo-Random deviates"
summary: "an alternative Random library for Unity3d designed to generate uniform Pseudo-Random deviates"
author: ["Davide Rambaldi"]
tags: ["Unity3D", "Random Numbers", "Mersenne-Twister", "Asset Store"]

showToc: false
TocOpen: false
draft: false
hidemeta: false
comments: false
canonicalURL: "https://tucano.github.io/projects/mtrandom"
hideSummary: false
searchHidden: true
ShowReadingTime: false
ShowBreadCrumbs: true
ShowPostNavLinks: true
ShowWordCount: false
ShowRssButtonInSectionTermList: true
UseHugoToc: true

cover:
  image: "cover.png"
  alt: "MTRandom cover on Unity3D asset store"
  caption: "MTRandom cover on Unity3D asset store"
  relative: true # To use relative path for cover image, used in hugo Page-bundles
  hidden: false
---

# MTRandom

In Unity3d there is already a Random number generator based on the platform-specific random generator.
Here we present an alternative Random library for Unity3d designed to generate uniform Pseudo-Random deviates.
The library use a fast PRNG (Mersenne-Twister) to generate: Floating Numbers in range [0-1] and in range [n-m], Vector2 and Vector3 data types.
The library comes with some special functions designed specifically for a game design framework: Shuffle Bag, Dice, Random Color.

#### REPOSITORY

[MTRandom](https://github.com/tucano/MTRandom)
