# Warm Parchment Theme

A warm, editorial theme for the Claude desktop app. Warm parchment backgrounds and charcoal-ink text, never pure white or black, with forest green as the main accent. Oxblood marks errors, crimson marks warnings, and olive and plum carry the other meanings. Dark mode is a matte espresso-charcoal with the same warm undertone, made as its own design rather than an inverted light mode.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install warm-parchment-theme --marketplace iArnie/warm-parchment-theme
```

Answer `y` to add the marketplace, then press Enter to install it for your user.

From a shell:

```
claude plugin install warm-parchment-theme --marketplace iArnie/warm-parchment-theme
```

In the Claude desktop app: click **+** next to the prompt box, then **Plugins** → **Add marketplace** and enter `iArnie/warm-parchment-theme`, then **Add plugin**.

The theme is drawn by the desktop and mobile apps. The terminal keeps its own colors.

## Palette

| Role | Light | Dark |
| --- | --- | --- |
| Page | `#F3EDE0` Parchment Cream | `#161310` Matte Charcoal |
| Cards & panels | `#FBF8F1` Elevated Cream | `#201C17` Espresso Charcoal |
| Menus / strips | — | `#2C261F` Dark Umber |
| Primary text | `#1E1A17` Charcoal Ink | `#F2EADC` Warm Cream |
| Muted text | `#665B4C` Warm Umber | `#A49885` Warm Stone |
| Accent (links, buttons, usage bars) | `#2B7350` Forest | `#3F9A6E` Matte Emerald |
| Errors | `#A42424` Matte Oxblood | `#BF3434` Warm Matte Crimson |
| Warning (and high usage bars) | `#C0392B` Crimson | `#D9483F` Warm Crimson |
| Success | `#4A6B1F` Olive Forest | `#9CBF5A` Sage |
| Extra accent | `#70357D` Plum | `#A263B4` Plum |

## Styling

- **Headings** are set in bold serif, for an editorial look.
- **Your messages** sit on an elevated cream card with a thin warm-tan border and a small 2px ink offset shadow.
- **Code highlighting** uses the same accent colors.

## Customize

Every color is in [`hooks/register.ts`](hooks/register.ts). Change the hex values there and the theme reloads. `hooks/make-colors.js` turns the handful of colors you choose into the app's full color set.
