# Design system

A dark, single-column portfolio with three pages: Main, Projects and Work. One type size and one grey ramp: hierarchy comes from brightness and indentation, never from size, weight or colour. The only colour on the site comes from the work itself.

Tokens live in `app/globals.css`, components in `components/portfolio`, content in `content/portfolio.ts`. A live specimen is at `/design`.

## Color

| Token              | Value     | Use                                           |
| ------------------ | --------- | --------------------------------------------- |
| `background`       | `#0f0f0f` | The page                                      |
| `popover`          | `#171717` | Dialogs                                       |
| `secondary`        | `#212121` | Tags and the active tab                       |
| `border`           | `#343434` | Tree lines, image edges, link underlines      |
| `faint`            | `#808080` | Dates, roles, captions: anything read second  |
| `muted-foreground` | `#b5b5b5` | Body text and section titles                  |
| `foreground`       | `#efefef` | Names, links and row titles: anything scanned |

`faint` is the darkest grey allowed for text. It has a contrast ratio of about 4.9:1 on `background`; do not go below it.

The site is dark only. The remaining shadcn tokens are aliases of these values, so shadcn components match without restyling.

## Type

Inter, weight 400, 14px with a 1.65 line height. 12px is for tags only. Numbers that line up in a column use `tabular-nums`. Chinese text falls back to the system font and needs `lang="zh-Hant"`.

## Layout

| Measure              | Value                           |
| -------------------- | ------------------------------- |
| Column               | 560px, centred (`max-w-column`) |
| Row height           | 32px                            |
| Gap between sections | 32px                            |
| Tree indent          | 24px per level                  |
| Page top             | 96px, 64px on mobile            |

Everything is left aligned. Only row metadata sits on the right edge.

## Components

- `Section`: a title and its content. The title is `muted-foreground`, quieter than the rows below it.
- `Row`: title, optional detail and tag on the left, optional meta on the right. The detail truncates first on narrow screens.
- `Tag`: one word of status. Use at most one per row.
- `Disclosure`: a row that opens like a dropdown. Every project and job uses one, and it always starts closed. If there is nothing to reveal, use a plain `Row`.
- `Tree`, `TreeItem`: a list with connectors, for text and links inside a `Disclosure`.
- `ExternalLink`: opens in a new tab. For other links in text, use the `prose-link` class.
- `PreviewSlideshow`: shows one preview at a time and fades to the next after a 7 second countdown. It waits while hovered, paused or enlarged, and never advances on its own when reduced motion is on.
- `SiteTile`: a screenshot that opens a live site.
- `TileBadge`: the label on an image saying what a click does: Enlarge, Play, the page count or Visit site.
- `StackList`: tool names with their logos, in grey. Logos load from the Simple Icons CDN, or another remote URL when it lacks one, never from this repo.
- `SiteNav`: the floating pill. Its `rim-light` edge is the one decorative effect, so do not reuse it.

## Motion

Motion only answers an action: the tab indicator slides, dropdowns open and close, dialogs fade and scale, and links brighten on hover. The slideshow countdown is the one thing that moves on its own.
