---
layout: page
permalink: /publications/
title: Publications
description: Research in cellular network optimization, wireless measurement, and mobile systems.
keywords: Changhan Ge publications, wireless networking research, mobile computing, cellular networks
years: [2027, 2026, 2025, 2024, 2023, 2022, 2019]
nav: true
nav_order: 1
---

<div class="publications">
  <nav class="publication-years" aria-label="Publication years">
    <span>Jump to year</span>
    {%- for year in page.years %}
    <a href="#year-{{ year }}">{{ year }}</a>
    {%- endfor %}
  </nav>

  {%- for year in page.years %}
  <section aria-labelledby="year-{{ year }}">
    <h2 class="year" id="year-{{ year }}">{{ year }}</h2>
    {% bibliography -f {{ site.scholar.bibliography }} -q @*[year={{ year }}]* %}
  </section>
  {%- endfor %}
</div>
