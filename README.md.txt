# Starter Static Website

This is a minimal static website you can edit and publish quickly.

Getting started
1. Put the files (index.html, styles.css, script.js, README.md) in the same folder.
2. Open index.html in your browser to preview.

Run a local dev server (optional)
- Python 3:
  - python -m http.server 8000
  - Open http://localhost:8000
- Or use any static server (VS Code Live Server, http-server, etc.)

Customize
- Edit the text in index.html.
- Change colors and spacing in styles.css.
- Add images in a new `images/` folder and reference them in the HTML.

Contact form
- The sample form points to Formspree (`action="https://formspree.io/f/your-form-id"`). Replace `your-form-id` with your Formspree form ID, or remove the action and use a custom backend.

Deploy
- GitHub Pages:
  1. Create a repo on GitHub and push your files to the `main` branch.
  2. Go to Repository Settings → Pages and select the `main` branch (root) as the source.
  3. Your site will be available at https://yourusername.github.io/your-repo (may take a minute).