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

## Connect the contact form
Until you connect a service, the form checks the entries, then lets the visitor send the prepared message by email or WhatsApp. To receive messages directly:
1. Create a form at formspree.io, or any service that accepts a JSON POST.
2. Copy its address, such as `https://formspree.io/f/abcdwxyz`, into `formEndpoint` in `content.js`.
3. Build, upload, and send yourself a test message.

The form then shows a success message once the service accepts the message, or an error with your email address if it fails.

## Put it online
**Vercel:** import this repository and press Deploy; `vercel.json` holds the settings. After that, every push to `main` updates the site.

**Without GitHub:** drag the `site` folder onto Netlify Drop (app.netlify.com/drop), or upload its contents to any web host.
Once you have a domain, set `siteUrl` and build again so shared links show the preview image.

## Light and dark mode
The site follows the visitor's device setting. The button in the header switches it, and the browser remembers the choice. Both sets of colors are at the top of `site/style.css`: `:root` is light, `[data-theme=dark]` is dark.

## Motion
All animation sits in the `prefers-reduced-motion` block and the last section of `site/script.js`, and is off for visitors who prefer reduced motion.
