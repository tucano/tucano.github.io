---
title: "{{ replace .Name "-" " " | title }}"
date: {{ .Date }}
description: "Page description"
draft: false
hidemeta: true
comments: false
showToc: true
TocOpen: true
cover:
  image: "/img/cover.png"
  # can also paste direct link from external site
  # ex. https://i.ibb.co/K0HVPBd/paper-mod-profilemode.png
  alt: "<alt text>"
  caption: "<text>"
  relative: true     # To use relative path for cover image, used in hugo Page-bundles
  hidden: false
---