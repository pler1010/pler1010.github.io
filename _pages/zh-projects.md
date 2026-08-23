---
layout: page
title: 项目
permalink: /zh/projects/
lang: zh-CN
nav: false
description: 研究与工程项目精选。
display_categories:
horizontal: false
---

<div class="projects">
{% assign chinese_projects = site.projects | where: "lang", "zh-CN" %}
{% assign sorted_projects = chinese_projects | sort: "importance" %}

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
{% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
{% endif %}
</div>
