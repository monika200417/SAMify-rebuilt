# samify-rebuilt

Static rebuilt clone of the SAMify site shown in `samify.mp4`.

Open `index.html` directly in a browser. The team photos and assistant avatar are intentionally placeholder holders:

- Team placeholders are generated in `app.js` inside the `team` array.
- The assistant avatar is the `.avatar-holder` element in `index.html`.
- To use real images, replace each placeholder span with an `img` tag and keep the same wrapper class.

Main files:

- `index.html` - page structure and modals.
- `styles.css` - visual system, layout, animations, responsive behavior.
- `app.js` - cards, carousels, modal previews, hero rotation, chips, and contact behavior.
