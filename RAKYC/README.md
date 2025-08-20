RAKYC — Council Members Website

This is a lightweight, static starter site for the RAKYC council.

What is included:
- `index.html` — main page showing 10 council member cards
- `styles.css` — responsive styles
- `script.js` — small script that renders the members and a modal
- `assets/` — SVG placeholder photos for each member

How to run
1. Open `index.html` in your browser (double-click or right-click → Open With). Note: some browsers block `fetch()` when opened with the `file://` protocol. If the member list doesn't load, open the site via a simple static server (examples below).
2. Click a card to open a detailed modal.

Editing members
- The members are loaded from `members.json`. Edit `members.json` to change names, roles, and descriptions without touching `script.js`.
- If `members.json` isn't available (or can't be fetched), the site falls back to built-in defaults.

Quick local static server options
- Python 3 (in the project root):
	```bash
	python3 -m http.server 8000
	```
- Node (serve package):
	```bash
	npx serve .
	```

Deploying
- You can deploy these files as a static site (GitHub Pages, Netlify, Vercel). For GitHub Pages, push the repository to GitHub and enable Pages from the `main` branch (or use the `gh-pages` branch).

Automatic deploy with GitHub Pages
- This repo contains a GitHub Actions workflow that will publish the site to GitHub Pages when you push to the `main` branch. Steps:
	1. Create a new repository on GitHub and push this project to it (`main` branch).
	2. Ensure the repository's Pages settings allow GitHub Actions to publish (default).
	3. After pushing, Actions will run and publish the `./` folder to GitHub Pages (at `https://<your-user>.github.io/<repo>`).

Manual quick deploy options
- Netlify or Vercel: drag & drop the folder or connect your GitHub repository for instant deploys.

Next steps you might want:
- Replace the generated avatars with real photos later (store in `assets/` and add `photo` field to `members.json`).
- Add contact/social links and longer biographies in `members.json`.
- Convert to a React/Vite app when Node/Xcode tooling is available for a richer editing experience.
