# 🐱 Retro Cat Feeder - A Nostalgic Web Experience

Welcome to the **Retro Cat Feeder**, a hilariously nostalgic web application that takes you back to the golden age of the internet (circa 1996-2002)! Feed a virtual cat, watch the legendary OIIA cat video, and relive the glory days of GIFs, marquees, and Comic Sans.

## ✨ Features

### Core Features
- **🐟 Interactive Cat Feeding**: Drag and drop a fish onto the cat to feed it! (Or just click the fish)
- **🎵 OIIA Cat Video**: Embedded YouTube player featuring the legendary OIIA cat video
- **📊 Real-time Statistics**: Track how many times the cat has been fed
- **😺 Cat Mood System**: The cat gets happy when fed and hungry again after 5 minutes
- **👥 Visitor Counter**: Classic 90s-style visitor counter
- **📝 Guestbook**: Sign the guestbook and leave your mark!
- **💾 SQLite Database**: All data persisted in a real SQL database

### Retro Features & Easter Eggs
- **🌈 Rainbow Animated Text**: Because why not?
- **🚧 "Under Construction" Banner**: A true classic
- **✨ Starry Background**: Animated twinkling stars
- **💃 Dancing Cat Emojis**: Synchronized dancing cats
- **🎮 Konami Code**: Try entering the Konami Code (↑ ↑ ↓ ↓ ← → ← → B A) for a surprise!
- **📺 ASCII Art Cat**: Retro text-based cat that changes expressions
- **💬 Speech Bubbles**: The cat tells you when it's hungry
- **🎨 90s Color Palette**: Windows blue background, neon colors, and beveled borders
- **🔗 Web Ring**: Fake web ring navigation (it's retro, it doesn't have to work!)
- **🖼️ "Best Viewed In Netscape Navigator"**: Because IE was never cool

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. The project is already set up! Just install dependencies:
```bash
npm install
```

2. Build the TypeScript code:
```bash
npm run build
```

3. Start the server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

### Development Mode

For development with auto-reload:
```bash
npm run dev
```

## 📁 Project Structure

```
sample_typescript_app/
├── src/
│   ├── server/
│   │   ├── index.ts          # Express server
│   │   └── database.ts       # SQLite database operations
│   └── public/
│       ├── index.html         # Main HTML page
│       ├── css/
│       │   └── style.css      # Retro 90s styling
│       └── js/
│           └── app.js         # Client-side JavaScript
├── cat-feeder.db             # SQLite database (created automatically)
├── package.json
├── tsconfig.json
└── README.md
```

## 🎮 How to Use

1. **Feed the Cat**: Drag the fish (><((((°>) onto the cat ASCII art, or just click the fish!
2. **Watch the Cat's Mood**: The cat mood indicator shows if the cat is HUNGRY or HAPPY
3. **Watch the Video**: Click play on the embedded OIIA cat video
4. **Sign the Guestbook**: Leave a message about your cat-feeding experience
5. **Find Easter Eggs**: Try the Konami code, explore the dancing cats, and check the browser console!

## 🗄️ Database Schema

The application uses SQLite with the following tables:

- **feed_log**: Records every time the cat is fed
- **visitor_count**: Tracks total visitor count
- **cat_mood**: Stores the cat's current mood and last feeding time
- **guestbook**: Stores guestbook entries from visitors

## 🎨 Design Philosophy

This application is a loving tribute to the early internet, featuring:
- Excessive use of bright colors
- Animated GIFs from the Web Archive
- Blink tags (simulated with CSS)
- Marquee text
- ASCII art
- Comic Sans MS font
- Rainbow gradients
- Dancing emojis
- Everything that made the 90s internet glorious

## 🔧 API Endpoints

- `POST /api/feed` - Feed the cat
- `GET /api/stats` - Get current statistics
- `POST /api/visit` - Increment visitor counter
- `POST /api/guestbook` - Add guestbook entry
- `GET /api/guestbook` - Get guestbook entries

## 🐛 Known Features (Not Bugs!)

- The cat will get hungry again after 5 minutes (this is intentional!)
- Some retro GIF images may not load (they're from web.archive.org)
- The web ring links don't go anywhere (it's a simulation!)
- Everything is intentionally over-the-top

## 🎯 Future Enhancements (Maybe?)

- Multiple cat skins
- Different types of fish
- Cat mini-games
- MIDI background music (because why not?)
- More ASCII art variations
- Cat achievement system
- Animated under construction workers

## 📜 License

MIT License - Feel free to feed cats anywhere!

## 🙏 Credits

- OIIA Cat Video: https://www.youtube.com/watch?v=IxX_QHay02M
- Retro GIFs: Various sources from web.archive.org
- Inspiration: The glorious 90s internet

## 🎉 Have Fun!

Remember: The internet was weird, wonderful, and full of cats. This app celebrates that legacy!

**Made with ❤️ and excessive nostalgia**
