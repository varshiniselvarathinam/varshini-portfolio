# Project structure

```text
src/
├── components/       # Shared Navbar, Footer, Modal
├── data/             # Editable portfolio content
├── pages/
│   ├── Home/
│   ├── About/
│   ├── Skills/
│   ├── Certifications/
│   ├── Internships/
│   └── Contact/
├── App.jsx           # Combines all pages
├── main.jsx          # React entry point
└── styles.css        # Global styles and responsive design
```

Edit each page inside its own folder. Edit personal details and content in `src/data/portfolio.js`. Shared navigation and footer are in `src/components/`.
