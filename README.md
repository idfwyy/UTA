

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

## Campus and rendering update

Use the viewpoint menu to inspect Greek Row turnaround, Roundabout · CAPPA, Health Center gate, Central Fountain · side and MAC · West Nedderman Drive. Press N to compare sunset and night. A smoother camera and a second level of detail for moving students are enabled by default.

The turnaround follows the Greek Row service loop in the included OpenStreetMap extract. The gate marks a vehicle-to-pedestrian transition near West 3rd Street. Its precise mounting point, the fountain dimensions and the façades are estimates. The [UTA fountain event page](https://www.uta.edu/student-affairs/student-activities/programs/ambassadors/events) and [Campus Recreation facilities](https://www.uta.edu/student-affairs/campus-recreation/facilities) provided visual references.

## Character models

The bundled `look/tailoring.json` contains the fitted clothing, footwear and MakeHuman hand geometry. To change these meshes edit `model.py`, run `blender -b -P model.py` in this folder using Blender 4.3, then rebuild the HTML. Blender is optional for ordinary builds.

Use Student portrait and Library conversation in the viewpoint menu to inspect the facial motion and gestures. Dialogue is scripted, with approximate mouth movement. Optional speech uses browser voices and can differ between devices.

## Credits

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under ODbL 1.0, including the derived layout. Three.js is distributed under the [MIT license](THREE-LICENSE.txt). The MakeHuman hm08 base mesh in look/head.obj is CC0. The brush texture comes from the project's supplied look engine.
