# nurnasim.com — Personal Website v3

**v3 Update:** Halo arc hero design (inspired by your reference) + warm beige hero accent + authentic brand icons (Illustrator, Perplexity, Gemini, ChatGPT, Claude, Photoshop).

## 📁 Files

- `index.html` — Main HTML
- `styles.css` — Styling with halo arc + warm hero + white theme rest
- `script.js` — Animations and interactions

## 🚀 View Locally

1. Extract zip file
2. Double-click `index.html`
3. Opens in browser

## 🖼️ Adding Your Portrait Photo

**Important:** For the halo arc design, your photo should be:
- **Vertical portrait** (e.g., 800x1000 or 1000x1250 pixels) - NOT square
- **Upper body visible** (face + shoulders, like a formal headshot)
- **Plain background preferred** (any color works, but plain looks best)
- Your face should be in the upper-center area

### Steps:

1. Save your photo as `portrait.png` in the project folder
2. Open `index.html`, find `<div class="portrait-placeholder">` (around line 95)
3. Replace the entire `<div class="portrait-placeholder">...</div>` block with:
   ```html
   <img src="portrait.png" alt="Nur Nasim">
   ```
4. Save and refresh browser

## 🎨 What's Different from v2

### Hero Section
- ✅ **Halo arc** instead of full circle orbits (matches your reference)
- ✅ **Glowing light trail** connects tools (warm amber/gold glow)
- ✅ **Authentic brand icons** — Illustrator, Perplexity, Gemini, ChatGPT, Claude, Photoshop (same as your reference)
- ✅ **Warm beige/cream background** — warm contrast with cool blue rest of site
- ✅ **Subtle floating animation** — tools gently float up and down
- ✅ **Vertical portrait layout** — accommodates upper-body photos

### Rest of Website
- Everything else same as v2 (white theme, Apple-style)
- About, Expertise, Journey, Connect sections unchanged
- Fonts: Playfair Display (italic) + Manrope + JetBrains Mono

## 🔧 Customization

### Change Hero Background Color
Edit `styles.css`, find `.hero-bg` class:
```css
.hero-bg {
    background: 
        /* Change these to your preferred warm tones */
        linear-gradient(135deg, #FDFAF3 0%, #F8F0E3 50%, #F5E9D3 100%);
}
```

### Change Halo Arc Glow Color
Edit `index.html`, find `<linearGradient id="arcGradient">` and update the color stops.

### Change Tool Icons Position
Edit `styles.css`, find `.halo-tool[style*="--pos: X"]` rules and adjust `top`, `left`, `right` values.

## 📅 Add Google Calendar Link

Open `script.js`, line ~130:
```javascript
const GOOGLE_CALENDAR_URL = 'https://calendar.app.google/YOUR_LINK_HERE';
```
Replace with your actual link.

## 🌐 Deploy

**Vercel (Free):**
1. [vercel.com](https://vercel.com) → Sign up
2. "Add New" → "Project" → drag folder in
3. Deploy → get URL in 60 seconds

---

**Contact:** hello@nurnasim.com
