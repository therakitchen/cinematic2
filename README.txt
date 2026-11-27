THERA KITCHEN — CINEMATIC SERUM HOMEPAGE

This package is a standalone GitHub Pages-ready website prototype. The homepage has been redesigned as a scroll-led serum story inspired by the uploaded coffee website reference video: warm editorial palette, oversized serif typography, product-centered opening scene, and a continuous serum ribbon progressively revealed as the visitor scrolls.

FILES
- index.html: redesigned cinematic homepage
- assets/cinematic.css: homepage design and responsive styles
- assets/cinematic.js: scroll-linked serum path and reveal transitions
- shop.html, workshops.html, about.html, contact.html: original supporting pages
- assets/style.css, assets/site.js: supporting page styles and interactions
- .nojekyll: GitHub Pages helper

IMPORTANT BEFORE LAUNCH
- The dropper bottle is currently a CSS illustration, not a photograph of a real Thera Kitchen product.
- The serum ribbon is a custom SVG scroll-reveal effect. It is a visual prototype, not a photorealistic 3D liquid simulation.
- Replace the illustrative bottle with a real product image or a rendered sequence once the final serum/product is selected.
- Add confirmed product prices, inventory, checkout links, workshop dates, and CRM/newsletter integration before accepting orders or leads.
- Test on current desktop and mobile browsers. The page honors reduced-motion preferences.

PUBLISHING
Upload the contents of this folder to the root of the GitHub repository. Keep index.html at repository root. In GitHub, open Settings > Pages, select Deploy from a branch, choose main and /(root), then Save.


CINEMATIC SERUM SEQUENCE
The homepage now uses 16 photorealistic serum frames in assets/serum-frames/. The sequence is scrubbed by scroll position. Keep the assets folder and all 16 frames together when deploying. This is a rendered image sequence, not a live 3D WebGL simulation.


WEBGL / THREE.JS SERUM EXPERIENCE
- assets/liquid-3d.js builds a real-time Three.js scene: amber dropper bottle, glass pipette, falling droplet, glossy translucent liquid ribbon, bubbles and final ripple pool.
- Scroll position moves the camera down the continuous 3D liquid path and progressively reveals the ribbon.
- Three.js is loaded from jsDelivr CDN at runtime; visitors need an internet connection. GitHub Pages static hosting is supported.
- This is procedural real-time 3D with custom shader shading and a sculpted tube mesh, not a physically simulated fluid solver.
- Test on iOS Safari, Android Chrome and desktop browsers before launch. Reduced-motion preference disables the WebGL layer.
