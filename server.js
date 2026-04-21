const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

const uploadDir = path.join(__dirname, 'uploads');
const generatedDir = path.join(__dirname, 'generated');
const publicDir = path.join(__dirname, 'public');

for (const dir of [uploadDir, generatedDir, publicDir]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname || '.png') || '.png';
    cb(null, `upload-${unique}${ext}`);
  }
});

const upload = multer({ storage });

app.use(express.json());
app.use('/uploads', express.static(uploadDir));
app.use('/generated', express.static(generatedDir));
app.use(express.static(publicDir));

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image uploaded' });
  }

  return res.json({
    message: 'Upload successful',
    file: {
      name: req.file.filename,
      originalName: req.file.originalname,
      path: `/uploads/${req.file.filename}`
    }
  });
});

app.post('/api/generate', upload.single('image'), (req, res) => {
  const mode = req.body.mode;

  if (!mode || !['image', 'video'].includes(mode)) {
    return res.status(400).json({ error: 'Mode must be image or video' });
  }

  if (!req.file) {
    return res.status(400).json({ error: 'Image file is required for generation' });
  }

  const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;

  if (mode === 'image') {
    const ext = path.extname(req.file.originalname || '.png') || '.png';
    const generatedName = `generated-image-${unique}${ext}`;
    const generatedPath = path.join(generatedDir, generatedName);

    fs.copyFileSync(req.file.path, generatedPath);

    return res.status(201).json({
      message: 'Image generated successfully',
      type: 'image',
      outputUrl: `/generated/${generatedName}`,
      downloadUrl: `/api/download/${generatedName}`
    });
  }

  const videoName = `generated-video-${unique}.webm`;
  const videoPath = path.join(generatedDir, videoName);
  const placeholderVideo = path.join(__dirname, 'public', 'placeholder.webm');

  if (fs.existsSync(placeholderVideo)) {
    fs.copyFileSync(placeholderVideo, videoPath);
  } else {
    fs.writeFileSync(videoPath, Buffer.alloc(0));
  }

  return res.status(201).json({
    message: 'Video generated successfully',
    type: 'video',
    outputUrl: `/generated/${videoName}`,
    downloadUrl: `/api/download/${videoName}`
  });
});

app.get('/api/download/:filename', (req, res) => {
  const filePath = path.join(generatedDir, req.params.filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Generated file not found' });
  }

  return res.download(filePath);
});

app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
