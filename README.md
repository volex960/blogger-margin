# Margin: a Blogger template that respects the reader

[![ci](https://github.com/volex960/blogger-margin/actions/workflows/xml.yml/badge.svg)](https://github.com/volex960/blogger-margin/actions/workflows/xml.yml) [![license](https://img.shields.io/badge/license-MIT-blue.svg)](#licence)

Margin is a Blogger theme for people who write long things. Cards on the list page, a comfortable measure on the post page, labels that look like labels, and a dark mode that follows the reader's system setting. It is one XML file: no third-party scripts, no CDN fonts, no jQuery.

![Margin](screenshot.png)

## Install

1. Download `theme.xml`.
2. In Blogger: **Theme → Backup / Restore → Upload**, choose the file, upload.
3. Open **Layout** and set up:
   - **Menu**: the page list in the header (add pages under Pages first).
   - **Sidebar**: Search, Labels, Archive and Profile widgets are pre-installed; add or remove any.
4. Save. Nothing else is required.

Tested on Blogger's current theme engine (layouts version 2 / 2017-era widget API). If your blog is on a very old custom theme, back it up first: uploading replaces the current theme.

## What is inside

```
theme.xml                 the whole template: head, skin, sections, widgets
docs/preview.html         static preview of the markup (what the screenshot shows)
docs/margin.css           the template's stylesheet, extracted for the preview
scripts/extract-css.mjs   regenerates docs/margin.css from the <b:skin> block
```

Sections and widgets:

| Section | Widgets | Notes |
| --- | --- | --- |
| `nav` | PageList | Header menu, one widget only |
| `main` | Blog | Custom includables: `main`, `postCard`, `postFull` |
| `sidebar` | BlogSearch, Label, BlogArchive, Profile | Add or remove freely |

## Design decisions

- **One stylesheet inside `<b:skin>`.** No external CSS, so there is no render-blocking request and no version skew between theme and styles.
- **Custom CSS variables** for colour, radius and measure. Change `--m-accent` in the skin and the whole template follows, including the dark palette.
- **`prefers-color-scheme` instead of a toggle.** Readers get the palette their system already uses; nothing to store, nothing to flash.
- **`data:messages` for UI text** (pager, empty state) so the template speaks the blog's own language instead of hardcoded English.
- **Structured data** on posts: a small `BlogPosting` block built from the post's own fields.
- **No `!important` chains and no layout tables.** Flex and grid only, with a single breakpoint at 900px.

## Customising

- Colours: edit the `:root` block inside `<b:skin>`.
- Width: `--m-measure` (post column) and `.m-wrap` (page width).
- Fonts: `--m-body` and `--m-ui`. The defaults are system fonts, which is why the template loads no web fonts.
- To show full posts on the home page instead of cards, delete the `m-card` branch in `main` and always include `postFull`.

## Licence

MIT © 2026 Ahmed El Ghazaly. See [LICENSE](LICENSE). Use it on client blogs, sell it, change it; attribution is welcome but not required.
