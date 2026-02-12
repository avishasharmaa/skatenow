# SkateNow - Quick Setup & Preview Guide

## ⚠️ CRITICAL: How to Preview

**DO NOT** double-click `index.html` to open it in your browser.

### ❌ WRONG (file:// protocol - blocks external images)
```
file:///C:/Users/User/OneDrive/Desktop/SKATENOW/index.html
```

### ✅ CORRECT (localhost - allows external images)
```
http://localhost:8000/index.html
http://localhost:5500/index.html
http://127.0.0.1:5500/index.html
```

---

## Quick Start Options

### Option 1: VS Code Live Server (EASIEST)

**Install extension**:
1. VS Code → Extensions (Ctrl+Shift+X)
2. Search for "Live Server"
3. Install by Ritwick Dey
4. Reload VS Code

**Use it**:
1. Right-click `index.html`
2. Click "Open with Live Server"
3. Browser opens automatically to `http://localhost:5500`
4. ✅ Images load perfectly

---

### Option 2: Python HTTP Server

**Run from project directory**:

```bash
# Navigate to SKATENOW folder
cd C:\Users\User\OneDrive\Desktop\SKATENOW

# Python 3.x (most common)
python -m http.server 8000

# Or Python 2.x
python -m SimpleHTTPServer 8000
```

**Open browser**:
```
http://localhost:8000/index.html
```

---

### Option 3: Node.js HTTP Server

**Install http-server** (one time):
```bash
npm install -g http-server
```

**Run from project directory**:
```bash
http-server
```

**Open browser**:
```
http://localhost:8080
```

---

## Verify It's Working

### Step 1: Check URL Bar
Confirm you see `http://localhost:...` NOT `file://`

### Step 2: Open DevTools Console (F12)
You should see:
```
[SkateNow Images] Initializing 6 images with fallback handler
[SkateNow Images] Image 1: https://images.unsplash.com/photo-1518611505868-48510c2e022b?...
[SkateNow Images] Image 2: https://images.unsplash.com/photo-1565043666747-a3f99a1ca5d0?...
[SkateNow Images] Image 3: https://images.unsplash.com/photo-1461896836934-ffe607ba8211?...
[SkateNow Images] Image 4: https://images.unsplash.com/photo-1518611505868-48510c2e022b?...
[SkateNow Images] Image 5: https://images.unsplash.com/photo-1551958219-acbc608c6be4?...
[SkateNow Images] Image 6: https://images.unsplash.com/photo-1461896836934-ffe607ba8211?...
```

### Step 3: Check Images Display
- All 6 images show real hockey photos
- NO fallback SVG visible
- All images are crisp and clear

### Step 4: Hard Refresh (if needed)
```
Ctrl + Shift + R  (Windows/Linux)
Cmd + Shift + R   (Mac)
```

---

## Image Audit Summary

### All 6 Images ✅
| # | Type | Width | Status |
|---|------|-------|--------|
| 1 | Hero | 1600px | ✅ Direct HTTPS |
| 2 | Trust Card | 1200px | ✅ Direct HTTPS |
| 3 | Trust Card | 1200px | ✅ Direct HTTPS |
| 4 | Trust Card | 1200px | ✅ Direct HTTPS |
| 5 | Split Section | 1200px | ✅ Direct HTTPS |
| 6 | Split Section | 1200px | ✅ Direct HTTPS |

### All URLs are:
- ✅ Direct Unsplash CDN (`images.unsplash.com/photo-...`)
- ✅ HTTPS (secure)
- ✅ Properly optimized (`w=1600` or `w=1200`)
- ✅ Have `referrerpolicy="no-referrer"`
- ✅ Have `loading="lazy"` (except hero)

---

## What Was Fixed

### 1. Added referrerpolicy Attribute
Prevents some servers from blocking the request due to referrer information.

```html
<img src="..." referrerpolicy="no-referrer" />
```

### 2. Enhanced Console Logging
Better debugging with `[SkateNow Images]` prefix:
- Shows how many images are loading
- Lists each image URL being attempted
- Logs failures with exact URL

### 3. Added logFailedImages() Function
Debug function available in console:
```javascript
logFailedImages()  // Returns array of failed URLs
```

---

## Troubleshooting

### Images Still Show Fallback?

**Check #1: URL Bar**
- Is it `http://localhost:...`?
- OR still `file://...`?
- If `file://`, close and re-open with Live Server

**Check #2: Browser Cache**
- Hard refresh: `Ctrl + Shift + R`
- Or: DevTools → Settings → Network → "Disable cache (while DevTools is open)"

**Check #3: Console**
- Open DevTools (F12)
- Look for `[SkateNow Images]` messages
- Any error messages?
- Call `logFailedImages()` to see failed URLs

**Check #4: Network Throttling**
- DevTools → Network tab
- Make sure throttling is "No throttling"
- If set to "Offline", images will fail (intentional)

---

## Files Changed

| File | What Changed |
|------|--------------|
| **index.html** | Added `referrerpolicy="no-referrer"` to all 6 images |
| **script.js** | Enhanced logging, added `logFailedImages()` function |
| **IMAGE_AUDIT_FIX_REPORT.md** | Full technical report |
| **IMAGE_AUDIT_COMPLETE.md** | This file |

---

## Production Deployment

When you deploy to production:

1. **Upload to web hosting** (Vercel, Netlify, traditional host, etc.)
2. **NOT via file:// protocol**
3. Verify images load in browser
4. Check DevTools Network tab for HTTP 200 responses

All images will work because they're hosted on Unsplash CDN (trusted, reliable, global CDN).

---

## Support / Debugging

### If you want detailed info:
1. Open DevTools Console (F12)
2. Call: `logFailedImages()`
3. Shows all image URLs that failed

### If you want to test fallback:
1. DevTools Network tab
2. Throttle to "Offline"
3. Refresh page
4. All images show fallback SVG (designed behavior)
5. Shows fallback system is working!

---

## Summary

✅ All images are valid direct HTTPS URLs  
✅ referrerpolicy added to prevent blocking  
✅ Enhanced logging for debugging  
✅ Fallback system ready if images fail  
✅ **Use `http://localhost` to preview** (not `file://`)  

**Hard refresh** and images should load perfectly!

---

**Last Updated**: February 12, 2026  
**Status**: ✅ Ready for Preview
