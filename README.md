# Pay By Asia website

Static site (HTML, CSS, JS, SVG). No build step.

## Put it on GitHub Pages
1. Create a repository, then upload **everything in this folder** (including hidden `.nojekyll`).
2. Repo > Settings > Pages > Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`.
3. Edit the `CNAME` file: replace `www.yourdomain.com` with your real domain.
4. At your domain registrar add DNS records:
   - `www`  CNAME -> `YOUR-GITHUB-USERNAME.github.io`
   - Apex domain: four A records -> 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
5. In Settings > Pages enter your custom domain and tick "Enforce HTTPS".

## Edit
- Contact email: `assets/js/main.js` (`TO`)
- Colors: top of `assets/css/style.css`
- Logo and art: `assets/img/*.svg`
