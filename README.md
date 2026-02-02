# 💕 For Vaibhavi - A Valentine's Love Portal

A breathtakingly beautiful, interactive Valentine's gift website with 5 unique 3D worlds to explore. Built with love using Next.js 15, Three.js, and Framer Motion.

## ✨ Features

### 🌟 The Gateway
- Stunning 3D portal with floating particles
- 5 magical orbs leading to different experiences
- Beautiful animations and effects

### 🌌 The 5 Worlds

| World | Experience | Interactive Elements |
|-------|-----------|---------------------|
| **✨ Starlight** | Constellation | Click stars to reveal love messages |
| **📜 Timeless** | Love Letters | Break the wax seal to read your poems |
| **🌸 Bloom** | Garden of Us | Click flowers to make them bloom with reasons |
| **📖 Journey** | Timeline | Navigate through your relationship milestones |
| **💫 Infinite** | Million Reasons | Flip cards to reveal infinite reasons I love you |

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Your Content

#### 📸 Photos
Add your photos to `/public/photos/`:
- `couple-1.jpg`, `couple-2.jpg`, `couple-3.jpg` - Photos of you two together
- `her-1.jpg`, `her-2.jpg`, ... `her-6.jpg` - Photos of Vaibhavi

#### 🎵 Music
Add your song to `/public/music/`:
- Rename your audio file to `song.mp3`
- Recommended: "Tum" by Atif Aslam

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview.

### 4. Deploy to Vercel
```bash
npx vercel
```

Or connect your GitHub repo to [Vercel](https://vercel.com) for automatic deployments.

## 🎨 Customization

### Edit Content
All text content is in `/src/lib/content.ts`:
- Names and nicknames
- Key dates
- Poems and messages
- Reasons I love you
- Timeline events
- Final message

### Edit Photo Captions
Photo captions are in `/src/components/worlds/PhotoGallery.tsx`

### Colors
Edit the color scheme in `/src/app/globals.css`

## 📁 Project Structure

```
val/
├── public/
│   ├── music/
│   │   └── song.mp3          # Add your song here
│   └── photos/
│       ├── couple-1.jpg      # Add couple photos
│       ├── couple-2.jpg
│       ├── couple-3.jpg
│       ├── her-1.jpg         # Add photos of her
│       ├── her-2.jpg
│       └── ...
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles & colors
│   │   ├── layout.tsx        # Root layout with fonts
│   │   └── page.tsx          # Main entry point
│   ├── components/
│   │   ├── AudioPlayer.tsx   # Music player
│   │   ├── BackButton.tsx    # Navigation
│   │   ├── Gateway.tsx       # Main portal
│   │   ├── LoadingScreen.tsx # Loading animation
│   │   ├── three/            # 3D components
│   │   └── worlds/           # The 5 worlds
│   └── lib/
│       └── content.ts        # All text content
└── package.json
```

## 💡 Tips

1. **Desktop First**: The experience is best on desktop/laptop
2. **Enable Sound**: Turn on the music for full effect
3. **Take Your Time**: Each world has hidden secrets to discover
4. **Share the Link**: She can show it off to friends!

## 🛠 Tech Stack

- **Next.js 15** - React framework
- **React Three Fiber** - 3D rendering
- **Drei** - Useful 3D helpers
- **Postprocessing** - Visual effects (bloom, vignette)
- **Framer Motion** - Animations
- **Tailwind CSS v4** - Styling
- **TypeScript** - Type safety

## 💝 Made With Love

*"सप्त जन्म तू मारे सहचारिणी थाय"*  
*Seven lifetimes, and I'd choose you in every single one.*

---

**For Vaibhavi, from Parjanya** 💕
