# Theming

Global design tokens are declared in `src/styles/global.css`. The default dark palette is designed first; the light palette is an independent token set, not an inversion filter.

The header toggle stores the selected theme in local storage. A short inline script applies the saved value before the first paint to avoid a visible theme flash.

When extending the theme, preserve the semantic token names (`--ink`, `--paper`, `--muted`, `--line`, `--signal`) instead of hard-coding color values in components.
