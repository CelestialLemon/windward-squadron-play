# Credits & Asset Provenance — Windward Squadron

All visual art, 3D geometry, procedural textures, UI assets, game design, copy, and GLSL shaders
(apart from the two open-source shader snippets credited below) in **Windward Squadron** are
original creations written specifically for this project. Every name, place, aircraft, emblem and
organisation in the game is fictional.

Environmental lighting, weather progression, silhouettes, materials, composition, and mood took high-level art-direction inspiration from classic WWII aerial and atmospheric environments (including *Battlefield V*'s pastoral, alpine, and tropical skies), **without** copying, deriving, extracting, or shipping any third-party game assets, textures, 3D models, audio, music, logos, or screenshots.

## Open-Source Runtime Libraries

| Package | License | Purpose |
|---|---|---|
| [Three.js](https://threejs.org/) (`three`) | MIT | WebGL2 3D rendering library (the only runtime dependency) |

## Third-Party Shader Techniques (adapted code)

Two small snippets in our GLSL are adapted from published open-source code. Everything else in
the shaders is original.

| Snippet | Author / source | License | Where |
|---|---|---|---|
| ACES RRT + ODT curve fit (`aces()`: input matrix, rational fit, output matrix) | Stephen Hill (@self_shadow), as published in MJP & David Neubelt's [BakingLab](https://github.com/TheRealMJP/BakingLab) `ACES.hlsl` — Copyright (c) 2016 MJP | MIT | `src/render/PostFX.ts` (filmic grade) |
| Whiteout triplanar normal blending (`triplanarNormal()`) | Ben Golus, [Normal Mapping for a Triplanar Shader](https://github.com/bgolus/Normal-Mapping-for-a-Triplanar-Shader) | The Unlicense (public domain dedication) | `src/render/ProceduralTextures.ts` (terrain cliff detail) |

The verbatim license notices of Three.js, BakingLab and Ben Golus's triplanar shader ship with
every build in [`THIRD-PARTY-LICENSES.md`](./THIRD-PARTY-LICENSES.md), regenerated into `dist/`
together with a fresh copy of this file by `vite.config.ts` on every `npm run build` (sources:
`node_modules/three/LICENSE` and `licenses/`), and linked from the Hangar footer.

No fonts, textures, models, sounds or CDN resources are downloaded at runtime. UI typography
uses the visitor's installed system fonts.

## Development Tooling (not shipped)

| Package | License | Purpose |
|---|---|---|
| Vite | MIT | Dev server and static build |
| TypeScript, typescript-eslint, ESLint, `@eslint/js`, `globals` | Apache-2.0 / MIT | Type checking and linting |
| `@types/three`, `@types/node` | MIT | Type definitions |
| `playwright-core` | Apache-2.0 | Drives the locally installed headless Chromium for `npm run profile` and `npm run verify:e2e` |

## Original Project Assets

- **Aircraft & world meshes:** procedurally authored in TypeScript, including:
  - the W-44 Kestrel: lathe fuselage, tapered airfoil-lofted wings with fillets, nine-cylinder
    radial with cowl gills, radiator scoop, exhaust stubs, framed canopy over a cockpit and pilot,
    mast, tailwheel and moving control surfaces;
  - brass and gunmetal sky-gates with chevrons, ribbed tether balloons with gondolas, riveted
    relay buoys with strobes, lagoon floats, and Crimson Kite interceptors;
  - Sunvale: slatted-sail windmills, red-tile gable-roof cottages, trees, patchwork valley terrain;
  - Fjordglass Peaks: alpine terrain with turquoise crevasses, timber lattice radio towers, snow pines;
  - Coral Squall: volcanic islands, sea-arch, palms, the Windward Carrier Barge with its pennant,
    and the fictional Clockwork Sky-Zeppelin (ribbed girder hull, gondola, brass rotors, turbine
    beacons, silk chutes).

  Sources: `src/render/AircraftMesh.ts`, `src/render/airframe.ts`, `src/render/props.ts`, `src/render/Zeppelin.ts`,
  `src/render/WorldScene.ts`, `src/render/Terrain.ts`, `src/render/meshUtils.ts`,
  `src/game/terrainMath.ts`.
- **Shaders:** original GLSL code (apart from the two snippets credited above) covering:
  - the **HDR post-FX pipeline** (`src/render/PostFX.ts`): half-float scene target with an 8-bit
    fallback, depth-aware cloud upsample, Karis-weighted bloom prefilter with a dual-Kawase chain,
    screen-space sun shafts and glare, filmic grade (ACES fit, credited above), vignette and FXAA;
  - the **volumetric cloud renderer** (`src/render/VolumetricClouds.ts`): a 64³ tileable
    Perlin-Worley noise volume baked on the GPU at startup, a jittered low-res raymarch through
    cumulus and overcast slabs with Beer-Lambert sun transmittance, powder and dual-lobe
    Henyey-Greenstein phase, a depth-aware denoise, and a cloud occlusion-depth attachment that
    attenuates late transparent FX (tracers, smoke, canopy glass, prop disc, vortices) behind
    dense cloud;
  - the atmospheric sky dome with cirrus, shared height fog and image-based lighting from the sky
    (three's PMREM, when float colour buffers are available);
  - **procedural PBR terrain** (`src/render/Terrain.ts`, `src/render/terrainBake.ts`):
    patchwork fields, hedgerows and lanes, triplanar rock (Golus blend credited above), and
    GPU-baked sun shadow, ambient occlusion, curvature and wetness maps;
  - the Fresnel river, alpine cloud sea and lagoon-to-deep-navy ocean;
  - weather blending (`src/render/weatherLook.ts`), snow / rain streaks, beacon flares;
  - the prop disc, exhaust, ribbon trails and particles;
  - **GPU-baked procedural textures** (`src/render/ProceduralTextures.ts`): five tileable 512²
    detail maps (rock, soil, snow, canopy, water) and the weathered Windward and Crimson 1024²
    airframe livery atlases (albedo, normal, roughness / metal): camo, roundels, walkways,
    chipped paint, soot and oil streaks, and panel, rivet and hinge normals. All are generated on
    the GPU at startup (and again after a WebGL context restore) from original noise code; no
    image files are used;
  - HDR tracers, muzzle flashes, sparks, shaded smoke and wingtip vortices
    (`src/render/WeatherFX.ts`, `src/render/WorldScene.ts`).

  Source: `src/render/`.
- **Emblem & icons:** the brass winged compass-star emblem (`public/favicon.svg`,
  `assets/icon.svg`), the debrief wing icons and all CSS styling (`src/style.css`).
- **Audio:** 100% synthesized at runtime with the Web Audio API (`src/audio/SoundEngine.ts`) —
  oscillators, a procedurally generated noise buffer, filters and envelopes. That covers the prop
  hum, wind and precipitation beds, and every cue: gate chime, pulse pop, hit sparkle, roll whoosh,
  graze thump, checkpoint chord, failure brass and victory fanfare. No audio files, samples or
  third-party sounds are used or shipped.

*(Update these tables if any additional open-source dependency or properly licensed asset is introduced.)*
