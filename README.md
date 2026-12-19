# Phở Nguyễn Restaurant

[Website](https://saiharshilk.github.io/pho-nguyen-restaurant/) · Milpitas, California

Static bilingual React and TypeScript site built with Vite, Tailwind, React Router, Lucide, Three.js, React Three Fiber, Drei and GSAP ScrollTrigger. Hash routes support direct links to #/menu, #/visit, #/food and #/help.

## Develop

Use Node 24 and npm ci, then npm run dev. Open the URL Vite prints. Run npm run build for type checking and static output in dist. Use npx vite preview to inspect it. With Chrome installed and the dev server on port 5173, npm test runs the browser smoke test and regenerates public/0.webp through 3.webp from WebGL. Run node scripts/test.mjs followed by the live URL with a trailing slash to test without replacing renders.

## Editing

- src/data.ts contains contacts, hours in Pacific time (24-hour numbers and Sunday = 0), review snapshot, menu and FAQ. Keep the schedule wording in src/main.tsx and JSON-LD in index.html consistent when changing details.
- Menu entries contain Vietnamese title, English description, Vietnamese description and category. FAQ headings contain two strings. Questions contain English and Vietnamese followed by answers in the same order. The hours, phone and map keys insert shared controls. Other translations are paired in t() calls in src/main.tsx.
- scripts/bowl.py exports the ceramic profile with Blender 5.3. Run blender -b -P scripts/bowl.py from the project root. Run node scripts/sign.mjs to rebuild the Barlow sign outlines.
- src/model.ts assembles layered ingredient meshes and batches geometry by material. src/Viewer.tsx handles camera, shaders, lighting, drag and animated group offsets. To add a dish, append its menu entry, implement its numerical branch in dish(), update the carousel count and test loop, then regenerate fallback images. Index 4 reserves the spicy broth variation for future verification.
- public contains original scene renders, meshes and vector work. Fontsource fonts carry their included licenses. Third-party libraries retain their own licenses. Restaurant details and review excerpts are specific to this business.

## Publishing

Push main or dispatch Pages in GitHub Actions. Settings → Pages must use GitHub Actions. The workflow installs from the lockfile, builds and deploys dist. For a fork change the base in vite.config.ts, canonical and social URLs, robots, sitemap and smoke test URL. If assets fail check that base first. For absent motion check WebGL 2, reduced motion and the console. The map requires Google access.

## Business checks

[Restaurant reference](https://phonguyenmilpitas.com/) lists 10 AM to 8 PM except Tuesdays and a snapshot of 4.3 from 308 reviews. Ratings change. The supplied review excerpts and spending range are customer reports. Confirm holiday exceptions, menu availability, full pricing, delivery coverage, accessibility, payment and reservation policies with staff. No online ordering service is assumed.
