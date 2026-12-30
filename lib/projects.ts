export type ProjectCategory = 'verification' | 'systems' | 'tools' | 'experiments' | 'archive'

export interface ProjectLink {
  label: string
  href: string
  live?: boolean
}

export interface ProjectItem {
  slug: string
  name: string
  year: string
  domain: string
  category: ProjectCategory
  tagline: string
  description: string
  stack: string[]
  links: ProjectLink[]
  featured?: boolean
}

export const CATEGORY_LABELS: Record<'all' | ProjectCategory, string> = {
  all: 'all',
  verification: 'verification & math',
  systems: 'systems & oss',
  tools: 'tools & games',
  experiments: 'odd experiments',
  archive: 'earlier',
}

export const projects: ProjectItem[] = [
  {
    slug: 'hyperlean',
    name: 'hyperlean',
    year: '2026',
    domain: 'proof kernel',
    category: 'verification',
    tagline: 'Zero-dependency Lean 4 external kernel proof checker in Rust',
    description:
      'Written from scratch in Rust with hash-consed NbE, compiled DAG-bytecode reduction, a 64 MiB windowed parallel NDJSON parser, and a pure-Rust BLAKE3 incremental cache. Registered in Lean Kernel Arena with 467/467 live v4.38 conformance.',
    stack: ['Rust', 'Lean 4', 'NbE', 'Compilers'],
    links: [
      { label: 'GitHub', href: 'https://github.com/seanyang0813/hyperlean' },
      { label: 'Arena PR', href: 'https://github.com/leanprover/lean-kernel-arena/pull/495' },
    ],
    featured: true,
  },
  {
    slug: 'c4pl',
    name: 'c4pl',
    year: '2026',
    domain: 'pl & games',
    category: 'verification',
    tagline: 'PL-backed Connect Four strategy discovery & certifying Lean 4 translator',
    description:
      'Pairs a Rust symbolic search engine with a one-time kernel-verified Lean 4 soundness layer (LeanC4PL). Exported proofs pass both official leanchecker and independent slean under standard axioms.',
    stack: ['Lean 4', 'Rust', 'Formal Methods'],
    links: [{ label: 'GitHub', href: 'https://github.com/seanyang0813/c4pl' }],
    featured: true,
  },
  {
    slug: 'vcffig',
    name: 'vcffig',
    year: '2026',
    domain: 'genomics',
    category: 'tools',
    tagline: 'Drop a local .vcf.gz (+ .tbi), get filterable variants & Illustrator SVGs',
    description:
      'Zero custom formats, zero WASM, 100% client-side. Instant Blob.slice() Tabix seeking on multi-GB files, live NCBI ClinVar overlay, and journal-width vector exports.',
    stack: ['TypeScript', 'SVG', 'Genomics'],
    links: [
      { label: 'Live App', href: 'https://seanyang0813.github.io/vcffig/', live: true },
      { label: 'GitHub', href: 'https://github.com/seanyang0813/vcffig' },
    ],
    featured: true,
  },
  {
    slug: 'zhou-chronos',
    name: 'zhou-chronos',
    year: '2026',
    domain: 'chronology',
    category: 'tools',
    tagline: 'Astronomical, radiocarbon & Z3 falsification of Western Zhou bronze dates',
    description:
      'Audits competing models of Western Zhou chronology (1046–771 BCE) with NASA JPL DE422 ephemerides, IntCal20 Bayesian 14C calibration, and Z3 MaxSAT/MUS constraint solving.',
    stack: ['Python', 'Z3', 'JPL DE422', 'Interactive'],
    links: [
      { label: 'Brief', href: 'https://seanyang0813.github.io/zhou-chronos/', live: true },
      {
        label: 'Explorer',
        href: 'https://seanyang0813.github.io/zhou-chronos/explorer.html',
        live: true,
      },
      { label: 'GitHub', href: 'https://github.com/seanyang0813/zhou-chronos' },
    ],
    featured: true,
  },
  {
    slug: 'kiln-sea-circuit',
    name: 'Kiln-Sea Circuit',
    year: '2026',
    domain: 'strategy sim',
    category: 'tools',
    tagline: 'Playable 5v5 esports manager, pick/ban draft & live MOBA observer',
    description:
      'Browser-playable esports club sim with fog scouting, 14/16-step pro drafts across 40 champions, laning macro war-tables, live 5v5 clashes, and an experimental full-map MOBA observer.',
    stack: ['HTML/JS', 'Simulation', 'Game Design'],
    links: [
      { label: 'Play Live', href: 'https://seanyang0813.github.io/kiln-sea-circuit/', live: true },
      { label: 'GitHub', href: 'https://github.com/seanyang0813/kiln-sea-circuit' },
    ],
    featured: true,
  },
  {
    slug: 'zstd-repcode',
    name: 'meta/zstd #5195',
    year: '2026',
    domain: 'compression',
    category: 'systems',
    tagline: 'Fast-mode backward repcode1 extension in Zstandard',
    description:
      'Audited and patched zstd_fast.c to extend backward repcode1 matching when step > 2, backed by mathematical proof, Callgrind/objdump instruction profiles, and public corpus benchmarks.',
    stack: ['C', 'Compression', 'Profiling'],
    links: [{ label: 'Pull Request', href: 'https://github.com/meta/zstd/pull/5195' }],
    featured: true,
  },
  {
    slug: 'w-block-cut-systems',
    name: 'Matsumoto Power Twists & W-Blocks',
    year: '2026',
    domain: '4-manifolds',
    category: 'verification',
    tagline: 'Lean 4 topology proofs & interactive genus-2 fibration explainer',
    description:
      'Formalized Baykur–Korkmaz W-block dual-tree exponential non-uniqueness in Lean 4 (zero sorry) and built a zero-dependency interactive explainer showing how E(1,1) supports infinitely many nonisomorphic fibrations.',
    stack: ['Lean 4', 'Python', 'Topology'],
    links: [
      { label: 'Explainer', href: 'https://seanyang0813.github.io/', live: true },
      { label: 'GitHub', href: 'https://github.com/seanyang0813/w-block-cut-systems' },
    ],
    featured: true,
  },
  {
    slug: 'lean4-kernel-conformance',
    name: 'lean4-kernel-conformance',
    year: '2026',
    domain: 'fuzzing',
    category: 'verification',
    tagline: '4-gate verification harness & N-way differential fuzzer for Lean 4 checkers',
    description:
      'Zero-dependency adversarial soundness suite, auto-shrinker, and historical bug-regression corpus for external Lean 4 kernel checkers (lean4export 3.1.0+).',
    stack: ['Python', 'Fuzzing', 'Lean 4'],
    links: [
      { label: 'GitHub', href: 'https://github.com/seanyang0813/lean4-kernel-conformance' },
    ],
  },
  {
    slug: 'vcfdrop',
    name: 'vcfdrop',
    year: '2026',
    domain: 'genomics',
    category: 'tools',
    tagline: 'Pure RFC 8878 Zstd browser studio for 50 GB+ local VCF figures',
    description:
      'Zero-backend genomic viewer and in-browser packer turning VCFs into single static companion indexes and publication-grade Illustrator SVGs.',
    stack: ['TypeScript', 'Zstd', 'SVG'],
    links: [
      { label: 'Studio', href: 'https://seanyang0813.github.io/vcfdrop/#/studio', live: true },
      { label: 'GitHub', href: 'https://github.com/seanyang0813/vcfdrop' },
    ],
  },
  {
    slug: 'executorch-first-fit',
    name: 'pytorch/executorch #22508',
    year: '2026',
    domain: 'memory planner',
    category: 'systems',
    tagline: 'Interval first-fit memory planning benchmarks for ExecuTorch',
    description:
      'Contributed interval first-fit memory planning improvements for on-device PyTorch inference alongside locked reproducibility artifacts.',
    stack: ['Python', 'Compilers', 'On-Device ML'],
    links: [
      { label: 'Pull Request', href: 'https://github.com/pytorch/executorch/pull/22508' },
      {
        label: 'Benchmarks',
        href: 'https://github.com/seanyang0813/executorch-interval-first-fit-benchmarks',
      },
    ],
  },
  {
    slug: 'vcdiff-custom-table',
    name: 'vcdiff-custom-table-research',
    year: '2026',
    domain: 'delta coding',
    category: 'systems',
    tagline: 'Exact custom VCDIFF code-table optimization with SCIP certificates',
    description:
      'Instruments xdelta to jointly optimize legal RFC VCDIFF instruction tables and parses using exact SCIP integer programming and verified emitted-byte certificates.',
    stack: ['Python', 'SCIP', 'Compression'],
    links: [
      { label: 'GitHub', href: 'https://github.com/seanyang0813/vcdiff-custom-table-research' },
    ],
  },
  {
    slug: 'riemann-hypothesis-lean',
    name: 'leanprover-community/riemann-hypothesis',
    year: '2026',
    domain: 'number theory',
    category: 'verification',
    tagline: 'Merged Lean 4 proof contributions for the Riemann Hypothesis project',
    description:
      'Refactors and proofs covering Harris–Taylor character separation under base change, generalized windowed Landau zero-free criteria, and primitive-character zero transfer.',
    stack: ['Lean 4', 'Number Theory'],
    links: [
      {
        label: 'Merged PRs',
        href: 'https://github.com/leanprover-community/riemann-hypothesis/pulls?q=is%3Apr+author%3Aseanyang0813+is%3Amerged',
      },
    ],
  },
  {
    slug: 'kempner-research',
    name: 'KempnerResearch',
    year: '2026',
    domain: 'number theory',
    category: 'verification',
    tagline: 'Sharp coprime-fiber obstruction for the Kempner/Smarandache function',
    description:
      'Research artifact with Lean verification studying exact coprime-fiber obstructions for S(n) = min{m >= 1 : n | m!}.',
    stack: ['Lean 4', 'Python'],
    links: [{ label: 'GitHub', href: 'https://github.com/seanyang0813/KempnerResearch' }],
  },
  {
    slug: 'morimens-theorycraft',
    name: 'morimens-theorycraft-research',
    year: '2026',
    domain: 'theorycraft',
    category: 'tools',
    tagline: 'Evidence-backed combat-mechanics simulator & fixture suite',
    description:
      'Reverse-engineered combat mechanics and state-transition calculator validated across thousands of deterministic damage, energy, and trigger fixtures.',
    stack: ['Python', 'Reverse Engineering'],
    links: [
      { label: 'GitHub', href: 'https://github.com/seanyang0813/morimens-theorycraft-research' },
    ],
  },
  {
    slug: 'podcast-translation',
    name: 'podcast-translation',
    year: '2025',
    domain: 'audio agent',
    category: 'experiments',
    tagline: 'Chinese↔English podcast translation & voice-cloning pipeline',
    description:
      'DSPy-orchestrated pipeline that transcribes longform episodes, translates across Chinese and English, clones the speaker with Index TTS 2, and verifies output via re-transcription.',
    stack: ['Python', 'DSPy', 'Index TTS 2'],
    links: [{ label: 'GitHub', href: 'https://github.com/seanyang0813/podcast-translation' }],
  },
  {
    slug: 'audiorand',
    name: 'audiorand',
    year: '2024',
    domain: 'entropy toy',
    category: 'experiments',
    tagline: 'Using your own voice recording buffer as a randomness generator',
    description:
      'Records raw browser audio, skips container headers into the mid-buffer PCM bytes, and walks the waveform to harvest pseudo-random numbers from speech.',
    stack: ['JavaScript', 'Web Audio'],
    links: [
      { label: 'Live', href: 'https://audiorand.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/seanyang0813/audiorand' },
    ],
  },
  {
    slug: 'karaoke-maker',
    name: 'Karaoke Box',
    year: '2024',
    domain: 'audio / video',
    category: 'experiments',
    tagline: 'Turn any music video into word-synced karaoke with pause countdowns',
    description:
      'Uses Whisper large-v3 word timestamps and MoviePy to render beat-accurate lyric highlights and interlude countdowns onto arbitrary music videos.',
    stack: ['Python', 'Whisper v3', 'MoviePy'],
    links: [{ label: 'GitHub', href: 'https://github.com/seanyang0813/karaoke-maker' }],
  },
  {
    slug: 'ultimate-tic-tac-toe-rl',
    name: 'ultimate-tic-tac-toe-rl',
    year: '2024',
    domain: 'self-play rl',
    category: 'experiments',
    tagline: 'A 50M-step RL bot for Ultimate Tic-Tac-Toe (that I can still beat)',
    description:
      'Custom PettingZoo/Tianshou multi-agent environment and playable UI trained for 50M+ steps with action masking across the 9×9 meta-board.',
    stack: ['Python', 'PyTorch', 'Tianshou'],
    links: [
      { label: 'GitHub', href: 'https://github.com/seanyang0813/ultimate-tic-tac-toe-rl' },
    ],
  },
  {
    slug: 'format-anything',
    name: 'Format Anything',
    year: '2024',
    domain: 'code art',
    category: 'experiments',
    tagline: 'Use Segment Anything masks to format source code into any silhouette',
    description:
      'Built on browser-side SAM so you can mask any object in an image and reflow your source code directly into that exact shape.',
    stack: ['JavaScript', 'SAM', 'Web'],
    links: [{ label: 'GitHub', href: 'https://github.com/seanyang0813/format-anything' }],
  },
  {
    slug: 'code-documentation',
    name: 'Code Documentation Tool',
    year: '2023',
    domain: 'dev tool',
    category: 'archive',
    tagline: 'No-code SQL template & interactive documentation editor',
    description:
      'Vue-based editor letting non-technical teammates browse documented SQL templates and insert parameterized snippets directly.',
    stack: ['Vue', 'SQL'],
    links: [
      { label: 'Live', href: 'https://code-documentation.vercel.app', live: true },
      { label: 'GitHub', href: 'https://github.com/seanyang0813/code-documentation' },
    ],
  },
  {
    slug: 'common-gg',
    name: 'Common.gg',
    year: '2022',
    domain: 'social / tft',
    category: 'archive',
    tagline: 'Social network for Teamfight Tactics players',
    description:
      'Contributed on the engineering team building community features for the TFT social platform.',
    stack: ['Web', 'Full-Stack'],
    links: [{ label: 'Site', href: 'https://common.gg/' }],
  },
  {
    slug: 'back-of-zoom',
    name: 'Back of Zoom',
    year: '2021',
    domain: 'realtime web',
    category: 'archive',
    tagline: 'Backchannel chat room keyed by your Zoom lecture URL',
    description:
      'Side-channel chat letting students paste their Zoom URL to talk with classmates without cluttering the main lecture chat.',
    stack: ['Vue', 'Realtime'],
    links: [{ label: 'GitHub', href: 'https://github.com/seanyang0813/backofzoom' }],
  },
  {
    slug: 'page-flip',
    name: 'Flip Pages with Facial Expression',
    year: '2019',
    domain: 'vision',
    category: 'archive',
    tagline: 'Hands-free e-book page turner driven by facial gestures',
    description:
      'Desktop computer-vision utility translating subtle facial expressions into keyboard page-turn events while reading e-books.',
    stack: ['Python', 'Computer Vision'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/seanyang0813/facial-expression-keyboard-action-simulator',
      },
    ],
  },
]
