const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const ffmpegPath = require('ffmpeg-static');
const ffmpeg = require('fluent-ffmpeg');

ffmpeg.setFfmpegPath(ffmpegPath);

const publicDir = path.join(process.cwd(), 'public', 'midia');
const slidesDir = path.join(publicDir, 'slides');
const convertedDir = path.join(publicDir, 'converted');

if (!fs.existsSync(slidesDir)) fs.mkdirSync(slidesDir, { recursive: true });

function isImage(name) {
  return /\.(jpg|jpeg|png|webp|heic)$/i.test(name);
}

function isVideo(name) {
  return /\.(mp4|mov|webm)$/i.test(name);
}

async function makeImageSlide(srcPath, destPath) {
  try {
    await sharp(srcPath).resize(900, 1600, { fit: 'cover' }).jpeg({ quality: 85 }).toFile(destPath);
    console.log('Created slide image:', path.basename(destPath));
  } catch (err) {
    console.error('Failed image slide:', srcPath, err.message || err);
  }
}

function makeVideoSlide(videoPath, destPath) {
  return new Promise((resolve, reject) => {
    ffmpeg(videoPath)
      .screenshots({
        timestamps: ['2'],
        filename: path.basename(destPath),
        folder: path.dirname(destPath),
        size: '900x1600'
      })
      .on('end', () => { console.log('Created video slide:', path.basename(destPath)); resolve(); })
      .on('error', (err) => { console.error('FFmpeg error for', videoPath, err.message); reject(err); });
  });
}

async function run() {
  const files = fs.readdirSync(publicDir).filter(f => !['thumbs', 'slides', 'converted'].includes(f));

  for (const file of files) {
    const base = file.replace(/\.[^/.]+$/, '');
    const slideName = `${base}-slide.jpg`;
    const slidePath = path.join(slidesDir, slideName);

    if (isVideo(file)) {
      const videoPath = path.join(publicDir, file);
      if (!fs.existsSync(slidePath)) {
        try { await makeVideoSlide(videoPath, slidePath); } catch (e) { /* continue */ }
      }
    }

    if (isImage(file)) {
      // prefer converted if exists
      const convWebp = path.join(convertedDir, `${base}.webp`);
      const src = fs.existsSync(convWebp) ? convWebp : path.join(publicDir, file);
      if (!fs.existsSync(slidePath)) {
        await makeImageSlide(src, slidePath);
      }
    }
  }

  console.log('Large slide generation finished. Slides in', slidesDir);
}

run().catch(err => { console.error(err); process.exit(1); });
