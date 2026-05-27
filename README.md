# My Portfolio

A clean, interactive Data Analyst portfolio built with React.

## Folder Structure

```
my-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── App.js          ← entry point, just calls Portfolio
│   ├── Portfolio.js    ← ALL sections in one file (edit this!)
│   ├── index.js        ← React root (don't touch)
│   └── index.css       ← global styles & CSS variables
├── package.json
└── README.md
```

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally
```bash
npm start
```
Opens at http://localhost:3000

### 3. Edit your content
Open `src/Portfolio.js` and find the `DATA` object at the top of the file.
Replace all placeholder values with your real info:
- name, email, github, linkedin
- bio text
- projects (add your real GitHub links)
- experience
- testimonials

### 4. Deploy to GitHub Pages (free)

**Step 1** — In `package.json`, update the homepage:
```json
"homepage": "https://YOUR-GITHUB-USERNAME.github.io/my-portfolio"
```

**Step 2** — Create a GitHub repo named `my-portfolio`

**Step 3** — Push your code:
```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/my-portfolio.git
git push -u origin main
```

**Step 4** — Deploy:
```bash
npm run deploy
```

Your site will be live at:
`https://YOUR-GITHUB-USERNAME.github.io/my-portfolio`

## Customization Tips

- **Colors**: Edit CSS variables in `src/index.css` under `:root`
- **Fonts**: Change the Google Fonts import in `public/index.html`
- **Add a project**: Add an entry to `DATA.projects` array in `Portfolio.js`
- **Contact form**: The form uses `mailto:` by default. For a proper backend,
  sign up at formspree.io (free) and replace the handleSubmit function.
