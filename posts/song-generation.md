---
title: "Quick notes on so-vits-svc voice conversion"
date: "2023-06-01"
summary: "Field notes from training and running inference with so-vits-svc-fork on extracted vocal stems."
tags: ["audio", "ml", "notes"]
---

Some quick notes from working with [voicepaw/so-vits-svc-fork](https://github.com/voicepaw/so-vits-svc-fork):

1. Audio fidelity matters. Clean speech datasets work fine and yield better results with more data, though higher pitches remain harder to synthesize because they appear less frequently in spoken audio.
2. Vocal separation models that strip background noise work surprisingly well as a preprocessing step.
3. The repository is straightforward to work with once the expected directory structure is set up.
4. Extracted training audio from Twitch VODs using `ffmpeg` to pull and isolate the audio tracks.
5. During inference, it works best to split vocals from the backing track, run inference on the isolated vocal stem, and stitch the streams back together.
6. The resulting voice sounds quite realistic — glad I tried it out.
