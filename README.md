# Gerhana Files

Short vertical videos (1080x1920) on true crime, mystery and paranormal cases. *Gerhana* is Malay for eclipse.

| Folder | Contents |
|---|---|
| `.claude/skills/mystery-channel/` | Channel rules: format, voice, look, fact and safety rules |
| `episodes/` | Script and working code for each file |
| `assets/` | Logo and world map data (Natural Earth, via world-atlas) |

## Not in this repository
Videos, news photos, footage, licensed sound effects and 3D models are kept out.

To render an episode, copy `assets/world.json` and `assets/logo.png` (as `wm.png`) into its folder, then add:
- `models/human.glb`: [Xbot.glb](https://github.com/mrdoob/three.js/blob/r170/examples/models/gltf/Xbot.glb) from three.js
- `models/soldier.glb`: [Soldier.glb](https://github.com/mrdoob/three.js/blob/r170/examples/models/gltf/Soldier.glb) from three.js
- `npm i three@0.170.0 @fontsource/montserrat @fontsource/work-sans` and Playwright
- your own sound effects in `assets/private/` (ignored by git), and photos in `broll/`
