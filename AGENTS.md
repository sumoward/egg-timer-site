# Working on the showcase

- Read README.md before changes. This is a static site, not the future installable web app.
- Update apps.json when each app ships. Only mark an app available when the repository and installation instructions are real. Keep coming-soon cards unlinked.
- Keep 360 / 480 / 660 seconds for cooking and a separately started 120-second ice bath. Explain the large, fridge-cold eggs / boiling water assumptions.
- Do not claim Chrome Web Store or Google Play availability without checking the actual listing.
- Preserve real screenshots and their provenance. Keep font and asset notices.
- No npm dependencies and no pre-commit hooks. Run npm test and npm run check before committing. GitHub Pages publishes dist/ from main through the workflow.
