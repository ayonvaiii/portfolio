# Kawser Ahamed Ayon — Portfolio Website

A five-page personal portfolio built with HTML5, CSS3, JavaScript, jQuery and Ajax.

## Pages
| File | Purpose |
|------|---------|
| index.html | Home: introduction, photo, animated test-run log, links to other pages |
| about.html | Biography, education table, achievements (ordered list), interests (unordered list) |
| skills.html | Skills table, testing process (ordered list), external learning links |
| projects.html | Projects loaded with Ajax from data/projects.json, with filter buttons |
| contact.html | Contact form (text, email, dropdown, radio, checkbox, textarea, submit) with jQuery validation |

## Folder structure
```
css/style.css          shared stylesheet
js/main.js             shared jQuery script
js/jquery-3.7.1.min.js local copy of jQuery
data/projects.json     project data (loaded with Ajax)
fonts/                 web fonts (stored locally so the site works offline)
images/                profile photo and favicon
```

## Run it locally
Ajax does not work when a page is opened by double-clicking (file://).
Use VS Code **Live Server**, or run `python -m http.server` in this folder and open http://localhost:8000.
If you open it as a file anyway, the Projects page shows a short backup list.

## Publish on GitHub Pages
1. Create a public repository named `portfolio` on GitHub.
2. Upload every file and folder in this directory (keep the structure).
3. Settings → Pages → Source: "Deploy from a branch" → Branch: `main` / `(root)` → Save.
4. After about a minute the site is live at `https://<your-username>.github.io/portfolio/`.
