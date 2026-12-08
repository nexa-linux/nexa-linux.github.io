# Git-based publishing

The first official Nexa Linux news article is published in this repository. Add future updates only when facts are verified; do not add placeholder stories or imply unfinished features are available.

When publishing content, add a Markdown file in `news/`, `announcements/`, or `releases/` with frontmatter:

```yaml
---
title: A confirmed project update
subtitle: A one-sentence editorial deck.
description: A concise summary for search and cards.
date: 2026-12-08
category: Development
author: Nexa Linux Team
status: published
featured: false
cover: /images/news/your-cover.svg
---

Write verifiable information here.
```

Use ISO dates, the allowed category vocabulary (Development, Project News, Technology, Releases, Community, Security, Announcements), and status `published` or `draft`. For releases, link only to a real GitHub release. Review claims and links before submitting a pull request. Only files with `status: published` are rendered. Drafts remain excluded from pages, RSS, and the sitemap. For a news cover, add an original local image and set `cover`; otherwise the site uses its brand fallback.
