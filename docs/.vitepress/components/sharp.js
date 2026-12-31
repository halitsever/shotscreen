const text = (b, at, n) => String.fromCharCode(...b.subarray(at, at + n));

/** Reads the kind of file and its stored dots per inch. Pixel sizes come from the browser. */
export function readInfo(bytes) {
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (text(bytes, 1, 3) === "PNG") {
    let at = 8;
    while (at + 12 <= bytes.length) {
      const size = v.getUint32(at);
      const type = text(bytes, at + 4, 4);
      if (type === "pHYs" && at + 17 <= bytes.length) return { kind: "PNG", dpi: bytes[at + 16] === 1 ? Math.round(v.getUint32(at + 8) * 0.0254) : 0 };
      if (type === "IDAT") break;
      at += size + 12;
    }
    return { kind: "PNG", dpi: 0 };
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    if (text(bytes, 6, 4) !== "JFIF") return { kind: "JPEG", dpi: 0 };
    const unit = bytes[13];
    const n = v.getUint16(14);
    return { kind: "JPEG", dpi: unit === 1 ? n : unit === 2 ? Math.round(n * 2.54) : 0 };
  }
  if (text(bytes, 0, 4) === "RIFF" && text(bytes, 8, 4) === "WEBP") return { kind: "WebP", dpi: 0 };
  if (text(bytes, 4, 4) === "ftyp") return { kind: "HEIC", dpi: 0 };
  return { kind: "image", dpi: 0 };
}

export const ZOOMS = [110, 125, 150, 175, 200, 250, 300, 400, 500];

/** How far to zoom a page so the same part comes out at `want` pixels. */
export function zoomFor(have, want) {
  const need = (want / have) * 100;
  return need <= 100 ? 100 : (ZOOMS.find((z) => z >= need - 0.5) ?? 0);
}

/** What the file says about how the screenshot was taken. */
export function origin({ kind, dpi }) {
  if (kind === "JPEG") return "This is a JPEG, so some detail was thrown away when it was saved. If it came through a chat app or a website, ask for the original PNG.";
  if (dpi >= 140 && dpi <= 148) return "The file is marked 144 dpi, which is how a Mac marks a screenshot from a Retina display: two pixels for each point, in both directions.";
  if (dpi >= 70 && dpi <= 74) return "The file is marked 72 dpi, one pixel for each point. It was taken on a standard display, or another app saved it again.";
  if (dpi) return `The file is marked ${dpi} dpi. That is a print setting and does not change how many pixels there are.`;
  return "The file does not say which display it came from. Pasted images and images from websites usually lose that note.";
}
