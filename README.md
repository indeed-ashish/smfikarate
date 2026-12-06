# Shotokan Martial Art

Static website for **Shotokan Martial Art** (Central Delhi, led by Shihan Vijay Kumar), ready for zero-config deployment on **Vercel** and **GitHub Pages**.

## Deploy to Vercel

### Option 1: Git Push + Vercel Dashboard (Recommended)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel reads `vercel.json` automatically (`vite` framework preset, `npm run build`, `dist` output directory) and deploys on every push.

### Option 2: Vercel CLI
```bash
npx vercel
# For production:
npx vercel --prod
```

## Deploy to GitHub Pages

### Option 1: Automatic Deployment via GitHub Actions
1. Push this repository to GitHub with `main` as the default branch.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds `dist/` with relative `./` paths so it works at `https://<username>.github.io/<repo-name>/` or a custom domain.

### Option 2: Manual Build
```bash
npm install
npm run build
```
Publish the generated `dist/` folder to any static host.
