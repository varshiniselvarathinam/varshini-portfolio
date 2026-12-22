# Varshini Selvarathinam — Portfolio

A responsive dark portfolio built with React, Vite, Framer Motion, Lucide icons, and EmailJS.

## Run locally
1. Install Node.js (LTS).
2. Extract the project ZIP and open this folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Personalize before deployment
### Resume
Place your PDF at `public/resume/Varshini_Selvarathinam_Resume.pdf`. The Home button downloads this file.

### Certificates
Replace the matching files in `public/certificates/` with your real certificate PDFs. Update titles, issuers, logos, and file paths in `src/data/portfolio.js`. The preview action opens the linked file in a new tab.

### Internship content
Edit the `internships` array in `src/data/portfolio.js`. Replace all prompts/placeholders with details you can verify and confidently explain in an interview. Add certificate PDFs and optional GitHub URLs there.

### Projects
Edit the `projects` array in `src/pages/Projects/Projects.jsx` to add each project's technology stack and GitHub URL. Place preview screenshots in `public/projects/` and add their paths to that project's `previewImages` array.

### Social profiles and email
Edit `socialLinks` and `profile.email` in `src/data/portfolio.js` with your profile URLs and email address.

### Contact form (EmailJS)
The form validates input and sends messages using EmailJS once configured. Without EmailJS settings, submitting provides a prefilled email draft link; the visitor opens it in their email app and presses Send.
1. Create an account at https://www.emailjs.com/ and connect an email service.
2. Create an email template with `{{to_email}}` in its **To Email** field and use `{{from_name}}`, `{{reply_to}}`, and `{{message}}` in its content.
3. Copy `.env.example` to `.env.local` and fill in the three Vite variables.
4. Restart `npm run dev`.
5. Before production, configure allowed domains in EmailJS and test the form.

Do not commit private credentials or real personal information you do not want public. EmailJS public keys are intended for browser use, but configure provider-side restrictions and anti-spam controls.

## Build and deploy
### GitHub Pages
1. Create a public GitHub repository named `varshini-portfolio` and push this project to its `main` branch.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. To enable automatic contact-form delivery, add these repository Actions secrets under **Settings → Secrets and variables → Actions**: `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.
4. Every push to `main` builds and deploys the site. The expected address is `https://varshiniselvarathinam.github.io/varshini-portfolio/`.

The `.env.local` file is for local development and is ignored by Git. Never commit it. The public EmailJS key is included in the built client code as required by EmailJS; use EmailJS domain restrictions and anti-spam controls.

For other static hosts, run `npm run build` and deploy the generated `dist` folder. Configure the three EmailJS environment variables in the host's dashboard.
