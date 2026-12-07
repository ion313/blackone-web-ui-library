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


## Arabic FAQ

`components/faq-rtl.html` uses native `details` and `summary` elements.
The optional script filters both questions and answers, matching all search
terms regardless of their order or Arabic marks and common alef forms.
It does not mutate the questions or require a network request. With JavaScript
disabled, the search field is hidden and all questions remain available.

To check a change, open the FAQ from the landing page, filter with
`الأَلْوَان`, then try a term with no matches, clear the field, and use
Tab and Enter on a question. At narrow widths make sure no horizontal
scroll is introduced.
