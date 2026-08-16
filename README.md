# VIMOK FILMS — Website

A dark, editorial cinema website built with plain HTML, CSS and vanilla JavaScript. No frameworks, no build step, no paid services.

## 1. Folder structure

```
vimok-films/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
├── images/
│   ├── hero.jpg
│   ├── showreel-poster.jpg
│   ├── work-01.jpg
│   ├── work-02.jpg
│   ├── work-03.jpg
│   ├── work-04.jpg
│   ├── about.jpg
│   └── crew.jpg
│
├── videos/
│   ├── hero.mp4        (add this yourself — see below)
│   └── showreel.mp4    (add this yourself — see below)
│
└── favicon/
    └── favicon.svg
```

The `images/` folder already contains dark, grain-textured placeholder stills so the site looks intentional out of the box. Replace them whenever you have real photography.

## 2. Replacing images

Every image has a fixed aspect ratio set in CSS, so you can drop in a new file of the same name and the layout will not shift.

| File | Used for | Suggested size |
|---|---|---|
| `images/hero.jpg` | Hero background / video poster | 1920×1080 or larger, landscape |
| `images/work-01.jpg` … `work-04.jpg` | Selected Work grid | 1600×900, landscape |
| `images/about.jpg` | About section | 1200×1500, portrait |
| `images/crew.jpg` | First crew photo | 900×1200, portrait |
| `images/showreel-poster.jpg` | Showreel poster frame | 1920×1000, landscape |

To add more crew members, duplicate a `.crew-item` block in `index.html` and give it a `style="background-image:url('images/your-file.jpg');"` on the `.crew-photo` div (remove the `placeholder-photo` class once a real photo is added).

To add more Selected Work projects, duplicate a `.work-item` block, update `data-title`, `data-year`, `data-type`, the image, and the visible index number (`05`, `06`, …).

## 3. Adding the showreel and hero video

Vimok Films is coded to work with **or without** these video files.

- **Hero background video** — export an `.mp4` (H.264, muted, ideally under ~8MB for fast loading), name it `hero.mp4`, and place it in `videos/`. It will autoplay, muted and looped, behind the hero text. If the file is missing or fails to load, `images/hero.jpg` is shown instead automatically — no code changes needed.

- **Showreel** — export an `.mp4`, name it `showreel.mp4`, and place it in `videos/`. It appears in the Showreel section with a poster frame (`images/showreel-poster.jpg`) and a play button. Sound is muted by default and only plays once the visitor presses play, with full native controls.

Recommended export settings for both: H.264 / .mp4, 1920×1080, moderate bitrate — keep file sizes small since this is a static, likely free-tier host.

## 4. Deploying to Cloudflare Pages

1. Create a GitHub repository and push the entire `vimok-films/` folder to it (or upload the folder directly if you prefer Cloudflare's drag-and-drop deploy).
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** (or **Upload assets** for a direct upload, no Git required).
3. If connecting Git: select the repository, and set:
   - **Build command:** leave blank (this is a static site, nothing to build)
   - **Build output directory:** `/` (the repository root, since `index.html` sits at the top level)
4. Click **Save and Deploy**. Cloudflare will give you a `*.pages.dev` URL once the deploy finishes.

## 5. Connecting vimokfilms.dpdns.org

1. In your Cloudflare Pages project, go to **Custom domains → Set up a custom domain**.
2. Enter `vimokfilms.dpdns.org` and follow the on-screen instructions.
3. If the `dpdns.org` domain's DNS is already managed inside the same Cloudflare account, Cloudflare will offer to add the required DNS record automatically — accept it.
4. If the domain is managed elsewhere, add a `CNAME` record at your DNS provider pointing `vimokfilms.dpdns.org` to the `*.pages.dev` address Cloudflare gives you.
5. Wait for DNS propagation and for Cloudflare to issue an SSL certificate for the domain (usually a few minutes, occasionally longer). The custom domain will show an "Active" status in the Pages dashboard once it's ready.
6. Visit `https://vimokfilms.dpdns.org/` to confirm the site is live.

## 6. Notes

- The site works fully without JavaScript: navigation links are ordinary anchors, and video uses native `<video>` controls.
- `prefers-reduced-motion` is respected throughout — grain, reveal animations, and the custom cursor are all disabled automatically for visitors who request reduced motion.
- No placeholder content has been presented as real: crew names, awards, clients and credits are left as clearly marked placeholders for you to fill in.
