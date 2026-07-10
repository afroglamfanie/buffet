const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const ffmpegPath = require('ffmpeg-static');
const ffmpeg = require('fluent-ffmpeg');

ffmpeg.setFfmpegPath(ffmpegPath);

const publicDir = path.join(process.cwd(), 'public', 'midia');
const thumbsDir = path.join(publicDir, 'thumbs');
const convertedDir = path.join(publicDir, 'converted');

if (!fs.existsSync(thumbsDir)) fs.mkdirSync(thumbsDir, { recursive: true });
if (!fs.existsSync(convertedDir)) fs.mkdirSync(convertedDir, { recursive: true });

function isHeic(name) {
  return /\.heic$/i.test(name);
}

function isImage(name) {
  return /\.(jpg|jpeg|png|webp|heic)$/i.test(name);
}

function isVideo(name) {
  return /\.(mp4|mov|webm)$/i.test(name);
}

async function convertHeicToWebp(srcPath, destPath) {
  try {
    await sharp(srcPath).webp({ quality: 80 }).toFile(destPath);
    console.log('Converted HEIC → WEBP:', path.basename(destPath));
  } catch (err) {
    console.error('Failed to convert', srcPath, err.message || err);
  }
}

function generateVideoThumb(videoPath, destPath) {
  return new Promise((resolve, reject) => {
    // Create 9:16 thumbnail (portrait)
    ffmpeg(videoPath)
      .screenshots({
        timestamps: ['2'],
        filename: path.basename(destPath),
        folder: path.dirname(destPath),
        size: '360x640'
      })
      .on('end', () => { console.log('Thumbnail generated:', path.basename(destPath)); resolve(); })
      .on('error', (err) => { console.error('FFmpeg error', err.message); reject(err); });
  });
}

async function run() {
  const files = fs.readdirSync(publicDir).filter(f => !f.startsWith('thumbs') && !f.startsWith('converted'));

  for (const file of files) {
    const full = path.join(publicDir, file);
    if (isHeic(file)) {
      const out = path.join(convertedDir, file.replace(/\.heic$/i, '.webp'));
      await convertHeicToWebp(full, out);
    }

    if (isVideo(file)) {
      const thumbName = `${path.parse(file).name}-thumb.jpg`;
      const outThumb = path.join(thumbsDir, thumbName);
      try {
        await generateVideoThumb(full, outThumb);
      } catch (e) {
        console.error('Failed to generate thumbnail for', file, e.message || e);
      }
    }
  }

  // Optionally create resized JPG thumbnails for images
  for (const file of files) {
    if (isImage(file) && !isHeic(file)) {
      const inPath = path.join(publicDir, file);
      const outThumb = path.join(thumbsDir, `${path.parse(file).name}-thumb.jpg`);
      try {
        await sharp(inPath).resize({ width: 360, height: 640, fit: 'cover' }).jpeg({ quality: 75 }).toFile(outThumb);
        console.log('Image thumbnail created:', path.basename(outThumb));
      } catch (e) {
        console.error('Thumb error', file, e.message || e);
      }
    }
  }

  console.log('Processing finished. Converted files in', convertedDir, 'thumbnails in', thumbsDir);
}

run().catch(err => { console.error(err); process.exit(1); });
