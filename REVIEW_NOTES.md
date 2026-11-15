# Portfolio review and implementation notes

## What was in the uploaded ZIP

The uploaded project already had a substantial vanilla-JavaScript portfolio:
- all major page sections (hero, about, skills, experience, projects, education, certifications and contact)
- data-driven rendering from `js/data.js`
- category tabs for tools
- project architecture diagrams and case-study dialogs
- form validation, theme switching, responsive navigation and scroll effects

The most important gap was not missing functionality; it was that the supplied project opened in a dark, neon-accented visual theme, which differed from the cleaner light navy/blue/cyan UI direction previously chosen.

## Changes made

1. Kept the supplied page structure and its interactive functionality rather than replacing it with a simpler static page.
2. Changed the default visual theme to a light, recruiter-friendly palette with navy text and blue/cyan accents. Kept dark mode as an optional toggle.
3. Retained technical visual elements (workflow panel, tool tabs, architecture diagrams and case-study dialog) to create the requested hybrid AI/ML + software-engineering portfolio.
4. Preserved separate Experience, Projects and Education sections.
5. Kept the user's known tools, including LangChain, FastAPI, NumPy, pandas, Matplotlib, Seaborn, TensorFlow, scikit-learn, ChromaDB, FAISS, Hugging Face, Groq, React, Node.js, PostgreSQL, SQLite, MongoDB, Git, GitHub, Jupyter and n8n.
6. Updated the Coursera credentials to show E-commerce and Digital Marketing Foundation as earned, while leaving certificate image and verification URL fields empty until supplied.
7. Removed the duplicated NIAI training item from Education because NIAI already appears in Experience.
8. Added a clear note that TransitGuard AI is currently being developed with synthetic data and is not a production deployment.
9. Made architecture diagram SVG marker IDs unique to avoid duplicate IDs when multiple diagrams are rendered.
10. Versioned the saved theme key so an older dark-mode preference does not override the new light default.

## Validation performed

- JavaScript syntax check passed for `js/main.js` and `js/data.js` using Node.js.
- Parsed the HTML and checked for duplicate IDs: none found.
- Checked static ID selectors used by the JavaScript against the HTML: all expected IDs were found.
- The project was not browser-tested against every viewport or with live contact-form delivery. Please verify it using VS Code Live Server and add your own assets and contact configuration.

## Still required from the portfolio owner

- Profile photograph and actual CV PDF
- Professional email, GitHub URL and LinkedIn URL
- Actual dates for BSCS and NIAI training
- Project repositories, real screenshots and any live demo URLs
- Certificate images and verification links
- A real contact-form endpoint or backend if direct message delivery is required
