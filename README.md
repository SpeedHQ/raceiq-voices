# RaceIQ voices

The Pocket TTS engine mirror (see [engine/](engine/README.md)) and downloadable voice packs for the RaceIQ Live Engineer radio. Each callout language has its own pack of pre-converted [Pocket TTS](https://github.com/kyutai-labs/pocket-tts) voice embeddings (`.safetensors`). Converted voices load with Pocket TTS's public language models, so drivers need no Hugging Face account.

| Language | Voices | Default |
|---|---|---|
| en | Aussie, Fantine, Anna, Vera, Paul, George | Aussie |
| de | Lena, Marie, Jonas, Lukas | Jonas |
| fr | Camille, Chloé, Julien, Thomas | Camille |
| it | Giulia, Chiara, Marco, Luca | Marco |
| es | Lucía, Carmen, Javier, Diego | Lucía |
| pt | Inês, Beatriz, Tiago, Rui | Tiago |
| nl | Sanne, Eva, Daan, Bram | Sanne |

## Layout

`<lang>/manifest.json` lists every voice with its language, gender, SHA-256 and size; `<lang>/<voiceId>.safetensors` holds the embedding; `<lang>/ATTRIBUTION.md` credits the source recordings.

## Using a pack

RaceIQ downloads the pack for the selected callout language from this repo's releases (Live Engineer settings). Developers can install one directly from a RaceIQ checkout:

```bash
bun run voice:pack:install de
```

## Releasing

1. Change voices, then bump `packageVersion` in every language's `manifest.json` (all languages share one version).
2. Run the **Release voice packs** workflow. It builds every pack (`bun tools/build.ts all dist`) and publishes one release, `voice-packs-v<version>`, with a `live-engineer-voices-<lang>-<version>.zip` and `.json` per language. Published tags are never replaced. The voice-packs release must stay the repo's Latest release; RaceIQ checks only that one.

## Adding a voice

Convert a clean 5-15 s mono recording in the target language with the gated voice-cloning model (accept the terms at https://huggingface.co/kyutai/pocket-tts and set `HF_TOKEN`):

```bash
pocket-tts export-voice clip.wav <lang>/<lang>-<name>.safetensors --language <german|french|italian|spanish|portuguese|dutch>
```


English catalog voices must be converted from their source recording (download the WAV from kyutai/tts-voices), not from the catalog name: the precomputed catalog embeddings don't match the current English model and sound robotic.

```bash
pocket-tts export-voice clip.wav en/en-<name>.safetensors
```

Only use catalog voices whose source licence allows commercial use (CC BY or CC0; not Expresso or EARS).

Add its manifest entry (voiceId, displayName, language, gender, path, sha256, bytes, attribution) and credit the source in `ATTRIBUTION.md`.

## Licence

The non-English voices are derived from CML-TTS (OpenSLR 146) recordings, licensed CC BY 4.0. The added English voices come from Pocket TTS's catalog voices (CC BY 4.0). See each `ATTRIBUTION.md`.
