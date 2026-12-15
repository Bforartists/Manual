---
id: editors.3d-viewport.all-modes.header.navigation-menu
title: "Navigation Menu"
section: editors
path:
  - "Editors"
  - "3D Viewport"
  - "All Modes"
  - "Header"
  - "Navigation Menu"
version: "5.3"
status: needs-review
icon: topbar
summary: "The Navigation menu provides you with all tools around viewport navigation."
order: 20
---
# All Modes - Navigation Menu

![All Modes - Navigation Menu](/docs2/images/editors/3d-viewport/header/navigation-menu/all-modes-navigation-menu.png)

The Navigation menu provides you with all tools around viewport navigation. It is available in all modes.

> **Note:** The classic Move, Rotate and Scale entries moved from this menu to **Transform > Legacy**. See [Object Mode, Transform](../../object-mode/header.md#legacy).

## Gizmo Modes

![Gizmo Modes](/docs2/images/editors/3d-viewport/header/navigation-menu/gizmo-modes.png)

The Gizmo Modes sub menu lists what happens when you hold a key while you drag a handle of the Move, Rotate or Scale gizmo. It is there so you can find these key combinations: the menu shows the key next to each entry and the tooltip explains it. Clicking an entry in the menu does nothing, as it needs a gizmo handle under the mouse.

The names change with the mode. Object Mode shows Duplicate and Duplicate Linked. The Edit Modes of meshes, curves, surfaces, hair curves and armatures show Extrude and Duplicate. Other modes show both names, for example Duplicate / Extrude.

> **Note:** To change the keys, or to give Precision a key of its own, search for **Gizmo Tweak** in **Preferences › Keymap**.

### Duplicate / Extrude

Duplicates the selection before it is moved, rotated or scaled with the gizmo. In the Edit Modes it extrudes the selection instead. In armature Edit Mode, extrude works with the move handles only.

> **Tip:** Hold **D** while you drag a gizmo handle.

### Duplicate Linked / Duplicate

Makes a linked duplicate of the selected objects before the transform, so the copies share their data. In the Edit Modes it makes a plain duplicate of the selection.

> **Tip:** Hold **Alt** while you drag a gizmo handle.

### Constrain to Plane

Moves, rotates or scales on the plane at a right angle to the axis of the handle, instead of along the axis. For example, drag the Z arrow to move on the XY plane.

> **Tip:** Hold **Shift** while you drag a gizmo handle.

### Precision

Starts the transform in precision mode, so the selection follows the mouse more slowly for fine control. With this variant you can hold the key before you start to drag, not only during the drag. It has no key by default.

## Orbit Down

Orbits downwards.

## Orbit Up

Orbits upwards.

## Orbit Right

Orbits to the right.

## Orbit Left

Orbits to the left.

## Orbit Opposite

Rotates the view by 180 degree.

## Roll Left

Rolls the viewport counter clockwise.

## Roll Right

Rolls the viewport clockwise.

Roll Left and Roll Right also work in the camera view.

## Reset Roll

Sets the roll of the view back to 0°, so the view is level again. In a camera view that is locked to the view (**Lock Camera to View**) it is greyed out, because it can't change anything there; unlock the camera first.

## Flip View

Flips the camera view to look along the other side. Only available while you look through the camera.

## Pan Down

Pans the viewpoint downwards. The scene moves up.

## Pan Up

Pans the viewpoint upwards. The scene moves down.

## Pan Right

Pans the viewpoint to the right. The scene moves to the left.

## Pan Left

Pans the viewpoint to the left. The scene moves to the right.

## Zoom Border

Draws a rectangle and zooms then to fit the size of this rectangle. Zooming in is done with drawing the rectangle with left mouse button. Zooming out is done with drawing the rectangle with middle mouse button.

## Zoom In

Zooms into the viewport. Works also in camera view.

## Zoom Out

Zooms out of the viewport. Works also in camera view.

## Zoom Camera 1:1

Zooms the camera fitting to match the render output size by factor 1:1

## Dolly View

Dolly View is a special zoom mode. Be careful with this navigation method, you can easily trap yourself to not zoom able anymore!

## Center View to Mouse

Centers the view to the current mouse position.

## Fly Navigation

Switches to Fly navigation. In this view mode the camera acts like an air plane. Right click leaves the fly mode.

## Walk Navigation

Switches to Walk Navigation. In this view mode the camera acts like a player in a first person shooter. Gravity will pull you down, The ground grid is the ground. And you can move around with WASD keys. Right click leaves the walk mode.

## View Navigation

Switches to View Navigation Mode. In this view mode the view gets rotated moved and scaled from the Camera view point. Right Click leaves the view mode.

## Playback Animation

Plays back an existing animation.
