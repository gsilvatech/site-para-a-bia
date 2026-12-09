// Uso: node scripts/prepare-media.mjs <pasta-com-as-fotos-e-musicas>
// Converte as fotos (IMG_AAAAMMDD_HHMMSS*.jpg, em ordem de data) para WebP sem EXIF
// e as músicas para MP3 128 kbps, gravando tudo em private-media/.
import sharp from "sharp";
import { readdirSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const input = process.argv[2];
if (!input) { console.error("Informe a pasta de origem."); process.exit(1); }
const out = "private-media";
mkdirSync(out, { recursive: true });

const files = readdirSync(input);
const photos = files
  .filter((f) => /IMG_\d{8}_\d{6}.*\.jpe?g$/i.test(f))
  .sort((a, b) => a.match(/IMG_(\d{8}_\d{6})/)[1].localeCompare(b.match(/IMG_(\d{8}_\d{6})/)[1]));

let i = 1;
for (const f of photos) {
  const name = `foto-${String(i).padStart(2, "0")}.webp`;
  // rotate() aplica a orientação do EXIF; sem withMetadata(), o EXIF (incluindo GPS) é removido.
  await sharp(join(input, f)).rotate().resize({ width: 1280, height: 1920, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78 }).toFile(join(out, name));
  console.log(name, "<-", f, Math.round(statSync(join(out, name)).size / 1024) + " KB");
  i++;
}

const songs = { "perfect": /Perfect/i, "photograph": /Photograph/i };
for (const [key, re] of Object.entries(songs)) {
  const f = files.find((x) => re.test(x) && x.endsWith(".mp3"));
  if (!f) { console.warn("Música não encontrada:", key); continue; }
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(input, f), "-vn", "-map_metadata", "-1", "-codec:a", "libmp3lame", "-b:a", "128k", join(out, `${key}.mp3`)]);
  console.log(`${key}.mp3`, Math.round(statSync(join(out, `${key}.mp3`)).size / 1024) + " KB");
}
