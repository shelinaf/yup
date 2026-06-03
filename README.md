# Birthday e-cards — small site

This project is a cute, interactive mini-site with photo slideshow, e-cards, and background music.

Quick start

1. Open [index.html](index.html) in your browser (double-click or use a local server). This is an interactive landing page — click the letters then press Enter to reveal the site.
2. Replace photos by adding images to `assets/images/` named `photo1.jpg`, `photo2.jpg`, ... or edit `script.js` `images` array. The main site now lives at [main.html](main.html).
3. Add background music at `assets/music.mp3` (MP3). Use the music player in the Music card to play/pause.

Preview server

Run a quick local server (works on macOS):

```bash
cd /Users/elin/Desktop/yup
python3 -m http.server 8000
# then visit http://localhost:8000 in your browser
```

Customization

- Edit the messages in `script.js` under `ecardsData`.
- Swap the title/subtitle in `index.html`.
- Replace the placeholder Unsplash images by editing the `images` array.

Want me to deploy this or add a printable card PDF? Tell me which images and the song you'd like added and I can wire them in.
