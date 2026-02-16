# rollthebryce - Personal Website

A minimalist, terminal-inspired personal website.

## Features

- 🖥️ Old school terminal aesthetic
- 🎮 Ready for Phaser game integration
- 💼 Technology Migration Services showcase
- 📱 Fully responsive design
- ⚡ Pure HTML/CSS/JS - no build step needed

## Local Development

Simply open `index.html` in your browser. No build tools or dependencies required.

```bash
# If you want a local server:
python3 -m http.server 8000
# or
npx serve
```

Then visit `http://localhost:8000`

## Customization

### Update Content
- Edit `index.html` to change text, links, and sections
- Update contact info in the contact section
- Modify colors in `style.css`

### Add Phaser Games
1. Create new HTML files in the `games/` directory
2. Include Phaser: `<script src="https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.min.js"></script>`
3. Link from the main page
4. See `games/example-game.html` for template

## Deployment Options

### GitHub Pages (Recommended - Free)

1. Create a new GitHub repository named `rollthebryce` (or `yourusername.github.io`)
2. Push your code:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/rollthebryce.git
git push -u origin main
```

3. Enable GitHub Pages:
   - Go to repository Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/ (root)`
   - Save

4. Your site will be live at `https://yourusername.github.io/rollthebryce/`

### Custom Domain (Optional)
- Add a `CNAME` file with your domain name
- Configure DNS settings with your domain registrar
- Point to GitHub Pages

### Alternative Hosting

**Netlify:**
- Drag and drop the folder to [netlify.com](https://www.netlify.com/)
- Or connect your GitHub repo for auto-deployment

**Vercel:**
```bash
npx vercel
```

**Cloudflare Pages:**
- Connect your GitHub repo at [pages.cloudflare.com](https://pages.cloudflare.com/)

## File Structure

```
rollthebryce/
├── index.html          # Main page
├── style.css           # Terminal styling
├── script.js           # Interactivity
├── games/              # Phaser games directory
│   └── example-game.html
├── README.md           # This file
└── CLAUDE.md           # Project guidelines
```

## License

MIT License - feel free to use as a template for your own site!
