# Library Mall pilot review

Scope is the sunset test, with four students and one squirrel. This is an intermediate art review. No campus-wide conversion or deployment was made.

## Comparison with the top row of the supplied reference

| View | First check | Change and second check | Still visible or unverified |
| --- | --- | --- | --- |
| Plaza | Broad dark polygonal tree crowns, a bare horizon, flat midday lighting on the plaza | Separated canopies into smaller masses with individually shaded leaves. Added warm glancing light, a cool fill, planted strips, a softer blue distance, and contact shadows. Kept the chair, evergreen and lamps in place. | Leaf silhouettes show repeated shapes. The background lacks the irregular brushwork of the painted still. The giant chair is small in the wide view. Use the chair preset to walk up to it. |
| Body | A uniform and ribbon read as school clothes. The first avatar was dark, with little separation from the trees. Shoe orientation was wrong after a foot constraint. | Used the VRoid hoodie, denim tint, fabric shading, sway, straps and canvas bag. Corrected the VRM 0 foot rotation and relit the front. The walk, stance, and bench now use a continuous skinned rig per student. | Two actors share a base model. The bench outfit is still uniform-like. Cloth detail comes mostly from the maps and shader rather than the large, hand-placed folds, seams and distressed denim in the reference. |
| Face | Eye sockets were too dark and hair read as a single dark mass. | Reduced head scale slightly, increased front illumination and varied strand shading. Actual eye, mouth and blink controls are driven through VRM. | Sharper jaw, more pointed hair, larger eyes and thinner facial shading than the intended adult look. The mouth shapes follow a timed envelope, not the audio waveform. |
| Hand | Initial crop cut through the fingers. The rider initially missed the grips. | Reframed around the cuff and fingers, relaxed the finger keys and moved the two wrist targets to the handlebars. | Some conversational poses still look stiff. The fingers do not individually grip the bar. Cuff intersections and foot slip remain possible. |

The camera and geometry differ from the reference deliberately. No skeleton character or original film frame is used as a game asset. The browser screenshots are direct canvas captures.

## Motion and performance

- The Quaternius Standard clips drive the main movement. There is a short custom keyed wave. Rider posture uses inverse kinematics. Rapier simulates the loose nut, squirrel trajectory, scooter tip and articulated fall. The normal scooter route, pedestrian routes and seated timing remain scripted. Recovery blends into a get-up clip and returns to the route.
- The player uses Rapier for horizontal blocking, the campus height function for steps and damping for camera height and velocity. The pilot uses simplified collider boundaries. The walker stays on the upper terrace. Natural stair climbing by NPCs, perfect shoe locking, and contact with every piece of scenery have not been established.
- A 36-second fixed-step Chromium check exercised player travel toward the stairs, the bench cycle, walking, jogging, a forced scooter tip and recovery. The first run found a missing arms-folded clip during the stand cycle. It is included in the retest. This simulation check skips drawing between snapshots.
- The four review views were rendered in Chromium using SwiftShader. Software rendering falls well below the requested real-time targets here. The eight-nearest LOD rule and adaptive pixel budget are present, but a scene with more than eight students and the 60/30 fps hardware targets require device testing.
- Later student replacements need visual checks on garment fit, face channels, height and bone mapping. The pilot has not been validated with every VRM exporter.
