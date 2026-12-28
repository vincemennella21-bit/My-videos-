# Making an "In this town" episode

Work in `kit/`. Make `episodes/<slug>/` with three files; use `episodes/tornado/` as the worked example (read all of it first).

1. `script.json`: lines `[id, who, voice, speed, pitch, gap, text]`. 35 to 60 s, 12 to 22 short lines. Narrator: `am_puck`, speed .85-.95, pitch 1.1. Others: `af_heart`, `am_onyx`, `am_liam`, `bf_emma`. `key` = words shown yellow. Shape: hook in the first line, "except me" or a strange rule, 2 or 3 escalating beats, a turn, a last line that recolors the first. Give each episode its own plot, setting, colors and ending: do not reuse the tornado plot or its basement ending.
2. `scenes.js`: build sets with `sc(background,...)`, `box`, `geo`, `flat`, `guy`, `face`, `dog`, `cow`, `car`, `couch`, `mbox`, `house`, `twister`, `emi` (glowing). Then `const Z=L,shots=[[startTime, t=>{...; look(camXYZ, targetXYZ, fov); return scene}], ...]`. Lines are `Z.id.t0/.t1`. A new shot every 1 to 4 s; set `shake` for impacts. Optional: `before(t)` (reset shared state: segments render out of order, so every shot must set everything it relies on), `rainOn(scene,i)`, `whites=[times]`. Overlays: `bubble`, `counter`. Do not redeclare engine names.
3. `sfx.py`: `def score(m)` using `mixlib.py`.

Commands: `sh setup.sh` · `python3 voice.py episodes/X` · `python3 mix.py episodes/X` (fix lines marked TOO LOUD) · `python3 film.py episodes/X still 1 4 7 ...` one time per shot, look at `sheet.jpg`, fix, repeat · `python3 film.py episodes/X full ../X.mp4` (about 5 to 12 minutes: run it in the background and poll).

Look for: faces cropped or hidden, props through heads, blown-out or black shots, captions over mouths, missing characters. Characters are original soft-cube people: no known characters, brands, logos, real people or other creators' stories. Keep it spooky or funny but fine for teens: no gore, weapons, self-harm, sexual content, hate or politics.

## House style (what the account owner asked for)
Blocky 3D game world, like the popular blocky "In this town" stories, using ONLY our own soft-cube characters and props (`guy`, `dog`...). Never copy Roblox avatars, faces, logos, items or UI, never use its name in the video, and never copy another creator's plot.
- Night scenes: deep saturated blue sky (0x0a1470 to 0x1420a0) and fog, warm lamp light against the blue, wet or tiled pavement with visible seams. Day scenes: bright and saturated.
- ONE glowing effect per episode is the visual hook and is on screen within the first second (use `emi`, `sparkles`, `halo`, a colored PointLight).
- Camera low to the ground, following behind or in front of characters; slow push-ins; parked cars, fences, mailboxes and trees in the foreground for depth.
- Full bodies walking and acting in most shots, face close-ups for reactions.
- Mix the mood across the day: some spooky, some funny, some sweet.
Keep colored lights near characters weak (intensity 3 to 6) so skin and clothes keep their colors.

## CHARACTER LOOK (owner's standing request, Dec 28, 2026). This overrides `guy`/`dog` and the commands above
The owner wants every character from now on to look like the ones in `the-lost-door.mp4`: blocky toy avatars with separate square arms and legs, a rounded cylinder head, big glossy drawn eyes, thick brows, sculpted hair and printed shirt fronts. They are our own designs, so the "never copy" rules above still apply. Build new episodes with `kit/avatar/`, not `kit/engine/`.

1. `sh kit/avatar/setup.sh`, then read `kit/avatar/lib.js` and `kit/episodes/the-lost-door/` (worked example).
2. Make `kit/episodes/<slug>/` with three files:
   - `script.txt`: one `id|line|pause after (s)` per row. Put `~` after an id (`end~|...`) to say that line slower. The voice is chosen in `avatar/voice.py`: young, fast, excited, short pauses. Keep it.
   - `main.js`: copy the example, then rewrite the cast, sets and `SH`. `SH[id]` = list of shots `[weight, set, light, camFrom, camTo, lookFrom, lookTo or 0, fov, (t,p)=>{...}]`; every id in script.txt (without `~`) needs an entry. Shots render out of order, so each one must place everything it uses. Characters: `person({skin,shirt,pants,shoe,hc,hair,sc,decal,...})` with `.at(x,y,z,turn,face)`, `.walk(t)`, `.idle(t)`, `.sit()`, `.kneel()`, `.arms(l,r,outL,outR)`, `.look()`. Faces: smile happy shock sad cry joycry sleep worry blow yell. Dog: `dog()`.
   - `audio.py`: copy the example, then change the sound-effect cues. `sh[i]` = start of shot i, `S[id]` = (start, end) of a line.
3. Run from the repository root:
   - `python3 kit/avatar/voice.py kit/episodes/X` (no MISMATCH lines wanted; the last number of its first line is the length)
   - `cd kit && python3 avatar/film.py episodes/X sheet` renders one still per shot into `episodes/X/st/` and writes `shots.json`; montage and LOOK, fix, repeat
   - `python3 episodes/X/audio.py` (needs shots.json)
   - with N = round(length*30): `python3 avatar/film.py episodes/X run 0 N/2 A` and `... run N/2 N B` in parallel in the background (about 0.7 to 1.4 s a frame), poll until A.mp4 and B.mp4 exist
   - `sh avatar/finish.sh episodes/X ../X.mp4`
4. Look for: arms in front of faces, characters cut off at the sides (the frame is narrow), captions over faces, furniture blocking the camera, blown-out glows.

Give each episode its own people and outfits. Junie, Biscuit and Mr. Alder may come back when the story suits them. The House style above (glowing hook, blue nights, low cameras) still applies.
