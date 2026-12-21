"use client";

import { Profile } from "../lib/extract";

export function triggerDownload(href: string, filename: string): void {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("图片加载失败"));
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lineH: number
): number {
  let line = "";
  let cursorY = y;
  for (const ch of text) {
    if (ctx.measureText(line + ch).width > maxW) {
      ctx.fillText(line, x, cursorY);
      cursorY += lineH;
      line = ch;
    } else {
      line += ch;
    }
  }
  if (line) {
    ctx.fillText(line, x, cursorY);
    cursorY += lineH;
  }
  return cursorY;
}

export async function downloadCharacterCard(
  profile: Profile,
  portraitUrl?: string
): Promise<void> {
  const W = 720;
  const H = 960;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("无法创建画布");

  ctx.fillStyle = "#faf7f2";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#b5482f";
  ctx.lineWidth = 4;
  ctx.strokeRect(16, 16, W - 32, H - 32);

  const imgTop = 36;
  const imgH = 440;

  let img: HTMLImageElement | null = null;
  if (portraitUrl) {
    try {
      const blob = await (await fetch(portraitUrl)).blob();
      img = await loadImage(URL.createObjectURL(blob));
    } catch {
      img = null;
    }
  }

  if (img) {
    const scale = Math.max((W - 64) / img.width, imgH / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.save();
    ctx.beginPath();
    ctx.rect(32, imgTop, W - 64, imgH);
    ctx.clip();
    ctx.drawImage(img, 32 + (W - 64 - dw) / 2, imgTop + (imgH - dh) / 2, dw, dh);
    ctx.restore();
  } else {
    ctx.fillStyle = "#e6ded2";
    ctx.fillRect(32, imgTop, W - 64, imgH);
    ctx.fillStyle = "#8a7f72";
    ctx.font = "20px Georgia, 'Songti SC', serif";
    ctx.textAlign = "center";
    ctx.fillText("暂无肖像图", W / 2, imgTop + imgH / 2);
    ctx.textAlign = "left";
  }

  let y = imgTop + imgH + 52;
  ctx.fillStyle = "#2b2622";
  ctx.font = "bold 34px Georgia, 'Songti SC', serif";
  ctx.fillText(profile.name || "未命名角色", 48, y);
  y += 44;

  ctx.font = "20px Georgia, 'Songti SC', serif";
  const rows: [string, string][] = [
    ["年龄", profile.age],
    ["性别", profile.gender],
    ["外貌", profile.appearance],
    ["性格", profile.personality],
    ["服饰", profile.outfit],
    ["其他", profile.other],
  ];
  for (const [key, value] of rows) {
    if (!value || y > H - 48) continue;
    ctx.fillStyle = "#b5482f";
    ctx.fillText(`${key}：`, 48, y);
    ctx.fillStyle = "#2b2622";
    y = wrapText(ctx, value, 116, y, W - 150, 26) + 6;
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png")
  );
  if (!blob) throw new Error("生成 PNG 失败");
  triggerDownload(
    URL.createObjectURL(blob),
    `${profile.name || "character"}-card.png`
  );
}
