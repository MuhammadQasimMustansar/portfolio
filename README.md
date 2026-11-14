# Qasim Mustansar — Portfolio

A hybrid AI/ML + software-engineering portfolio built with **HTML, CSS and vanilla JavaScript**. It combines a clean, recruiter-friendly light interface with technical details such as technology tabs, workflow visuals, architecture diagrams and project case studies.

## Run locally

1. Extract the ZIP.
2. Open the `portfolio` folder in VS Code.
3. Open `index.html` with Live Server.

No build step or package installation is required. An internet connection is used for Google Fonts and Simple Icons logos. The page itself is static and can be hosted on GitHub Pages, Netlify or another static host.

## Sections and functionality

- Hero with rotating technical headline, profile image fallback, CV and social links
- About section and focus areas
- Categorized technology tabs with logo fallback
- Separate experience and education timelines
- Project cards with architecture diagrams and detailed case-study dialogs
- Certifications with optional certificate previews and verification links
- Validated contact form with optional form endpoint or email-app fallback
- Light theme by default, optional dark theme, remembered preference
- Responsive navigation, active-section state, scroll progress and reveal animations
- Keyboard support, reduced-motion handling and semantic landmarks

## Personal details to complete

Edit `js/data.js`:

- `contact.email`, `contact.github`, `contact.linkedin`
- `profileImage` and `resume` paths if your filenames differ
- NETSOL NIAI start date, current status and actual milestone dates
- BSCS start date and expected graduation date
- GitHub/demo links and real screenshots for each project
- Certificate images, issue years and credential verification links

The asset folders already exist:

- `assets/images/`
- `assets/resume/`
- `assets/projects/`
- `assets/certificates/`

The included project screenshots and profile/certificate files are placeholders only; add your actual files using the paths configured in `js/data.js`.

## Contact form

The form validates fields in the browser. To send messages directly, set `contact.formEndpoint` in `js/data.js` to a real endpoint from a form service or your own backend. If no endpoint is configured but an email address is supplied, the form opens the visitor's default email application with a prefilled message. A static frontend alone cannot deliver messages to an inbox.

## Project status and accuracy

TransitGuard AI and the RAG application are labelled **In Development**. TransitGuard AI's current capstone version uses synthetic data and is not represented as a production deployment. Keep project descriptions, tool lists and experience claims aligned with work you can demonstrate and explain.
