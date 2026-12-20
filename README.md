# Dr. Charles Omorodion — HealthTech Portfolio

A responsive, accessible portfolio for healthcare analytics, business intelligence, epidemiology, and public health projects. Built with plain HTML, CSS, and JavaScript; no build step or external JavaScript dependencies.

## Publish with GitHub Pages

1. Create a repository named `drcharlesomorodion.github.io` in your GitHub account.
2. Upload `index.html`, `styles.css`, `script.js`, `profile.png`, and `.nojekyll` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)`, then save.
6. GitHub will provide your portfolio address after deployment finishes.

You can also use a project repository instead. In that case, enable Pages from the repository root and GitHub will provide the corresponding project URL.

## Edit your content

- **Personal details and project summaries:** `index.html`
- **Detailed case studies:** the `projects` object at the top of `script.js`
- **Colours, spacing, and responsive layout:** `styles.css`
- **Headshot:** replace `profile.png` while keeping the same filename

## Add a project repository

When your SQL, Power BI, Python, or research files are ready, create a separate GitHub repository for each project. Include:

- a concise README describing the question, dataset, method, and findings;
- a `data/` folder only where redistribution is permitted;
- an `analysis/` folder for SQL, Python, or R source files;
- an `images/` folder for dashboard screenshots;
- a short limitations and data-privacy note.

Then add the repository URL to the corresponding case-study detail in `script.js`.

## Local preview

Open `index.html` in a browser, or run a simple local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Privacy and project evidence

The site contains no patient-identifiable data. Before publishing project files, confirm that datasets can be shared and remove any confidential employer, patient, donor, or client information. Use public, de-identified, or clearly labelled simulated data.
