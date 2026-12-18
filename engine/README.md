# Pocket TTS engine mirror

RaceIQ downloads the Pocket TTS engine from this repo's `pocket-tts-v<version>` release so the radio works without installing anything by hand. The archives are unmodified copies of the [kyutai-labs/pocket-tts](https://github.com/kyutai-labs/pocket-tts) release binaries (`SHA256SUMS` is upstream's), redistributed under its MIT licence (`LICENSE-pocket-tts`).

Current: Pocket TTS 3.3.0, from upstream release v4.0.1.

To update: download the new upstream release assets, verify them with upstream `SHA256SUMS`, replace `SHA256SUMS` here, and publish a new `pocket-tts-v<version>` release with the archives, `SHA256SUMS` and `LICENSE-pocket-tts`, created with `--latest=false`: RaceIQ reads the repo's latest release as the current voice packs, so the latest release must always be a `voice-packs-v<version>` release.
