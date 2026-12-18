import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { zipSync } from "fflate";

const LANGUAGES = ["en", "de", "fr", "it", "es", "pt", "nl"] as const;
const ROOT = resolve(import.meta.dir, "..");

interface VoiceEntry { voiceId: string; language: string; path: string; sha256: string; bytes: number }
interface Manifest { packageVersion: string; engineVersion: number; language: string; defaultVoiceId: string; voices: VoiceEntry[] }

async function build(language: string, outDir: string): Promise<string> {
  const source = join(ROOT, language);
  const manifestBytes = new Uint8Array(await readFile(join(source, "manifest.json")));
  const manifest = JSON.parse(new TextDecoder().decode(manifestBytes)) as Manifest;
  if (manifest.language !== language) throw new Error(`${language}/manifest.json declares language ${manifest.language}`);
  if (!manifest.voices.some((voice) => voice.voiceId === manifest.defaultVoiceId)) throw new Error(`${language}: default voice ${manifest.defaultVoiceId} missing`);
  const files: Record<string, Uint8Array> = { "live-engineer/voices/manifest.json": manifestBytes };
  for (const voice of manifest.voices) {
    if (voice.language !== language || voice.path !== `${voice.voiceId}.safetensors`) throw new Error(`${language}: invalid entry ${voice.voiceId}`);
    const bytes = new Uint8Array(await readFile(join(source, voice.path)));
    if (bytes.length !== voice.bytes || createHash("sha256").update(bytes).digest("hex") !== voice.sha256) throw new Error(`${language}: ${voice.path} does not match manifest`);
    files[`live-engineer/voices/${voice.path}`] = bytes;
  }
  const archive = zipSync(files, { level: 6 });
  const name = `live-engineer-voices-${language}-${manifest.packageVersion}`;
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, `${name}.zip`), archive);
  const sidecar = { engineVersion: manifest.engineVersion, packageVersion: manifest.packageVersion, language, sha256: createHash("sha256").update(archive).digest("hex") };
  await writeFile(join(outDir, `${name}.json`), `${JSON.stringify(sidecar, null, 2)}\n`);
  return `voice-pack-${language}-v${manifest.packageVersion}`;
}

const [selected = "all", outDir = join(ROOT, "dist")] = process.argv.slice(2);
const languages = selected === "all" ? LANGUAGES : LANGUAGES.filter((language) => language === selected);
if (!languages.length) throw new Error(`Unknown language ${selected}; use one of ${LANGUAGES.join(", ")} or all`);
for (const language of languages) console.log(`${await build(language, resolve(outDir))} ${language}`);
