# LinkedIn Post Preview Images

## Overview
This directory contains preview images of LinkedIn posts showcased on the achievements page (conquistas.html). Each image represents a screenshot of a LinkedIn post and is used as a clickable preview that links to the actual post.

## Directory Purpose
- Stores static preview images for LinkedIn posts
- Improves page performance by avoiding direct iframe embeds
- Provides visual proof of achievements directly on the page
- Allows offline browsing of the achievements page

## Image Requirements

### Format
- **Supported formats**: PNG, JPG/JPEG
- **Recommended format**: PNG for lossless quality or JPG for smaller file sizes

### Dimensions
- **Recommended size**: 1200px × 630px (ideal for LinkedIn post display)
- **Alternative**: 1600px × 900px (for higher resolution displays)
- **Minimum width**: 600px (must be readable at all sizes)

### File Size
- **Target max size**: ~500KB per image
- **Optimize using**: TinyPNG, ImageOptim, or similar tools
- **Goal**: Balance quality with page load performance

## Naming Convention

All files should follow this naming pattern:
```
linkedin-[identifier].png
```

Where `[identifier]` is a descriptive name in kebab-case (hyphens, lowercase).

### Required Images

| Filename | Card Description | Type |
|----------|-----------------|------|
| `linkedin-data-engineer.png` | AWS Data Engineer Associate certification | Certification |
| `linkedin-machine-learning.png` | AWS Machine Learning Associate certification | Certification |
| `linkedin-solutions-architect.png` | AWS Solutions Architect Professional certification | Certification |
| `linkedin-athena-immersion.png` | Amazon Athena Immersion Days (3 sessions) | Immersion Day |
| `linkedin-quicksight-lakeformation.png` | QuickSight and Lake Formation Immersion Days | Immersion Day |
| `linkedin-csv-inteligente.png` | CSV Inteligente personal project | Project |
| `linkedin-secrets-guardian.png` | Secrets Guardian personal project | Project |
| `linkedin-aws-summit.png` | AWS Summit participation | Event |
| `linkedin-intel-training.png` | Intel Training achievement (Top 5) | Training |

## How to Capture Screenshots

### Using Windows Snipping Tool
1. Open the LinkedIn post in your browser
2. Press `Win + Shift + S` to open Snipping Tool
3. Select the region containing the post
4. The screenshot is copied to clipboard
5. Paste into an image editor and save as PNG/JPG

### Using Browser Developer Tools
1. Open the LinkedIn post in your browser
2. Right-click and select "Inspect" (or F12 for DevTools)
3. Click the device toolbar icon for responsive view
4. Adjust width to ~1200px
5. Right-click on the page and select "Take screenshot"
6. Save the captured image

### Using Online Screenshot Tools
- [Screenshot.com](https://screenshot.com)
- [Webpage Screenshot](https://www.webpage-screenshot.com/)
- [Snagit](https://www.techsmith.com/screen-capture.html) (paid, feature-rich)

### Recommended Approach
1. Open the LinkedIn post
2. Scroll to show the complete post content
3. Use Snipping Tool or browser screenshot
4. Crop to show just the post (remove address bar and extra UI)
5. Save with the appropriate filename from the table above

## Image Optimization

### Compress Images Before Upload
1. **Use TinyPNG** (https://tinypng.com)
   - Drag and drop your image
   - Download compressed version
   - Saves 50-80% file size typically

2. **Use ImageOptim** (macOS)
   - Drag images to ImageOptim
   - Automatically optimizes

3. **Use FileZilla or similar** for FTP compression if available

### Recommended Compression Settings
- **Quality**: 85-90% (balances file size and visual quality)
- **Progressive JPEG**: Yes (better progressive loading)
- **PNG optimization**: Maximum

## Implementation in Code

### Data Structure
In `assets/js/conquistas-data.js`, each card with a LinkedIn preview uses:

```javascript
linkedinPost: {
  url: "https://www.linkedin.com/feed/update/urn:li:share:XXXXXXXXXXXXXXXXXX",
  preview: "assets/img/linkedin/linkedin-identifier.png"
}
```

### How Images Are Used
1. The image is displayed as a preview in the achievement card
2. Clicking the preview or "View on LinkedIn" button opens the actual LinkedIn post
3. External link icon indicates it's a link to LinkedIn

## Troubleshooting

### Image Not Loading
1. **Verify file exists** in this directory
2. **Check filename** matches exactly (case-sensitive on some systems)
3. **Check file path** in `conquistas-data.js` is correct
4. **Clear browser cache** (Ctrl+Shift+Delete)

### Image Looks Blurry
1. **Increase resolution** of original screenshot
2. **Re-capture** at higher zoom level (120-150%)
3. **Use better compression** tool
4. **Check browser zoom** (Ctrl+0 to reset)

### File Size Too Large
1. **Compress with TinyPNG** or similar
2. **Reduce dimensions** (but keep at least 600px wide)
3. **Convert to JPG** if PNG is too large
4. **Optimize color palette** for PNG files

## Performance Considerations

- Each image should load in <1 second on broadband
- Mobile users benefit from optimized file sizes
- Using `loading="lazy"` in HTML avoids loading images until scrolled into view
- Consider lazy loading of preview images to improve initial page load

## Updating Images

To update an existing preview image:
1. Capture new screenshot of the LinkedIn post
2. Optimize the image file
3. Replace the existing file in this directory
4. No code changes needed - the image reference remains the same
5. Clear browser cache to see updated image

## References

- [LinkedIn Official Help](https://www.linkedin.com/help/)
- [Image Optimization Best Practices](https://web.dev/image-optimization/)
- [Web Performance Guidelines](https://web.dev/performance/)
