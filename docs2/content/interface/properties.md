---
id: interface.controls
title: "Properties"
section: interface
path:
  - The Interface
  - Components
  - Menus, buttons and controls
version: "5.4"
status: needs-review
screenshots: "5.1"
source:
  - 3 Interface.odt
icon: toggle_node_options
summary: "Buttons, toggles, fields, drop-downs, colour pickers and value editing, with expressions and units."
---
The interface is built from a small set of controls: buttons, toggles, fields, drop-down boxes, colour pickers and other widgets. They work the same in every editor.

## Button

A button is a UI element that allows you to perform an operation at click. There are various button types in the UI. Text Buttons in the text menus, text buttons in the panels, and icon buttons in the header and in the tool shelf.

## Toggles

![Toggles](/docs2/images/ui/interface/controls/toggles.png)

![Toggles](/docs2/images/ui/interface/controls/toggles-2.png)

![Toggles](/docs2/images/ui/interface/controls/toggles-3.png)

Toggles can be radio buttons. But also icon or text buttons. Where they are the same is that they have states. On and off for example. They can also have more states than just two.

## Edit Box

![Edit Box](/docs2/images/ui/interface/controls/edit-box.png)

Some UI elements are editable. Edit boxes are used for things like position, angle, name, etc. . Click into the editable area to enter the edit mode. Do the changes, like typing in a new value, then press Enter to confirm the change.

Value edit boxes have some extra functionality. They work as sliders too. Hover with the mouse over the edit box. The mouse cursor will turn into two arrows.

### Snapping

![Snapping](/docs2/images/ui/timeline/viewport/slider-snapping.png)

Sliders can snap incrementally. Hover with the mouse over the slider, start to slide, and holding down **Ctrl** will snap the sliders in incremental steps.

When it's a default value between 0 and 1 then it usually snaps in 0.1 steps. When it's a default value over 1 then it usually snaps in steps of 10.

## Drop down box

![Drop down box](/docs2/images/ui/interface/controls/drop-down-box.png)

A drop down box is another kind of a menu. Usually you choose something here. Like a special setting. Or when you add a modifier. A list drop down box can show you the loaded textures for example. and allow you to choose another one.

![Drop down box](/docs2/images/ui/interface/controls/drop-down-box-2.png)

## Data-Block Selector

![Data-block selector of a material](/docs2/images/ui/interface/controls/data-block-selector.png)

A **data-block selector** picks which data a property uses, for example the material of a slot, the world of the scene or the node group of a modifier. It is a row of buttons: the browse button opens the list of data of this kind, the name field shows and renames the data, and the buttons after it make the data a single user, keep it with a fake user, make a new copy or unlink it. Which buttons show depends on the property.

### Open Node Editor

![Open Node Editor button](/docs2/images/ui/interface/controls/open-node-editor-button.png)

In the Properties editor, a selector for data that holds nodes has one more button at its right end, with the node tree icon. It opens a new window with the matching node editor and these nodes loaded, so you can edit the nodes without changing your workspace. Close the window when you are done; your changes stay.

It shows for:

- **Materials** and **worlds**: opens the Shader Editor.
- **Brush textures** in the Texture tab: opens the Texture Node Editor.
- The node group of a **Geometry Nodes modifier**: opens the Geometry Node Editor.
- The node group of a **scene effect** (Compositor tab) and, in the Video Sequencer, of a **Compositor strip** or a strip's **Compositor modifier**: opens the Compositor.

The button is greyed out when the data can't be edited, for example linked data from another file.

> **Note:** With **Preferences > Experimental > Use New Data-Block ID Selector** turned on, the quick buttons are replaced by a drop-down menu at the end of the selector. **Open Node Editor** is then an entry at the bottom of that menu.

## Color Picker

![Color Picker](/docs2/images/ui/interface/controls/color-picker.png)

![Color Picker](/docs2/images/ui/interface/controls/color-picker-2.png)

You may stumble across color pickers in the UI. When you do a painting job for example. This allows you to adjust color for the specific task. Like adjusting the brush color.

The picker has two modes, **RGB** and **HSV** (**HSL** when the picker type in the Preferences is set to HSL). Sliders can show **Linear** or **Perceptual** values. The picker remembers the mode and the color space you used last, and opens with them the next time.

### Hue wrap

Drag in the hue strip or in the hue area of the color picker, and keep going past the left or right edge. The hue wraps around to the other side, so you can pass through red without having to stop and start again.

> **Tip:** Hold **Ctrl** while you drag to turn the wrap off. The drag then stops at the edge, which makes it easy to reach pure red.

## Widgets

There are various widget types in Bforartists to find. Most of them in the 3D View. Widgets allows you to manipulate the transformation along one or more axis.

![Widgets](/docs2/images/ui/interface/controls/widgets.png)

![Widgets](/docs2/images/ui/interface/controls/widgets-2.png)

![Widgets](/docs2/images/ui/interface/controls/widgets-3.png)

### Cursors

![Cursors](/docs2/images/ui/interface/controls/cursors.png)

![Cursors](/docs2/images/ui/interface/controls/cursors-2.png)

A cursor is a center point, and allows manipulation in different ways. Objects gets created at the 3D cursor in the 3D view. You can set the cursor at different locations. You can snap it to elements, and you can snap elements to it.

## Value Editing

You will find lots of value edit boxes in the Bforartists interface. To set the render size for example. Or to set the position of an object.

### Multi Value Editing

![Multi Value Editing](/docs2/images/ui/interface/controls/multi-value-editing.png)

Sometimes you want to edit multiple values at once. The object scale for example. This can be done by clicking into the first edit box, and then drag with the mouse across the other edit boxes. They will become active now. And when you edit one value, then the other values will change too.

### Expressions

You can also enter expressions in value edit boxes. And the result will be calculated. For example, `3*2` instead of *6*. or *5/10+3*. Even constants like *pi* (3.142) or functions like *sqrt(2)* (square root of 2) may be used.

#### Expressions as Drivers

You may want your expression to be re-evaluated after its entered. Bforartists supports this using *Drivers* (a feature of the animation system).

Expression beginning with *#*, have a special use. Instead of evaluating the value and discarding the expression, a driver is added to the property with the expression entered.

The expression *#frame* is a quick way to access map a value to the current frame, but more complex expressions are also supported *#fmod(frame, 24) / 24* for example.

This is simply a convenient shortcut to add drivers which can also be added via the *RMB* menu.

#### Units

![Units](/docs2/images/ui/interface/controls/units.png)

You can mix units with numbers. This means when you work in meters, then you can type in cm for centimeters. And the correct value will be used then.

You can even mix units in the same expression. For example 1m, 3mm. Or do complex mathematical calculations like **2.2mm + 5' / 3" - 2yards** . Commas are optional.

Units can be adjusted in the Properties Editor in the Scene tab in the Units panel.

Some units do not depend on the scene: angles (degrees), time, camera values, wavelength, color temperature, frequency and decibel (dB) for audio. The unit scale of the scene does not change them. They also keep showing their unit when the unit system is **None**. Number fields for audio values can show decibel.

Such units needs to be set in the scene settings. Metric or Imperial.

#### Unit Names

Unit names have can be used with both long and short forms. Both is recognized.

Here is a list of recognized unit names you can use. Plurals of the names are recognized too, so *meter* and *meters* can both be used.

Imperial Units


|  |  |  |
| ---------- | --------- | --------- |
| thou | *mil* | 0.0000254 |
| inch | *"*, *in* | 0.0254 |
| foot, feet | *'*, *ft* | 0.3048 |
| yard | *yd* | 0.9144 |
| chain | *ch* | 20.1168 |
| furlong | *fur* | 201.168 |
| mile | *mi*, *m* | 1609.344 |


Metric Units


|  |  |  |
| ---------- | ----- | -------- |
| micrometer | *um* | 0.000001 |
| millimeter | *mm* | 0.001 |
| centimeter | *cm* | 0.01 |
| decimeter | *dm* | 0.1 |
| meter | *m* | 1.0 |
| dekameter | *dam* | 10.0 |
| hectometer | *hm* | 100.0 |
| kilometer | *km* | 1000.0 |




## Curve Widget

Create and tweak a Bezier curve that varies the input levels (X axis) to produce an output level (Y axis).

### Selecting Points

![Selecting Points](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/selecting-points.png)

You can select curve points. This reveals two edit boxes for the x and y coordinate of this point.

Selected points can be moved around. Left click at them, hold the mouse button down and move them to a new location.

### Adding Points

![Adding Points](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/adding-points.png)

You can add new curve points by simply left clicking at the curve. Move the mouse to position them where you need it.

### Curve point settings

![Curve point settings](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/curve-point-settings.png)

When you have a point selected then you will reveal further settings at the bottom.

#### Vector Handle

Set handle type to Vector.

#### Auto Handle

Set handle type to Auto.

#### Auto Clamped Handle

Set handle type to Auto Clamped.

## Tree Lists

Some lists show their items as a tree, with groups you can open and close. You find them for example in the **Grease Pencil layers**, the **Bone Collections** of an armature, **Light Linking** in the Object properties, and the socket list of a node group. Drag the grip at the bottom of the list to show more or fewer rows.

> **Tip:** In a tree list where you can select several items, like the socket list of a node group or the Shape Keys list, **Ctrl+click** the active item to deselect it. The next selected item becomes the active one. This works when at least two items are selected.

### Filter Options

![Tree list with its filter options open](/docs2/images/ui/interface/properties/tree-list-filter-options.png)

Click the small arrow at the bottom left of a tree list to show its filter options. They change only what you see in the list, not the data itself.

#### Search

![Search field](/docs2/images/ui/interface/properties/tree-list-search.png)

Type part of a name to show only the items that contain it.

#### Invert Search

![Invert Search button](/docs2/images/ui/interface/properties/tree-list-invert-search.png)

Shows the items that don't match the search text instead.

#### Sort Alphabetically

![Sort Alphabetically button](/docs2/images/ui/interface/properties/tree-list-sort-alphabetically.png)

Sorts the items by name, from A to Z.

#### Reverse Order

![Reverse Order button](/docs2/images/ui/interface/properties/tree-list-reverse-order.png)

Flips the order of the items, so the last one is shown on top. Click the button again to step through its three states:

- **Off**: the normal order.
- **Top level**: only the top level of the list is reversed. Items inside a group keep their order.
- **All levels**: the items inside every group are reversed too.

Dragging an item to a new place still works when the order is reversed.

