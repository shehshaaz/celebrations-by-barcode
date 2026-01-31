# 🎥 Video Background Setup Guide

## ✅ Video Background Added to Hero Section!

I've updated the Hero component to include a video background that:
- ✅ **Autoplays** on page load
- ✅ **Muted** (no sound)
- ✅ **Loops** continuously
- ✅ **Responsive** (covers full screen)
- ✅ **Dark overlay** for better text readability

---

## 📁 How to Add Your Video

### Step 1: Prepare Your Video

**Recommended Video Specifications:**
- **Format**: MP4 (H.264 codec) and/or WebM
- **Resolution**: 1920x1080 (Full HD) or higher
- **Duration**: 10-30 seconds (will loop)
- **File Size**: Keep under 5MB for faster loading
- **Aspect Ratio**: 16:9 (landscape)

**Video Content Ideas:**
- Luxury fabric close-ups
- Tailoring process
- Finished wedding outfits
- Store ambiance
- Fashion show clips

---

### Step 2: Optimize Your Video

**Use a video compression tool to reduce file size:**

**Online Tools:**
- [CloudConvert](https://cloudconvert.com/mp4-converter)
- [FreeConvert](https://www.freeconvert.com/video-compressor)
- [Clideo](https://clideo.com/compress-video)

**Desktop Tools:**
- **HandBrake** (Free, Windows/Mac)
- **Adobe Media Encoder**
- **FFmpeg** (Command line)

**Compression Settings:**
- Bitrate: 2-3 Mbps
- Resolution: 1920x1080
- Frame rate: 24-30 fps

---

### Step 3: Add Video to Your Project

1. **Rename your video file** to one of these:
   - `hero-video.mp4`
   - `hero-video.webm` (optional, for better browser support)

2. **Place the video in the `public` folder:**
   ```
   barcode/
   └── public/
       ├── hero-video.mp4    ← Place your video here
       └── hero-video.webm   ← Optional: WebM version
   ```

3. **That's it!** The video will automatically load when you refresh the page.

---

## 🎬 Current Video Configuration

The Hero component is looking for:
- **Primary**: `/hero-video.mp4`
- **Fallback**: `/hero-video.webm`

The video element has these attributes:
```html
<video
    autoPlay      ← Starts automatically
    loop          ← Repeats forever
    muted         ← No sound
    playsInline   ← Works on mobile devices
    className="absolute inset-0 w-full h-full object-cover"
>
```

---

## 🎨 Visual Overlays

The video has **two overlay layers** for better text readability:

1. **Dark Overlay** (70% opacity black)
   - Ensures text is always readable
   - Can be adjusted in the code

2. **Gradient Overlay** (luxury theme colors)
   - Adds brand color tint
   - Creates premium atmosphere

---

## 🔧 Customization Options

### Adjust Overlay Darkness

In `Hero.jsx`, find this line:
```jsx
<div className="absolute inset-0 bg-luxury-black/70"></div>
```

Change `/70` to adjust darkness:
- `/50` = Lighter (50% opacity)
- `/80` = Darker (80% opacity)
- `/90` = Very dark (90% opacity)

### Change Video Source

To use a different video file name, update:
```jsx
<source src="/your-video-name.mp4" type="video/mp4" />
```

### Disable Autoplay (Not Recommended)

Remove the `autoPlay` attribute:
```jsx
<video loop muted playsInline>
```

---

## 📱 Mobile Considerations

The video is optimized for mobile with:
- ✅ `playsInline` attribute (prevents fullscreen on iOS)
- ✅ `muted` attribute (required for autoplay on mobile)
- ✅ `object-cover` class (maintains aspect ratio)

**Note**: Some mobile browsers may not autoplay videos to save data. This is normal behavior.

---

## 🚀 Performance Tips

### 1. Compress Your Video
- Keep file size under 5MB
- Use H.264 codec for MP4
- Lower bitrate for smaller files

### 2. Provide Multiple Formats
```jsx
<source src="/hero-video.mp4" type="video/mp4" />
<source src="/hero-video.webm" type="video/webm" />
```

### 3. Lazy Load (Optional)
For better initial page load, you can add:
```jsx
<video ... preload="metadata">
```

### 4. Fallback Image
Add a poster image that shows while video loads:
```jsx
<video ... poster="/hero-poster.jpg">
```

---

## 🎯 Testing Checklist

After adding your video:

- [ ] Video plays automatically on page load
- [ ] Video is muted (no sound)
- [ ] Video loops continuously
- [ ] Text is readable over the video
- [ ] Video works on mobile devices
- [ ] Page loads reasonably fast
- [ ] Video covers full screen without distortion

---

## 🐛 Troubleshooting

### Video Not Playing?

**Check:**
1. ✅ File is named exactly `hero-video.mp4`
2. ✅ File is in the `public` folder (not `src`)
3. ✅ Video format is MP4 (H.264 codec)
4. ✅ Browser supports HTML5 video
5. ✅ Hard refresh browser (Ctrl+Shift+R)

### Video Too Large?

**Solutions:**
1. Compress the video using HandBrake or online tool
2. Reduce resolution to 1280x720
3. Lower bitrate to 1-2 Mbps
4. Shorten video duration

### Video Not Looping?

**Check:**
- `loop` attribute is present in the video tag
- Video file is not corrupted

### Text Not Readable?

**Adjust overlay darkness:**
```jsx
<div className="absolute inset-0 bg-luxury-black/80"></div>
```
Increase the number (e.g., /80, /90) for darker overlay.

---

## 📂 File Structure

```
barcode/
├── public/
│   ├── hero-video.mp4      ← Your main video
│   ├── hero-video.webm     ← Optional: WebM version
│   └── hero-poster.jpg     ← Optional: Poster image
├── src/
│   └── components/
│       └── home/
│           └── Hero.jsx    ← Updated with video background
```

---

## 🎨 Alternative: Use a Stock Video

If you don't have a video yet, you can use free stock videos:

**Free Stock Video Sites:**
- [Pexels Videos](https://www.pexels.com/videos/)
- [Pixabay Videos](https://pixabay.com/videos/)
- [Coverr](https://coverr.co/)

**Search Terms:**
- "luxury fabric"
- "tailoring"
- "wedding suit"
- "fashion design"
- "textile close up"

---

## ✨ Current Status

✅ **Hero component updated** with video background  
✅ **Autoplay enabled**  
✅ **Muted for autoplay compatibility**  
✅ **Loop enabled** for continuous playback  
✅ **Dark overlay** for text readability  
✅ **Responsive** design maintained  

**Next Step**: Add your video file named `hero-video.mp4` to the `public` folder!

---

**The video background will create a stunning, cinematic first impression for your luxury wedding brand! 🎬✨**
