# Billieverse — Happy 23rd Birthday, Shalini ❤️

An interactive, multi-scene birthday gift web application built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, tailored in a blood-red & dark burgundy aesthetic for Shalini ("Billie") turning 23.

---

## ✨ Features & Scenes

1. **Opening — A Message for Billie**: Twinkling red stars, glowing crimson heart, sequential typewriter lines, and floating heart transition.
2. **The Heart Tree**: Animated HTML5 Canvas trunk & branches blooming with hundreds of crimson and blood-red hearts (tap the canopy for extra hearts).
3. **The Birthday Celebration**: Bespoke blood-red & cream cake with 23 animated candles, prominent `23` topper, confetti, and an interactive **Make a Birthday Wish** extinguish + stardust animation.
4. **The Pahadi Soul**: Atmospheric Himalayan mountain peaks, pine trees, crimson-purple sunset, glowing mountain village lights, and interactive shooting stars on click.
5. **Pop the Balloons**: 7 floating crimson/burgundy/pink/cream balloons with pop sound, confetti bursts, progress counter, and hidden wishes.
6. **Our Little Memory Wall**: Balanced Polaroid photo wall displaying all 12 personal photos from `public/photos/` at full width & height, with handwritten captions and a click-to-enlarge lightbox.
7. **The Secret Letter**: Blood-red envelope with a golden wax seal that animates open to reveal a cream handwritten letter over a softly blurred backdrop.
8. **Final Surprise**: Hundreds of glowing red hearts floating upward on a 60 FPS canvas with the closing message and replay option.

---

## 🛠️ Local Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```

---

## 🎨 How to Customize Everything

All text, names, messages, cat notes, balloon wishes, letter content, music, and photo paths live in one file:

👉 `src/config/billieConfig.js`

### Adding Your Personal Photos (5–10 photos)

1. Drop your 5–10 personal photos into `public/photos/` (by default `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg`, `5.jpg`, `6.jpg`).
2. Open `src/config/billieConfig.js` and customize `memories.items` with your filenames and captions:
   ```js
   {
     id: 'mem-1',
     imageUrl: '/photos/1.jpg',
     caption: 'Your custom memory caption here',
     date: 'Dec 2026',
     rotation: -3,
     theme: 'sunset',
   }
   ```

### Adding Custom Background Music (Optional)

- By default, Billieverse plays a built-in gentle Web Audio ambient melody so it works without external files.
- To use your own song, place an MP3 file in `public/music/` (e.g. `public/music/billie-song.mp3`) and set `music.customTrackUrl` in `src/config/billieConfig.js` to `'/music/billie-song.mp3'`.

---

## 🚀 Vercel Deployment Instructions

### Option 1: Deploy via Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the prompts (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`), then run `vercel --prod` to publish to production.

### Option 2: Deploy via GitHub + Vercel Dashboard
1. Push this repository to GitHub (make sure `public/photos/*` are committed if using static photos).
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel automatically detects `vite.config.js` and `vercel.json`:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy** and share the live link with Shalini! ❤️
