# Find Dr. Microwave · UT Arlington

A first-person walk around UT Arlington, built with Three.js and custom WebGL 2 shaders. This snapshot focuses on exploring campus. The multiplayer cat hunt is still planned.

## Play locally

Download and extract the repository, then open **index.html** in a browser with hardware acceleration enabled. The game is bundled in one file. No server or npm install is required.

- Move with WASD, hold Shift to run, and drag to look around.
- Use the campus index or viewpoint menu to jump to a location.
- Press N for night or sunset, H to hide controls, and R to return to Library Mall.
- Try **Students · Library** or **Students · Fine Arts** for the conversation prototype. Voices are optional and depend on your browser's speech synthesis support.

## Build

Run `python3 build.py` from the repository root. Python's standard library is sufficient. The build assembles the scene modules into a temporary mall.js and packages them with the assets in index.html.

- **study.js**, **shader.js** and **page.html** contain the rendering foundation, materials and interface.
- **campus.js** and the surrounding district modules define buildings, paths, vehicles and scenery.
- **people.js**, **wildlife.js** and **walk.js** handle animation and interaction.
- **osm.py** reads the local campus map extract. **pack.py** embeds the dependencies.

The campus is an artistic reconstruction with approximate features, including the former University Center. The latest graphics and character changes are in progress.

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL 1.0, including the derived layout. Three.js is distributed under the [MIT license](THREE-LICENSE.txt). The MakeHuman hm08 base mesh in look/head.obj is CC0. The brush texture comes from the project's supplied look engine.
