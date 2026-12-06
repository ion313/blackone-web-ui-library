# Development notes

## Shared styles

- Set brand colours in the CSS custom properties in `assets/style.css`.
- Use `.grid` for responsive cards and `.button` for primary links.
- Keep visible keyboard focus and keep transitions inside the reduced-motion media query.

## Adding a template

1. Create an HTML file in `templates/` and link `../assets/style.css`.
2. Use semantic landmarks, one primary heading and labelled navigation.
3. Add a link to the new example from the landing page or README.
4. Check the new template at a narrow viewport and with keyboard navigation before merging.

The dashboard contains fixture values only; it does not collect data or authenticate users.
