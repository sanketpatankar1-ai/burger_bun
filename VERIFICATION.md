# Uniq Burger verification

## Reference and implementation
The monitor region was sampled about every 0.49 seconds from the 2,716-frame recording. The recording was used for comparison only. The showcase includes stills, prompts and design notes. It does not provide the original app, editable layered products, type files or 3D models.

| Recording | Reconstructed behavior |
|---|---|
| 0–8 s | Double, Wheel, Crunch and Lot hero with manual selection, swipe and timed rotation |
| 8–14 s | Eleven independently transformed photo layers, reversible sticky sequence, ingredient toggles and gram/price calculation |
| 14–23 s | Cover, rotating leaf, illustrated category pages, clickable dishes |
| 23–28 s | Three shop categories with live labels, prices and add controls |
| 28–35 s | Stack, removal, needle, animated totals and combo discount |
| 35–42 s | Three selectable pizzas, pointer rotation, pulled slice and cheese counter |
| 42–48 s | Five offers with tear and selector changes |
| 48–53 s | Six photo choices and a 30-piece flip reveal |
| 53–62 s | Receipt, quantities, delivery/pickup and local animated packing |
| 62–70 s | Interactive footer, return to hero. White brand sequence interpreted as entry/replay only |

## Checks
- Vite production build with TypeScript, offline bundle, geometry and DOM tests passed. Geometry tests cover the preserved mesh implementation only. The live stack uses photographic layers to avoid the distorted green filler seen in the earlier mesh version.
- Browser screenshots of all ten sections. Responsive sampling via audit.html at 1920×1080, 1440×900, 1280×800, 768×1024 and 390×844. These are CSS viewports shown scaled for inspection. Separate unscaled 1280×720 before and after views are stored by proofs.html in the preview browser only.
- Corrected book displacement, food remnants on the scale, tabletop logos, distorted product cards and text, pizza positioning and an ingredient gap. Hero and burger photos are derived from the supplied showcase. Some surrounding image edges and layer seams remain visible.
- Browser checks included four-page wheel travel down and back, a six-second scripted assembly sweep, removal of lettuce (462 g, ₹332), burger and fries (666 g, ₹478), removal of fries (486 g, ₹349), Burnt Edge pickup (₹629), packing and confirmation. Automated DOM receipt test totaled ₹2,216 and exercised menu, category, offers, photos, scale, quantity and reset. Checkout is local and sends nothing.
- The first assembly sweep recorded 331 frame intervals in 6000 ms. After scrub changes the 1280×800 scaled test recorded 360 intervals in 6000 ms, 17.4 ms p95, zero observed long tasks and zero completed images with missing dimensions. The browser console had no warnings or errors during the final desktop pass. No complete network trace, hardware trackpad, physical touchscreen, continuous video export or all-device frame-rate guarantee.
- Run npm run dev, then open /audit.html and choose a viewport, scene or Measure to repeat the timed sweep. Use / for the site.

## Assets and remaining differences
ASSET-SOURCES.csv lists the 109 local WebP files including retained original crops, dimensions, usage, sources and license notes. The showcase README credits Dale Cruse, Nenad Stojkovic and Choo Yut Shing (CC BY 2.0, edited) without identifying each file. Verify redistribution rights before publishing.
- Replaced pep, white and burn and retired p49/p51 and full-size uses of tiny portraits. Five locally cropped Unsplash photos supplement the supplied photo grid. No recording frames are used as site imagery.
- Hero crops measure 1228×611, 1349×553 and 1453×657. Burnt Edge is limited to 400×400. These, packaging, tiles and some story photos may soften on large Retina displays. Exact originals and uniform 2× coverage remain unavailable.
- Font metrics, texture, mask edges, book artwork, pizza, promotional art, story photos, bag motion and timing are approximations. Mobile is an adaptation. The photo stack has no free 3D camera. The cart is in memory and the demo does not process payments or dispatch orders.
