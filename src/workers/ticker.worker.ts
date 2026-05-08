/// <reference lib="webworker" />

type Token = { text: string; color: string };
type Snippet = Token[];

type InitMessage = {
  type: 'init';
  canvas: OffscreenCanvas;
  dpr: number;
  width: number;
  height: number;
  snippets: Snippet[];
  font: string;
  baseColor: string;
};

type ResizeMessage = {
  type: 'resize';
  width: number;
  height: number;
  dpr: number;
};

type VelocityMessage = {
  type: 'velocity';
  value: number;
};

type PauseMessage = {
  type: 'pause';
  paused: boolean;
};

type Message = InitMessage | ResizeMessage | VelocityMessage | PauseMessage;

let ctx: OffscreenCanvasRenderingContext2D | null = null;
let cssWidth = 0;
let cssHeight = 0;
let dpr = 1;
let snippets: Snippet[] = [];
let font = '12px ui-monospace, monospace';
let baseColor = 'rgba(255,255,255,0.4)';

let measured: { tokens: Token[]; widths: number[]; total: number }[] = [];
let totalWidth = 0;
const GAP = 48;

let offsetPx = 0;
let baseSpeed = 32;
let velocityBoost = 0;
let velocityTarget = 0;
let lastTs = 0;
let paused = false;
let raf = 0;

function measureAll() {
  if (!ctx) return;
  ctx.font = font;
  measured = snippets.map((tokens) => {
    const widths = tokens.map((t) => ctx!.measureText(t.text).width);
    const total = widths.reduce((sum, w) => sum + w, 0);
    return { tokens, widths, total };
  });
  totalWidth = measured.reduce((sum, m) => sum + m.total + GAP, 0);
}

function render(ts: number) {
  if (!ctx) return;

  if (!lastTs) lastTs = ts;
  const dt = Math.min(64, ts - lastTs) / 1000;
  lastTs = ts;

  velocityBoost += (velocityTarget - velocityBoost) * Math.min(1, dt * 4);
  velocityTarget *= 0.92;

  if (!paused) {
    offsetPx += (baseSpeed + velocityBoost) * dt;
    if (offsetPx > totalWidth) offsetPx -= totalWidth;
  }

  ctx.clearRect(0, 0, cssWidth, cssHeight);
  ctx.font = font;
  ctx.textBaseline = 'middle';

  const y = cssHeight / 2;
  let x = -offsetPx;

  while (x < cssWidth) {
    for (const snippet of measured) {
      let cx = x;
      for (let i = 0; i < snippet.tokens.length; i++) {
        const tk = snippet.tokens[i];
        if (cx + snippet.widths[i] > 0 && cx < cssWidth) {
          ctx.fillStyle = tk.color || baseColor;
          ctx.fillText(tk.text, cx, y);
        }
        cx += snippet.widths[i];
      }
      x += snippet.total + GAP;
      if (x >= cssWidth + totalWidth) break;
    }
  }

  raf = self.requestAnimationFrame(render);
}

self.onmessage = (event: MessageEvent<Message>) => {
  const msg = event.data;

  if (msg.type === 'init') {
    cssWidth = msg.width;
    cssHeight = msg.height;
    dpr = msg.dpr;
    snippets = msg.snippets;
    font = msg.font;
    baseColor = msg.baseColor;

    msg.canvas.width = Math.floor(cssWidth * dpr);
    msg.canvas.height = Math.floor(cssHeight * dpr);
    ctx = msg.canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    measureAll();
    raf = self.requestAnimationFrame(render);
    return;
  }

  if (msg.type === 'resize') {
    if (!ctx) return;
    cssWidth = msg.width;
    cssHeight = msg.height;
    dpr = msg.dpr;
    const canvas = ctx.canvas as OffscreenCanvas;
    canvas.width = Math.floor(cssWidth * dpr);
    canvas.height = Math.floor(cssHeight * dpr);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    measureAll();
    return;
  }

  if (msg.type === 'velocity') {
    velocityTarget += msg.value;
    velocityTarget = Math.max(-220, Math.min(220, velocityTarget));
    return;
  }

  if (msg.type === 'pause') {
    paused = msg.paused;
    if (!paused) {
      lastTs = 0;
      if (!raf) raf = self.requestAnimationFrame(render);
    }
  }
};
