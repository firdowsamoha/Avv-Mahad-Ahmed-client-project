# Portfolio website: Mahad Ahmed Mohamed

- `content.js` holds all text, links and file names. This is the only file you normally edit.
- `build.mjs` turns `content.js` into `site/index.html` and lists the placeholders that are left.
- `site/` is the finished website. Upload this folder.

## Change the content
1. Install Node.js 18 or later (nodejs.org).
2. Edit `content.js`.
3. Run `node build.mjs` in this folder.

## Add your files
- Portrait: replace `site/images/portrait.webp` (720 × 940 px, WebP with a transparent background, face in the centre). It sits in front of the blue rectangle (`.card::before` in `site/style.css`), and its lower part fades into the hero.
- CV: the website offers `site/mahad-ahmed-mohamed-cv.pdf`. Its text is in `cv/cv.html` (fonts in `cv/fonts/`): edit it, open it in Chrome and print to PDF (A4, background graphics on, headers and footers off). Or replace the PDF with your own under the same name.
- Project images: save them in `site/images/` at about 1200 × 825 px. They appear in a frame inside the drawing. Set `image` and describe the picture in `imageAlt`.

## The contact form
Messages go to the email address in `formEndpoint` (`content.js`) through formsubmit.co, a free service that needs no account.
1. Once the site is online, send one test message from the form.
2. FormSubmit then emails an activation link to that address. Open it (check Spam too). Messages arrive from then on.
3. If the site moves to a new domain, send a test again in case it asks for a new activation.

To use another service, put its address in `formEndpoint`; it must accept a JSON POST. If a message cannot be delivered, the visitor is offered email or WhatsApp with the message filled in.

## Put it online
**Vercel:** import this repository and press Deploy; `vercel.json` holds the settings. After that, every push to `main` updates the site.

**Netlify:** import this repository and press Deploy; `netlify.toml` holds the settings, and the site's address is filled in by itself.

**Without GitHub:** drag the `site` folder onto Netlify Drop (app.netlify.com/drop), or upload its contents to any web host.
Once you have a domain, set `siteUrl` and build again so shared links show the preview image.

## Light and dark mode
The site follows the visitor's device setting. The button in the header switches it, and the browser remembers the choice. Both sets of colors are at the top of `site/style.css`: `:root` is light, `[data-theme=dark]` is dark.

## Motion
All animation sits in the `prefers-reduced-motion` block and the last section of `site/script.js`, and is off for visitors who prefer reduced motion.
