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
