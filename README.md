# AI Image/Video Generator Website

A simple web app where users can upload an image, generate AI-style outputs (image or video), preview results, and download generated files.

## Features
- Upload image input
- Generate output as image or video
- Preview generated media in browser
- Download generated image/video

## Run
```bash
npm install
npm start
```

Then open: `http://localhost:3000`

## API
- `POST /api/upload` - upload an image
- `POST /api/generate` - upload + generate output (`mode=image|video`)
- `GET /api/download/:filename` - download generated media
