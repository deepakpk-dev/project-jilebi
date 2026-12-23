import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

// Usage: node scripts/extract-reference-assets.mjs "path/to/supplied-design.png"
// Extract the user's artwork, never rasterize the site's text or controls.
const source = process.argv[2]
if (!source) throw new Error('Pass the supplied 724 × 2172 design PNG.')
const out = 'public/reference'
await mkdir(out, { recursive: true })
const { data, info } = await sharp(source).removeAlpha().raw().toBuffer({ resolveWithObject: true })
if (info.width !== 724 || info.height !== 2172) throw new Error('Expected the original 724 × 2172 design.')

const photos = {
  hero: [380, 83, 344, 288], story: [40, 445, 363, 299], samosas: [43, 908, 274, 169],
  'butter-chicken': [38, 1647, 200, 217], interior: [246, 1647, 141, 99],
  tandoor: [396, 1647, 163, 99], thali: [246, 1773, 163, 90],
  dessert: [418, 1773, 141, 90], table: [569, 1647, 119, 216],
}
for (const [name, [left, top, width, height]] of Object.entries(photos)) {
  let photo = sharp(source).extract({ left, top, width, height })
  if (name === 'hero') {
    // The source caption crosses the photograph's lower corner. Remove those
    // pixels so the translated HTML caption can occupy the same position.
    const mask = Buffer.from('<svg width="344" height="288"><defs><mask id="m"><rect width="344" height="288" fill="white"/><path d="M180 288 L240 250 L344 250 L344 288Z" fill="black"/></mask></defs><rect width="344" height="288" fill="white" mask="url(#m)"/></svg>')
    photo = photo.ensureAlpha().composite([{ input: mask, blend: 'dest-in' }])
  }
  if (name === 'story') {
    const mask = Buffer.from('<svg width="363" height="299"><defs><mask id="m"><rect width="363" height="299" fill="white"/><rect x="14" y="244" width="139" height="48" fill="black"/></mask></defs><rect width="363" height="299" fill="white" mask="url(#m)"/></svg>')
    photo = photo.ensureAlpha().composite([{ input: mask, blend: 'dest-in' }])
  }
  const filename = name === 'hero' ? 'hero-dish-clean' : name === 'story' ? 'story-room' : name
  await photo.webp({ quality: 95, alphaQuality: 100 }).toFile(`${out}/${filename}.webp`)
}

// Estimate the original navy beneath lettering using only dark blue pixels.
// This avoids visible rectangular cutouts around the real HTML content.
const step = 24, width = Math.ceil(info.width / step), height = Math.ceil(info.height / step)
const grid = Buffer.alloc(width * height * 3)
for (let gy = 0; gy < height; gy++) for (let gx = 0; gx < width; gx++) {
  const samples = []
  for (let y = gy * step; y < Math.min(info.height, (gy + 1) * step); y += 2) {
    for (let x = gx * step; x < Math.min(info.width, (gx + 1) * step); x += 2) {
      const i = (y * info.width + x) * 3
      const r = data[i], g = data[i + 1], b = data[i + 2]
      if (b > r * 1.4 && b > g * 1.4 && b > 28 && b < 85 && g > 8 && r < 28) samples.push([r, g, b])
    }
  }
  for (let c = 0; c < 3; c++) {
    const values = samples.map(pixel => pixel[c]).sort((a, b) => a - b)
    grid[(gy * width + gx) * 3 + c] = values.length ? values[Math.floor(values.length * .45)] : [5, 18, 43][c]
  }
}
const field = await sharp(grid, { raw: { width, height, channels: 3 } })
  .resize(724, 2172, { kernel: 'cubic' }).blur(8).png().toBuffer()

// Coordinates are in the supplied design, including its 50px header.
const sections = {
  nav: [0, 50, [[45, 6, 83, 34], [224, 12, 228, 27], [555, 7, 133, 36]]],
  hero: [50, 366, [[43, 72, 248, 240], [43, 319, 271, 39], [43, 368, 300, 22], [374, 77, 350, 298], [570, 352, 148, 44]]],
  story: [416, 357, [[34, 438, 377, 314], [434, 438, 285, 243], [434, 690, 200, 60]]],
  menu: [773, 393, [[44, 790, 222, 99], [485, 814, 212, 48], [35, 900, 291, 248], [328, 878, 360, 269]]],
  reservation: [1166, 391, [[44, 1187, 237, 350], [292, 1189, 405, 357]]],
  gallery: [1557, 405, [[45, 1575, 247, 55], [470, 1591, 228, 40], [30, 1640, 666, 244], [277, 1894, 196, 44]]],
  footer: [1962, 210, [[36, 1985, 516, 91], [35, 2108, 658, 24]]],
}
for (const [name, [top, sectionHeight, holes]] of Object.entries(sections)) {
  const rects = holes.map(([x, y, w, h]) => `<rect x="${x - 5}" y="${y - top - 5}" width="${w + 10}" height="${h + 10}" fill="black"/>`).join('')
  const mask = Buffer.from(`<svg width="724" height="${sectionHeight}"><defs><mask id="m"><rect width="724" height="${sectionHeight}" fill="white"/>${rects}</mask></defs><rect width="724" height="${sectionHeight}" fill="white" mask="url(#m)"/></svg>`)
  const artwork = await sharp(source).extract({ left: 0, top, width: 724, height: sectionHeight })
    .ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()
  await sharp(field).extract({ left: 0, top, width: 724, height: sectionHeight })
    .composite([{ input: artwork }]).webp({ quality: 95 }).toFile(`${out}/${name}-backdrop.webp`)
}
