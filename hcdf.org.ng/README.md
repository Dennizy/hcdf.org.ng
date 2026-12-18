# HCDF Website (Helen's Community Development Foundation)

Static site (HTML, CSS, JavaScript) with Decap CMS. No database, no paid hosting.

## Folders
- `public/` the website and `public/admin/` (the CMS at /admin)
- `content/upcoming/`, `content/activities/`, `content/testimonies/`, `content/settings/` everything you edit in the CMS
- `public/images/` your real photos and logo, `public/images/uploads/` new CMS uploads
- `api/` three small Vercel functions (CMS login, testimony saving)
- `scripts/build.js` turns the content files into `public/content.json` on every deploy

## Setup (about 20 minutes)
1. Create a new empty GitHub repository called `hcdf-website`. Upload all these files to it (or `git init`, `git add .`, `git commit -m "HCDF site"`, `git branch -M main`, `git remote add origin <your repo url>`, `git push -u origin main`).
2. Go to vercel.com, sign in with GitHub, click Add New Project, import `hcdf-website`, keep every default (vercel.json already sets the build and output), click Deploy. Note your address, for example `https://hcdf-website.vercel.app`.
3. In GitHub open `public/admin/config.yml` and change `repo` and the two `YOUR-SITE.vercel.app` lines to your real values. Commit.
4. GitHub login for the CMS: GitHub, Settings, Developer settings, OAuth Apps, New OAuth App. Homepage URL is your Vercel address. Authorization callback URL is `https://YOUR-SITE.vercel.app/api/callback`. Register, copy the Client ID, click Generate a new client secret and copy it.
5. Testimony saving token: GitHub, Settings, Developer settings, Fine-grained tokens, Generate. Pick only the `hcdf-website` repo, set Contents to Read and write. Copy the token.
6. Vercel, your project, Settings, Environment Variables. Add: `OAUTH_CLIENT_ID`, `OAUTH_CLIENT_SECRET`, `GITHUB_TOKEN`, `GITHUB_REPO` (example `yourname/hcdf-website`), `GITHUB_BRANCH` (`main`). Then Deployments, Redeploy.
7. Open `https://YOUR-SITE.vercel.app/admin`, click Login with GitHub, allow access.
8. First post: Upcoming Activities, New Upcoming Activities, fill Title, Date, Time, Venue, Description, Image, click Publish. Wait about one minute and refresh the live site.

## Daily use
- Approve a testimony: Testimonies, open the entry, switch Approved on, Publish. New visitor testimonies arrive switched off.
- Change bank details or the WhatsApp number: Site Settings, Donate and Bank Details.
- Change the WhatsApp Channel link and button text: Site Settings, WhatsApp Channel.
- Anyone who edits needs write access to the GitHub repo.

## Forms
Contact, volunteer and receipt forms use formsubmit.co and email `hcdfofficial@gmail.com` (change it under Donate and Bank Details, Receipt Email). The first submission sends one activation email to that address. Click Activate once, then every form works.

## Run locally
`npm run build` then open `public/index.html` with any static server, for example `npx serve public`.
