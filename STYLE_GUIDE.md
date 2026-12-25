# Customize the portfolio

All pages use **theme.css** for fonts, font sizes, font weights, colors and major spacing settings. Edit it in VS Code, Notepad or any text editor. Do not edit Font Awesome when changing typography: it defines icon glyphs, not the text fonts.

## Option 1 — visual editor (easiest)

Open `style-editor.html` in a browser. The editor previews each page and can simulate mobile width. Choose a page, change fonts, sizes and colors, then click **Download theme.css**. Replace the portfolio's existing theme.css with the downloaded file. The visual editor cannot change files on GitHub by itself. If you reopen the editor directly from a file, use **Load your current theme.css** to load your latest edits.

## Option 2 — edit CSS directly

For example:

```css
--font-body: Arial, Helvetica, sans-serif;
--font-heading: Georgia, "Times New Roman", serif;
--size-body: 17px;
--size-section-title: clamp(1.8rem, 3vw, 2.5rem);
--size-nav: 0.9rem;
--ink: #203342;
--heading-ink: #15374a;
--blue: #175b80;
--teal: #216f70;
--paper: #ffffff;
```

Use a font stack available on your visitors' devices; arbitrary local fonts may fall back to the next name on other computers. Use CSS units (px, rem, em, clamp()) for sizes. Colors use hex notation. Resume has its own typography and print size.

## Preview locally

Extract the ZIP. Open index.html for the site and style-editor.html to customize. To run a local server, open a terminal in the extracted folder and run `python -m http.server 8000`, then visit http://localhost:8000. This also makes the editor automatically load the current CSS.

## Update GitHub Pages

Back up your repository first or make a new branch. Upload the contents of the ZIP (not the enclosing directory or the ZIP itself) into the root of djoshi1000/djoshi1000.github.io. Preserve the assets directory structure. Review the changes and commit. The current ZIP contains all original repository files plus the new case study and theme controls; no live repository has been modified.

## Procurement project

The detailed case study is procurement.html, linked from Home and Professional Work. It contains your actual Power BI screenshot, a separate interactive public-data example and source notes. The screenshot is not a live embed. If your organization authorizes public publishing, you may later add the approved public embed URL; do not paste a private report link or publish organization-controlled data without authorization. The case study reflects the curated training dataset, not a claim of automated PDF/LLM extraction or verified invoices.
