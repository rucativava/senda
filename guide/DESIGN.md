# Senda Maps: design system

A brief for anyone (person or AI) who wants to reproduce the look and feel of the Senda Maps Android app. Every statement here comes from the app's source (colours, themes, text styles). The screenshots in `img/` (dark) and `img/light/` (light) show the result; the illustrated guide is at https://rucativava.github.io/senda/guide/.

## Principles

1. **Flat and technical.** Solid backgrounds, no shadows, no gradients, no blur, no elevation. Panels are separated by 1 px lines.
2. **Square corners everywhere.** Corner radius is 0 for buttons, dialogs, menus, chips, cards, switches and inputs. Only the location cursor and map markers are round.
3. **One typeface, light weight.** JetBrains Mono Light for almost everything. Regular (not bold) only for buttons. Never bold.
4. **One accent colour.** Yellow `#FFDE00` marks what is active or selected. Colour otherwise appears only in data: map, tracks, elevation profile, slope.
5. **Two themes with the same structure.** Dark and light differ only in the colour tokens below. The map follows the theme (dark map style in dark mode).
6. **Dense but touchable.** Small mono text, large touch targets (rows at least 52 dp, icon buttons 44 dp).

## Colour tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| bg / surface | `#0A0B0E` | `#FFFFFF` | Screen and panel background |
| surface_hi | `#1C1E24` | `#E9EAEE` | Pressed or raised areas, selected tab fill |
| panel | `#F20A0B0E` (95 %) | `#F2FFFFFF` (95 %) | Panels floating over the map |
| chip | `#D90A0B0E` (85 %) | `#E6FFFFFF` (90 %) | Small labels over the map |
| line | `#8E9199` | `#0A0B0E` | 1 px borders and dividers |
| line_soft | `#8E9199` at 15 % | `#0A0B0E` at 15 % | Faint separators |
| text | `#FFFFFF` | `#0A0B0E` | Primary text and icons |
| muted | `#8A8A8A` | `#62656E` | Labels, hints, secondary text |
| accent | `#FFDE00` | `#FFDE00` | Fills: primary button, active switch, selection |
| accent_text | `#FFDE00` | `#7A6500` | Accent used as text on the background (darkened in light for contrast) |
| on_accent | `#0A0B0E` | `#0A0B0E` | Text on top of an accent fill |
| danger / ember | `#FF3B30` | `#D92D20` | Delete, errors, warnings |
| ok | `#46E646` | `#167A2F` | Success, charging |
| halo | `#99000000` | transparent | Shadow-like outline behind map text in dark only |
| icon_bg | `#1E1E1E` | `#1E1E1E` | App icon background |

The user can change the accent. Presets: Yellow `#FFDE00`, Red `#CF0000`, Blue `#2979FF`, Green `#2E9E4F`, Black `#0A0B0E`. Text on an accent fill switches between ink `#0A0B0E` and white by luminance, and accent used as text is lightened or darkened until it reaches a 4:1 contrast with the background.

Friends on the map get a colour from this list in order: `#FFDE00`, `#FF5A36`, `#2EC4B6`, `#4D8DFF`.

### Data colours (not themed)

Slope (grade in %) along a track: from steepest climb to steepest descent, interpolated linearly: 18 % `#3B1F0E`, 15 % `#8B0000`, 8 % `#FF0000`, 7.5 % `#FF8000`, 3 % `#FFB000`, 0 % `#FFFF00`, flat (0 to -1 %) `#00D000`, -1 % `#00FFFF`, -5 % `#00D0FF`, -10 % `#00A0FF`, -15 % `#0060FF`, -20 % `#0030FF`, -25 % `#0000FF`.

## Typography

Font: JetBrains Mono (Light for text, Regular for buttons). Included in the app as `jetbrains_mono_light.ttf`, `jetbrains_mono.ttf`. All sizes are sp.

| Style | Size | Notes |
|---|---|---|
| Hero number (speed, main statistic) | 40 | Light, no extra padding |
| Main statistic | 19 | |
| Small statistic | 14 | |
| Row title | 15 | Accent colour when selected |
| Top-bar menu text | 13 | Horizontal padding 10 dp |
| Row subtitle / note | 12 | Muted, line spacing 1.15 |
| Stat label | 9 | UPPERCASE, muted, letter spacing 0.06 |

## Shape, spacing and components

- **Line width:** 1 dp for borders and dividers. Selection frames 2 dp.
- **Buttons:** outlined (1 dp `line`, transparent fill, `text` colour) for normal actions; filled with the accent for the main action (text `on_accent`); the destructive variant is outlined with red text, never filled with the accent. Min width 72 dp, 8 dp gap between buttons. Regular weight.
- **Dialogs and menus:** background `surface`, 1 dp `line` border, square. Dialog buttons use the button styles above.
- **Lists (settings, library):** rows of at least 52 dp, padding 14 dp horizontal and 12 dp vertical, optional 24 dp leading icon, title 15 sp with optional muted subtitle, trailing `›` (muted) or `✓` (accent) when selected. Groups are separated by 1 px lines and notes in muted 12 sp.
- **Switches:** square (custom `SquareSwitch`), accent fill when on.
- **Segmented buttons** (for example Light / Dark / Auto): square cells sharing 1 px borders, the active one filled with the accent.
- **Tabs:** the active tab is filled with `surface_hi`.
- **Icons:** Lucide set, line style, tinted with `text`; 24 dp in rows, 44 dp touch area for icon buttons.
- **Bars and status:** system bars use the background colour; light bars in light mode.
- **Map overlays:** panels over the map are `panel` colour (95 % opaque) with 1 px `line`; small readouts use `chip`.
- **Tracks:** the user's route is drawn with a coloured line on the map; the elevation profile, climb view and ruler follow the same palette (text colour for light/dark).
- **Location cursor:** round arrow with a halo, drawn in the accent colour.

## Map styles

The map follows the app theme. Styles (each with a light and a dark version): Carta (default, calm city map), Outdoor, OpenStreetMap, Google, Grey. Vector maps are PMTiles by Protomaps rendered with MapLibre; data © OpenStreetMap contributors.

## Reference screenshots

Dark: `img/*.png`. Light: `img/light/*.png` (same file names). Start with:

| Screen | Dark | Light |
|---|---|---|
| Main screen with dashboard | `img/overview.png` | `img/light/overview.png` |
| Recording a ride | `img/recording-track.png` | `img/light/recording-track.png` |
| Dashboard editor | `img/dashboard.png` | `img/light/dashboard.png` |
| More menu (buttons, tiles, segmented theme control) | `img/more.png` | `img/light/more.png` |
| Settings list | `img/settings.png` | `img/light/settings.png` |
| Settings with switches | `img/set-map.png` | `img/light/set-map.png` |
| Map menu and style picker | `img/map-menu.png`, `img/style-picker.png` | same under `img/light/` |
| Route library | `img/library.png` | `img/light/library.png` |
| Route planner | `img/planner.png` | `img/light/planner.png` |
| Dialog | `img/pause.png` | `img/light/pause.png` |


### Gallery (dark left, light right)

| Dark | Light |
|---|---|
| ![overview dark](img/overview.png) | ![overview light](img/light/overview.png) |
| ![recording-track dark](img/recording-track.png) | ![recording-track light](img/light/recording-track.png) |
| ![dashboard dark](img/dashboard.png) | ![dashboard light](img/light/dashboard.png) |
| ![more dark](img/more.png) | ![more light](img/light/more.png) |
| ![settings dark](img/settings.png) | ![settings light](img/light/settings.png) |
| ![set-map dark](img/set-map.png) | ![set-map light](img/light/set-map.png) |
| ![map-menu dark](img/map-menu.png) | ![map-menu light](img/light/map-menu.png) |
| ![style-picker dark](img/style-picker.png) | ![style-picker light](img/light/style-picker.png) |
| ![library dark](img/library.png) | ![library light](img/light/library.png) |
| ![planner dark](img/planner.png) | ![planner light](img/light/planner.png) |
| ![pause dark](img/pause.png) | ![pause light](img/light/pause.png) |

The zip `senda-design-kit.zip` holds this file and all images with the same relative paths, for tools that cannot follow links.

Screenshots are 720 x 1600 px (density 280 dpi) from an Android 13 emulator with a simulated ride.

## Not to copy

The Senda logo and name are the owner's. Reproduce the look, not the brand.
