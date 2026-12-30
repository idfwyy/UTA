# Library Mall · sunset study

This branch is a small, walkable art and motion study for Find Dr. Microwave at UT Arlington. The original campus build stays on main. There is no deployment workflow.

## Run it

Use Node 22.12 or later. Run `npm ci` and `npm run dev`. For a production build run `npm run build` followed by `npm run preview`. Vite emits a relative-path dist directory suitable for GitHub Pages. No hosting account or service is needed to test it. For an optional portable review file run `node tools/preview.mjs` after building.

WASD or the touch pad moves the player. Shift runs. Drag or use the arrow keys to look around. R resets, H toggles controls, N switches lighting, B toggles brush modulation, and I toggles ink. Number keys and the menu recall camera positions. The test boundary is local to Library Mall. The rest of the campus, elevators and campus index are outside this pilot.

## Review route

1. Start at Library Mall. Look for the flags, lit evergreen, blue chair, squirrel, scooter and passing student.
2. Select Student portrait, Face and Hand. The student speaks when approached. Voices use browser speech synthesis if enabled. The dialogue text is copied from walk.js.
3. Select Bench and stay for 28 seconds to see the sit and stand cycle. Check the scooter and walk views. The scooter follows a loop below the terrace. Crossing its path triggers the fall test.
4. Try both stair approaches and the chair side path. Check foot contact from the side. Use the Central Library view to review stone edges and window depth.

## Assets and source

- Add local VRM files to assets/students/ before starting Vite, or rebuild after adding them. Valid humanoid VRM files take priority in filename order. Local student files are ignored by Git. Inspect the build before sharing it because Vite includes those files in dist. Only use avatars with appropriate permission.
- The four roles use three [VRoid Studio samples from OpenGameArt](https://opengameart.org/content/vroid-studio-cc0-models) listed as CC0. HairSample Male appears twice with different materials. Other sources are Sakurada Fumiriya and Sendagaya Shino. Their embedded metadata is retained. Sample textures are reduced for the browser. Student clothing, expressions, hand orientation and spring behavior vary by file.
- [Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) and [Universal Animation Library 2](https://quaternius.com/packs/universalanimationlibrary2.html) by Quaternius, Standard editions, CC0. The compressed GLBs contain selected animation tracks and source bones. The greeting is keyed separately. The scooter pose uses inverse kinematics, and the crash uses jointed Rapier bodies plus the get-up clip.
- Rebuild the optimized assets with Python 3 and ImageMagick. Put the three original ZIP files and the two non-root-motion UAL1_Standard.glb and UAL2_Standard.glb files in an input folder. Run `python tools/prepare.py INPUT 1 2 hairsample_male sakurada_fumiriya sendagaya_shino`.
- The plaza adapts the existing campus measurements, chair, paths, terrain, façade and flag drawings. The far skyline is a backdrop. Brush data is from the supplied look engine. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0. The original extract remains in refs/map.xml. Three.js license is included.
- The original root scripts are retained for reference. The Vite app imports the files in src/. The old Python build now writes legacy.html to avoid overwriting the Vite entry.

See REVIEW.md for outstanding issues. This is a review build, not a performance sign-off.
