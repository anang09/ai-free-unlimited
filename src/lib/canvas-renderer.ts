import { AntiDetectionConfig, TextOverlay, LayoutMode, KaraokeSubtitleConfig, WatermarkRemoverConfig } from './types';

export function drawVideoFrame(
  ctx: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  canvasWidth: number,
  canvasHeight: number,
  aspectRatio: '9:16' | '1:1' | '16:9',
  layoutMode: LayoutMode,
  faceTrackingX: number,
  antiDetection: AntiDetectionConfig,
  watermarkRemover: WatermarkRemoverConfig,
  textOverlays: TextOverlay[],
  karaoke: KaraokeSubtitleConfig,
  currentTime: number,
  showWatermarkGuide = false
) {
  // Clear canvas
  ctx.save();
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  // Background Fill
  ctx.fillStyle = '#0a0a12';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  const vw = video.videoWidth || 1280;
  const vh = video.videoHeight || 720;

  // Setup color grading string
  let filterStr = `brightness(${antiDetection.brightnessShift || 1}) `;
  if (antiDetection.colorGrade === 'subtle_warm') {
    filterStr += 'sepia(0.08) saturate(1.08) contrast(1.04)';
  } else if (antiDetection.colorGrade === 'subtle_cool') {
    filterStr += 'hue-rotate(5deg) saturate(1.04) contrast(1.03)';
  } else if (antiDetection.colorGrade === 'cinematic') {
    filterStr += 'contrast(1.15) saturate(1.12) brightness(0.98)';
  } else if (antiDetection.colorGrade === 'contrast_boost') {
    filterStr += 'contrast(1.2) saturate(1.05)';
  } else if (antiDetection.colorGrade === 'vignette') {
    filterStr += 'contrast(1.08) brightness(1.02)';
  }

  // RENDER BASED ON LAYOUT MODE
  if (aspectRatio === '9:16' && layoutMode === 'split_cam_gaming') {
    renderGamingSplitCam(ctx, video, canvasWidth, canvasHeight, vw, vh, filterStr, antiDetection);
  } else if (aspectRatio === '9:16' && layoutMode === 'split_podcast') {
    renderPodcastSplit(ctx, video, canvasWidth, canvasHeight, vw, vh, filterStr, antiDetection);
  } else {
    renderStandardOrFaceTrack(
      ctx,
      video,
      canvasWidth,
      canvasHeight,
      aspectRatio,
      layoutMode === 'auto_face',
      faceTrackingX,
      filterStr,
      antiDetection
    );
  }

  // FEATURE: WATERMARK REMOVER (PENGHAPUS WATERMARK VIDEO)
  if (watermarkRemover && watermarkRemover.enabled) {
    applyWatermarkRemover(ctx, watermarkRemover, canvasWidth, canvasHeight, showWatermarkGuide);
  }

  // Procedural Noise Grain (Anti-Detection)
  if (antiDetection.noiseGrain && antiDetection.noiseGrain > 0) {
    drawNoiseGrain(ctx, canvasWidth, canvasHeight, antiDetection.noiseGrain);
  }

  // Vignette
  if (antiDetection.colorGrade === 'vignette' || antiDetection.colorGrade === 'cinematic') {
    drawVignette(ctx, canvasWidth, canvasHeight);
  }

  // RENDER KARAOKE ANIMATED SUBTITLE
  if (karaoke && karaoke.enabled) {
    drawKaraokeSubtitle(ctx, karaoke, canvasWidth, canvasHeight, currentTime);
  }

  // RENDER CUSTOM TEXT OVERLAYS
  if (textOverlays && textOverlays.length > 0) {
    textOverlays.forEach((item) => {
      drawTextOverlay(ctx, item, canvasWidth, canvasHeight);
    });
  }

  ctx.restore();
}

// SMART WATERMARK REMOVER ENGINE
function applyWatermarkRemover(
  ctx: CanvasRenderingContext2D,
  config: WatermarkRemoverConfig,
  cw: number,
  ch: number,
  showGuide: boolean
) {
  // Compute pixel coordinates
  let boxX = (config.x / 100) * cw;
  let boxY = (config.y / 100) * ch;
  let boxW = (config.width / 100) * cw;
  let boxH = (config.height / 100) * ch;

  // Preset location overrides if not custom
  if (config.presetArea === 'tiktok_top_left') {
    boxX = cw * 0.04;
    boxY = ch * 0.05;
    boxW = cw * 0.28;
    boxH = ch * 0.07;
  } else if (config.presetArea === 'tiktok_bottom_right') {
    boxX = cw * 0.68;
    boxY = ch * 0.88;
    boxW = cw * 0.28;
    boxH = ch * 0.07;
  } else if (config.presetArea === 'corner_top_right') {
    boxX = cw * 0.72;
    boxY = ch * 0.04;
    boxW = cw * 0.24;
    boxH = ch * 0.07;
  } else if (config.presetArea === 'corner_bottom_left') {
    boxX = cw * 0.04;
    boxY = ch * 0.89;
    boxW = cw * 0.24;
    boxH = ch * 0.07;
  }

  // Clamp coordinates within canvas
  boxX = Math.max(0, Math.min(cw - 10, boxX));
  boxY = Math.max(0, Math.min(ch - 10, boxY));
  boxW = Math.max(10, Math.min(cw - boxX, boxW));
  boxH = Math.max(10, Math.min(ch - boxY, boxH));

  ctx.save();

  if (config.method === 'smart_blur') {
    // 1. Content-Aware Smart Inpaint Blur (Gaussian Multi-Pass)
    const blurRadius = Math.max(6, config.blurRadius || 18);
    const feather = config.feather || 6;

    // Create blurred patch by re-drawing section with blur filter
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, feather);
    ctx.clip();

    ctx.filter = `blur(${blurRadius}px) contrast(1.05) saturate(1.02)`;
    // Draw the canvas back onto itself in the clipped region
    ctx.drawImage(
      ctx.canvas,
      boxX - 5,
      boxY - 5,
      boxW + 10,
      boxH + 10,
      boxX - 5,
      boxY - 5,
      boxW + 10,
      boxH + 10
    );
    ctx.restore();

    // Subtle edge soften gradient ring
    ctx.save();
    const borderGrad = ctx.createRadialGradient(
      boxX + boxW / 2,
      boxY + boxH / 2,
      Math.min(boxW, boxH) * 0.2,
      boxX + boxW / 2,
      boxY + boxH / 2,
      Math.max(boxW, boxH) * 0.7
    );
    borderGrad.addColorStop(0, 'rgba(0,0,0,0)');
    borderGrad.addColorStop(1, 'rgba(0,0,0,0.15)');
    ctx.fillStyle = borderGrad;
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.restore();
  } else if (config.method === 'inpaint_patch') {
    // 2. Inpaint Patch Mask - blends edge pixels to cover logo
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 8);
    ctx.clip();

    // Sample pixels from just outside the watermark box
    const sampleY = Math.max(0, boxY - 12);
    ctx.filter = 'blur(12px)';
    ctx.drawImage(
      ctx.canvas,
      boxX,
      sampleY,
      boxW,
      12,
      boxX,
      boxY,
      boxW,
      boxH
    );
    ctx.restore();
  } else if (config.method === 'mosaic') {
    // 3. Subtle Mosaic / Pixelation Delogo
    ctx.save();
    ctx.beginPath();
    ctx.rect(boxX, boxY, boxW, boxH);
    ctx.clip();

    const blockSize = 8;
    // Downscale and upscale to pixelate
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = Math.max(1, Math.floor(boxW / blockSize));
    tempCanvas.height = Math.max(1, Math.floor(boxH / blockSize));
    const tempCtx = tempCanvas.getContext('2d');
    if (tempCtx) {
      tempCtx.imageSmoothingEnabled = false;
      tempCtx.drawImage(ctx.canvas, boxX, boxY, boxW, boxH, 0, 0, tempCanvas.width, tempCanvas.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tempCanvas, 0, 0, tempCanvas.width, tempCanvas.height, boxX, boxY, boxW, boxH);
    }
    ctx.restore();
  } else if (config.method === 'edge_crop') {
    // 4. Soft Edge Vignette Delogo
    ctx.save();
    ctx.fillStyle = 'rgba(10, 10, 18, 0.88)';
    ctx.filter = 'blur(10px)';
    ctx.fillRect(boxX - 4, boxY - 4, boxW + 8, boxH + 8);
    ctx.restore();
  }

  // Visual selection guide box when user is positioning or testing
  if (showGuide) {
    ctx.save();
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#22c55e'; // Emerald
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.fillStyle = 'rgba(34, 197, 94, 0.9)';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('✓ Area Watermark Dihapus', boxX + 4, boxY + 4);
    ctx.restore();
  }

  ctx.restore();
}

// 1. Gaming Split Cam: Top Facecam + Bottom Gameplay
function renderGamingSplitCam(
  ctx: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  cw: number,
  ch: number,
  vw: number,
  vh: number,
  filterStr: string,
  antiDetection: AntiDetectionConfig
) {
  const topH = ch * 0.44;
  const bottomH = ch - topH;

  // --- Top Panel: Facecam Focus ---
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, cw, topH);
  ctx.clip();

  ctx.filter = filterStr;
  const faceZoom = (antiDetection.zoomScale || 1.04) * 1.5;
  const topW = cw * faceZoom;
  const topTotalH = topW / (vw / vh);
  const topX = (cw - topW) / 2;
  const topY = (topH - topTotalH) / 2 + 10;

  if (antiDetection.mirrorHorizontal) {
    ctx.translate(cw, 0);
    ctx.scale(-1, 1);
  }

  ctx.drawImage(video, topX, topY, topW, topTotalH);
  ctx.restore();

  // Top/Bottom Split Line Divider
  ctx.save();
  ctx.fillStyle = '#6366f1';
  ctx.fillRect(0, topH - 3, cw, 6);
  ctx.restore();

  // --- Bottom Panel: Gameplay ---
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, topH, cw, bottomH);
  ctx.clip();

  ctx.filter = 'blur(16px) brightness(0.4)';
  ctx.drawImage(video, 0, topH, cw, bottomH);

  ctx.filter = filterStr;
  const gameW = cw;
  const gameH = gameW / (vw / vh);
  const gameY = topH + (bottomH - gameH) / 2;
  ctx.drawImage(video, 0, gameY, gameW, gameH);

  ctx.restore();
}

// 2. Podcast Multi-Speaker Split: Top Host + Bottom Guest
function renderPodcastSplit(
  ctx: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  cw: number,
  ch: number,
  vw: number,
  vh: number,
  filterStr: string,
  antiDetection: AntiDetectionConfig
) {
  const halfH = ch / 2;

  // Speaker 1 (Top)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, cw, halfH);
  ctx.clip();
  ctx.filter = filterStr;

  const cropZoom = 1.6;
  const dw = cw * cropZoom;
  const dh = dw / (vw / vh);
  ctx.drawImage(video, -cw * 0.1, (halfH - dh) / 2, dw, dh);
  ctx.restore();

  // Divider Line
  ctx.save();
  ctx.fillStyle = '#10b981';
  ctx.fillRect(0, halfH - 2, cw, 4);
  ctx.restore();

  // Speaker 2 (Bottom)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, halfH, cw, halfH);
  ctx.clip();
  ctx.filter = filterStr;

  ctx.drawImage(video, -cw * 0.5, halfH + (halfH - dh) / 2, dw, dh);
  ctx.restore();
}

// 3. Standard or Auto Face Tracking Reframe
function renderStandardOrFaceTrack(
  ctx: CanvasRenderingContext2D,
  video: HTMLVideoElement,
  cw: number,
  ch: number,
  aspectRatio: '9:16' | '1:1' | '16:9',
  isFaceTrack: boolean,
  faceShiftX: number,
  filterStr: string,
  antiDetection: AntiDetectionConfig
) {
  const vw = video.videoWidth || 1280;
  const vh = video.videoHeight || 720;
  const vRatio = vw / vh;
  const cRatio = cw / ch;

  // Blurred Background for 9:16 vertical
  if (aspectRatio === '9:16' && antiDetection.blurBackground && !isFaceTrack) {
    ctx.save();
    ctx.filter = 'blur(22px) brightness(0.55)';
    const bgScale = Math.max(cw / vw, ch / vh) * 1.25;
    const bgW = vw * bgScale;
    const bgH = vh * bgScale;
    ctx.drawImage(video, (cw - bgW) / 2, (ch - bgH) / 2, bgW, bgH);
    ctx.restore();
  }

  // Main Subject
  ctx.save();
  ctx.filter = filterStr;

  ctx.translate(cw / 2, ch / 2);

  if (antiDetection.mirrorHorizontal) {
    ctx.scale(-1, 1);
  }

  const zoom = isFaceTrack ? Math.max(1.15, antiDetection.zoomScale || 1.04) : (antiDetection.zoomScale || 1.04);
  ctx.scale(zoom, zoom);

  let drawW = cw;
  let drawH = ch;

  if (isFaceTrack && aspectRatio === '9:16') {
    drawH = ch;
    drawW = drawH * vRatio;
    const shiftPixels = (faceShiftX / 100) * (drawW * 0.35);
    ctx.drawImage(video, -drawW / 2 + shiftPixels, -drawH / 2, drawW, drawH);
  } else if (aspectRatio === '9:16') {
    drawW = cw;
    drawH = drawW / vRatio;
    ctx.drawImage(video, -drawW / 2, -drawH / 2, drawW, drawH);
  } else if (vRatio > cRatio) {
    drawH = ch;
    drawW = drawH * vRatio;
    ctx.drawImage(video, -drawW / 2, -drawH / 2, drawW, drawH);
  } else {
    drawW = cw;
    drawH = drawW / vRatio;
    ctx.drawImage(video, -drawW / 2, -drawH / 2, drawW, drawH);
  }

  ctx.restore();
}

// 4. Karaoke Animated Subtitles
function drawKaraokeSubtitle(
  ctx: CanvasRenderingContext2D,
  karaoke: KaraokeSubtitleConfig,
  cw: number,
  ch: number,
  currentTime: number
) {
  const transcript = karaoke.sampleTranscript || [
    { time: 0, words: 'RAHASIA VIRAL KONTEN DI 2026' },
    { time: 5, words: 'JANGAN PERNAH LEWATKAN DETIK PERTAMA' },
    { time: 10, words: 'ALGORITMA SUKA RETENSI TINGGI' },
    { time: 15, words: 'GUNAKAN TEKNIK INI SEKARANG' },
    { time: 20, words: 'DAN LIHAT PENONTON NAIK 10X LIPAT' },
  ];

  let currentLine = transcript[0];
  for (let i = 0; i < transcript.length; i++) {
    if (currentTime >= transcript[i].time) {
      currentLine = transcript[i];
    }
  }

  const rawWords = currentLine.words.split(' ');
  if (rawWords.length === 0) return;

  ctx.save();
  const fontSize = Math.max(18, (karaoke.fontSize || 32) * (cw / 420));
  ctx.font = `900 ${fontSize}px "Impact", "Montserrat", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const posY = karaoke.position === 'middle' ? ch * 0.5 : ch * 0.76;

  const lineDuration = 4;
  const timeInLine = Math.max(0, (currentTime - currentLine.time) % lineDuration);
  const activeWordIdx = Math.min(rawWords.length - 1, Math.floor((timeInLine / lineDuration) * rawWords.length));

  const wordWidths = rawWords.map((w) => ctx.measureText(w.toUpperCase()).width);
  const spacing = fontSize * 0.35;
  const totalW = wordWidths.reduce((a, b) => a + b, 0) + spacing * (rawWords.length - 1);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.78)';
  ctx.beginPath();
  ctx.roundRect(cw / 2 - totalW / 2 - fontSize * 0.4, posY - fontSize * 0.7, totalW + fontSize * 0.8, fontSize * 1.4, 14);
  ctx.fill();

  let startX = cw / 2 - totalW / 2;

  rawWords.forEach((word, idx) => {
    const wWidth = wordWidths[idx];
    const wordCenter = startX + wWidth / 2;
    const isHighlighted = idx === activeWordIdx;

    ctx.save();

    if (isHighlighted && karaoke.style === 'karaoke_bounce') {
      ctx.translate(wordCenter, posY);
      ctx.scale(1.18, 1.18);
      ctx.translate(-wordCenter, -posY);
    }

    ctx.lineWidth = Math.max(5, fontSize * 0.18);
    ctx.strokeStyle = '#000000';
    ctx.strokeText(word.toUpperCase(), wordCenter, posY);

    if (isHighlighted) {
      if (karaoke.style === 'neon_cyan') {
        ctx.fillStyle = '#06B6D4';
        ctx.shadowColor = '#22D3EE';
        ctx.shadowBlur = 15;
      } else if (karaoke.style === 'beast_green') {
        ctx.fillStyle = '#22C55E';
        ctx.shadowColor = '#4ADE80';
        ctx.shadowBlur = 15;
      } else {
        ctx.fillStyle = karaoke.highlightColor || '#FACC15';
      }
    } else {
      ctx.fillStyle = karaoke.normalColor || '#FFFFFF';
    }

    ctx.fillText(word.toUpperCase(), wordCenter, posY);
    ctx.restore();

    startX += wWidth + spacing;
  });

  ctx.restore();
}

function drawNoiseGrain(ctx: CanvasRenderingContext2D, width: number, height: number, intensity: number) {
  const grainAlpha = (intensity / 100) * 0.08;
  ctx.save();
  ctx.fillStyle = `rgba(255, 255, 255, ${grainAlpha})`;

  const step = 8;
  for (let x = 0; x < width; x += step) {
    for (let y = 0; y < height; y += step) {
      if (Math.random() > 0.65) {
        const size = Math.random() * 4 + 1;
        ctx.fillRect(x + Math.random() * step, y + Math.random() * step, size, size);
      }
    }
  }
  ctx.restore();
}

function drawVignette(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.save();
  const radius = Math.max(width, height) * 0.7;
  const gradient = ctx.createRadialGradient(
    width / 2,
    height / 2,
    radius * 0.45,
    width / 2,
    height / 2,
    radius
  );
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0.45)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

function drawTextOverlay(
  ctx: CanvasRenderingContext2D,
  item: TextOverlay,
  width: number,
  height: number
) {
  if (!item.text.trim()) return;

  ctx.save();
  const fontSize = Math.max(16, (item.fontSize || 28) * (width / 400));
  ctx.font = `900 ${fontSize}px sans-serif, system-ui, Impact`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  let posX = width / 2;
  let posY = height * 0.82;

  if (item.position === 'top') {
    posY = height * 0.16;
  } else if (item.position === 'middle') {
    posY = height * 0.5;
  } else if (item.position === 'custom' && item.posY !== undefined) {
    posY = (height * item.posY) / 100;
  }

  const text = item.text.toUpperCase();
  const textWidth = ctx.measureText(text).width;
  const padX = fontSize * 0.45;
  const padY = fontSize * 0.35;
  const boxW = textWidth + padX * 2;
  const boxH = fontSize + padY * 2;

  const outlineColor = item.outlineColor || '#000000';

  switch (item.style) {
    case 'hormozi': {
      ctx.fillStyle = item.bgColor || 'rgba(0,0,0,0.88)';
      ctx.beginPath();
      ctx.roundRect(posX - boxW / 2, posY - boxH / 2, boxW, boxH, 14);
      ctx.fill();

      ctx.lineWidth = Math.max(6, fontSize * 0.22);
      ctx.strokeStyle = outlineColor;
      ctx.strokeText(text, posX, posY);

      ctx.fillStyle = item.color || '#FACC15';
      ctx.fillText(text, posX, posY);
      break;
    }

    case 'mrbeast': {
      // MrBeast Style: Emerald glow, bold stroke, white/green punch
      ctx.shadowColor = item.color || '#22C55E';
      ctx.shadowBlur = 18;

      ctx.fillStyle = item.bgColor || 'rgba(5, 46, 22, 0.85)';
      ctx.beginPath();
      ctx.roundRect(posX - boxW / 2, posY - boxH / 2, boxW, boxH, 12);
      ctx.fill();

      ctx.lineWidth = Math.max(7, fontSize * 0.24);
      ctx.strokeStyle = outlineColor;
      ctx.strokeText(text, posX, posY);

      ctx.fillStyle = item.color || '#4ADE80';
      ctx.fillText(text, posX, posY);
      break;
    }

    case 'pop3d': {
      // 3D Pop Drop Shadow
      const offset = Math.max(4, fontSize * 0.12);
      ctx.fillStyle = outlineColor;
      ctx.fillText(text, posX + offset, posY + offset);

      ctx.lineWidth = Math.max(5, fontSize * 0.16);
      ctx.strokeStyle = outlineColor;
      ctx.strokeText(text, posX, posY);

      ctx.fillStyle = item.color || '#FB923C';
      ctx.fillText(text, posX, posY);
      break;
    }

    case 'breaking': {
      ctx.fillStyle = item.bgColor || '#DC2626';
      ctx.fillRect(0, posY - boxH / 2, width, boxH);

      ctx.font = `800 ${fontSize * 0.65}px sans-serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('⚡ BREAKING NEWS', posX, posY - fontSize * 0.4);

      ctx.font = `900 ${fontSize}px sans-serif`;
      ctx.fillStyle = item.color || '#FFFFFF';
      ctx.fillText(text, posX, posY + fontSize * 0.25);
      break;
    }

    case 'neon': {
      ctx.shadowColor = item.color || '#06B6D4';
      ctx.shadowBlur = 24;

      ctx.lineWidth = Math.max(5, fontSize * 0.18);
      ctx.strokeStyle = outlineColor;
      ctx.strokeText(text, posX, posY);

      ctx.fillStyle = item.color || '#22D3EE';
      ctx.fillText(text, posX, posY);
      break;
    }

    case 'meme': {
      const memeH = boxH * 1.25;
      ctx.fillStyle = item.bgColor || '#FFFFFF';
      ctx.fillRect(0, 0, width, memeH);

      ctx.font = `900 ${fontSize * 0.85}px sans-serif, Impact`;
      ctx.fillStyle = item.color || '#000000';
      ctx.fillText(item.text, posX, memeH / 2);
      break;
    }

    case 'minimal':
    default: {
      ctx.fillStyle = item.bgColor || 'rgba(15, 23, 42, 0.82)';
      ctx.beginPath();
      ctx.roundRect(posX - boxW / 2, posY - boxH / 2, boxW, boxH, 12);
      ctx.fill();

      ctx.lineWidth = 3;
      ctx.strokeStyle = outlineColor || 'rgba(255, 255, 255, 0.2)';
      ctx.stroke();

      ctx.fillStyle = item.color || '#FFFFFF';
      ctx.fillText(text, posX, posY);
      break;
    }
  }

  ctx.restore();
}
