# Disha Uniyal — Portfolio

Next.js site: Home (project grid), About (interactive shelf), Sketches (drag board) and five case studies pulled from Figma.

---

## 1. Fill in your details (5 minutes)

Everything personal is in **`content/site.ts`**. Search for `TODO`:

- `email`, `socials` (LinkedIn / Behance / Instagram URLs), `resume`, `url` (your domain)
- `currentCompany` (it says "Open to new roles" for now)
- `about.paragraphs` (rewrite in your own voice), `about.experience` (your roles and dates)
- `about.shelf.playlist` (the record player links here) and `about.shelf.books`
- `about.testimonials` stays hidden until you add real ones

**Your photo:** save a square photo as `public/me.jpg`. It shows up on the home page and in the frame on the shelf.

Case study text, prototype links and the Khwaaish timeline are in **`content/projects.ts`**.

---

## 2. Updating a case study after you edit it in Figma

Each case study page is coded, not images. The order is: title, Overview, live demo, then your Figma write-up.

- **Write-up text** (headings, paragraphs, cards, tables, decisions): `content/case/<project>.json`. Each block is one Figma section, in the same order. To fix wording, edit the `"t"` text in that file.
- **Screens** shown in the grey panels: `public/work/<project>/s/<figma-node-id>.webp`. To update one, export that screen from Figma (PNG, 2x), save it under the same name, and run `npm run images`.
- **Overview paragraph**: the `fallback` text of the first section in `content/projects.ts`.

If you rework a whole section in Figma, ask Claude to re-sync that case study: it reads the file again and regenerates the JSON.

**Home card image:** `public/work/<project>/cover.webp` (or `cover.jpg`).
**Home card video:** add `cover.mp4`, a short, muted loop. Keep it under about 4 MB. It only plays while on screen.

**Sketches page:** any image you drop into `public/sketches/` is added to the board.

---

## 3. Run it on your computer (optional)

You need Node.js 20 or newer (download it from nodejs.org).

```bash
npm install
npm run dev        # open http://localhost:3000
```

---

## 4. Put it online with Vercel

**Easiest path, with automatic updates:**
1. Install **GitHub Desktop** → File → Add local repository → pick this folder → "create a repository" → **Publish repository** (it can stay private).
2. Go to **vercel.com** → Add New → Project → Import that GitHub repo → **Deploy**. You don't need to change any settings, because Vercel detects Next.js.
3. From then on, every time you commit and push in GitHub Desktop, Vercel redeploys automatically.

**No-GitHub path:** in a terminal in this folder run `npx vercel` and follow the prompts, then `npx vercel --prod`.

## 5. Connect your GoDaddy domain

1. In Vercel: your project → **Settings → Domains** → add `yourdomain.com`. Also accept adding `www.yourdomain.com`.
2. Vercel shows a **domain card** with the exact records for your project. Copy them from there.
3. In GoDaddy: **My Products → your domain → DNS → DNS Records**:
   - Delete the existing **A** record for `@` (often called "Parked") and any **Domain Forwarding**.
   - Add **A** · Name `@` · Value = the IP from Vercel's card (commonly `76.76.21.21`).
   - Edit/add **CNAME** · Name `www` · Value = the CNAME from Vercel's card (for example `xxxx.vercel-dns-017.com`).
4. Wait. This usually takes minutes but can take a few hours. Vercel turns the card green and adds HTTPS automatically.
5. Update `url` in `content/site.ts` to your domain.
