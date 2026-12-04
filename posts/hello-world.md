---
title: Hello, world
date: 2026-12-04
description: A sample post that shows how writing works on this site.
color: "#9ACDFA"
draft: true
---

This is a sample post. Because it has `draft: true` in its front matter, it only shows up when you run the site locally with `npm run dev`. It's left out of production builds.

## Writing a post

Add a Markdown file to the `posts/` folder. The file name becomes the URL, so `posts/my-post.md` is served at `/posts/my-post`. Each file starts with front matter:

```md
---
title: My post
date: 2026-12-04
description: One line for the homepage list.
color: "#FFDE73"
---
```

Only `title` and `date` are required. Posts are listed on the homepage newest first.

## What Markdown covers

Regular **bold**, *italic*, [links](https://huntr.co), lists and quotes all work:

- One item
- Another item

> A quote looks like this.

Delete this file, or remove `draft: true` to publish it.
