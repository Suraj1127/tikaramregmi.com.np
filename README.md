# tikaramregmi.com.np

Tikaram Regmi's personal site, in Nepali. Built with [Quarto](https://quarto.org) and published to GitHub Pages automatically on every push to `main`. Same setup as surajregmi.com, with only Home (गृहपृष्ठ) and Posts (लेखहरू).

## Everyday use

**Write a new post**

1. Make a folder in `posts/` named like `2027-01-15-my-topic` (English letters, because it becomes the web address).
2. Create `index.qmd` inside it with `title`, `date`, `description`, `categories` and `image` (put the picture in the same folder), then write in Markdown.
3. Preview locally: `quarto preview`.
4. Publish: `git add . && git commit -m "New post" && git push`. The site updates in about 2 minutes.

Write `date` in the English calendar, like `2027-01-15`. The site shows it in Bikram Sambat with Nepali digits. The calendar table in `scripts/nepali-dates.ts` covers 2070 to 2090 BS.

**Change the photo**: replace `images/profile.jpg`.

**Add links** (Facebook, YouTube, email): add them under `navbar: right:` in `_quarto.yml` and `about: links:` in `index.qmd`.

## Files

| File | What it is |
|---|---|
| `_quarto.yml` | Site settings: title, menu, links, theme |
| `_language.yml` | Quarto's own labels, translated to Nepali |
| `index.qmd` | Home page |
| `blog.qmd` | List of posts, with categories and search |
| `404.qmd` | Page shown for a wrong address |
| `posts/` | One folder per post |
| `theme.scss`, `styles.css`, `fonts/` | Nepali typeface (Mukta) and small style tweaks |
| `scripts/nepali-dates.ts` | Converts dates and counts to Nepali after each build |
| `nepali-labels.html` | Translates labels that appear only in the browser |
| `CNAME` | Custom domain |
| `.github/workflows/publish.yml` | Builds and publishes on every push |

## One-time setup

1. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**, then re-run "Publish site" under **Actions** if it ran before this.
2. Your profile → **Settings → Pages → Add a domain** → `tikaramregmi.com.np`. Add the TXT record GitHub shows, then click **Verify**.
3. Repo → **Settings → Pages → Custom domain** → `tikaramregmi.com.np` → Save.
4. Where the domain's DNS is managed, add the records below. In Cloudflare, use **DNS only (grey cloud)**.
5. When it becomes clickable, tick **Enforce HTTPS**.

| Type | Name | Content |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `suraj1127.github.io` |
