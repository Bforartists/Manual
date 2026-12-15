---
id: editors.3d-viewport.lattice.edit
title: "Edit Mode"
section: editors
path:
  - "Editors"
  - "3D Viewport"
  - "Lattice"
  - "Edit Mode"
version: "5.3"
status: needs-review
icon: editmode_hlt
summary: "Edit the lattice itself: every header menu, tool, sidebar tab and context menu of Edit Mode."
order: 10
source:
  - "7.1.36 Editors - 3D Viewport - Header - Lattice - Edit mode - Lattice menu.odt"
  - "7.2.19 Editors - 3D Viewport - Tool Shelf - Lattice - Edit Mode.odt"
  - "7.0.20 Editors - 3D Viewport - Armature - Edit Mode - Lattice context menu.odt"
replaces:
  - editors.3d-viewport.header.lattice-edit-mode-lattice-menu
  - editors.3d-viewport.tool-shelf.lattice-edit-mode
  - editors.3d-viewport.context-menus.armature-edit-mode-lattice-context-menu
---
Lattice › Edit Mode: every menu, tool, sidebar tab and context menu of this mode, on one page. Use the panels on the right to jump between the regions.

# Header

## Lattice menu

### Edit Mode - Lattice Menu

![Edit Mode - Lattice Menu](/docs2/images/editors/3d-viewport/header/lattice-edit-mode-lattice-menu/edit-mode-lattice-menu.png)

In Edit Mode you will also see a add menu for some object types. The number of objects that you can add is limited to the same object type that you are in edit mode with. You can just add mesh geometry to a mesh geometry. And just curve geometry to curve geometry.

The added objects in edit mode becomes part of the current object geometry.

### Transform submenu

![Transform submenu](/docs2/images/editors/3d-viewport/header/lattice-edit-mode-lattice-menu/transform-submenu.png)

#### To Sphere

Shapes a selection of objects into the shape of a sphere. The calculation happens with the object origins.

In Object mode this tools requires to have more than one object selected.

##### Usage

![Usage](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/usage.png)

Select the vertices, activate the tool, then drag the mouse in the 3D viewport. In the header you will read the current factor then. Which tells you how close you are towards the sphere shape.

![Usage](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/usage-2.png)

##### Adjust Last Operation - To Sphere

![Last Operator To Sphere](/docs2/images/editors/3d-viewport/header/object-menu/last-operator-to-sphere.png)

Change the settings of **To Sphere** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.


| Entry | What it does |
| -------------- | -------------------------------------------------------- |
| Factor | The factor to transform the selection into a shape form. |
| Mirror Editing | Enable mirror editing. |


###### Proportional editing

![Proportional editing](/docs2/images/editors/3d-viewport/header/object-menu/proportional-editing.png)

Enables proportional editing. Activating proportional editing reveals further settings.

- **Proportional Falloff**: Adjust the falloff methods.
- **Proportional Size**: See and adjust the falloff radius.
- **Connected**: The proportional falloff gets calculated for connected parts only.
- **Projected(2D)**: The proportional falloff.

#### Shear

Shear shears the selection.

In Object mode this tools requires to have more than one object selected.

The shear tool works along a imaginary 2d plane. The shear axis controls if the items are sheared along the x or the y axes of this plane. This is the plane along which the transformation happens. You can shear along the x or the y axis of this plane.

To make things even more complicated, the orientation of this imaginary plane is defined by the Axis and Axis Ortho items below.

##### Adjust Last Operation - Shear

![Last Operator Shear](/docs2/images/editors/3d-viewport/header/object-menu/last-operator-shear.png)

Change the settings of **Shear** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.

###### Offset

Adjust an offset.

###### Axis

![Axis](/docs2/images/editors/3d-viewport/header/object-menu/axis.png)

Defines one axis of the imaginary shear axis plane.

###### Axis Ortho

![Axis Ortho](/docs2/images/editors/3d-viewport/header/object-menu/axis.png)

Defines the other axis of the imaginary shear axis plane.

- **Orientation**: Choose the orientation for the shear action.
- **Mirror Editing**: Enable mirror editing.

###### Proportional editing

![Proportional editing](/docs2/images/editors/3d-viewport/header/object-menu/proportional-editing.png)

Enables proportional editing. Activating proportional editing reveals further settings.

- **Proportional Falloff**: Adjust the falloff methods.
- **Proportional Size**: See and adjust the falloff radius.
- **Connected**: The proportional falloff gets calculated for connected parts only.
- **Projected(2D)**: The proportional falloff gets calculated in the screen space. Depth doesn't play a role. When it's in the radius, then it gets calculated.

#### Bend

Bends the selection.

#### Push/Pull

It pushes or pulls the object positions relative to the center of the selection.

In Object mode this tool requires to have more than one object selected.

##### Adjust Last Operation - Push/Pull

![Last Operator Push/Pull](/docs2/images/editors/3d-viewport/header/object-menu/last-operator-push-pull.png)

Change the settings of **Push/Pull** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.


| Entry | What it does |
| -------------- | --------------------------------------------- |
| Distance | Adjust the distance of influence of the tool. |
| Mirror Editing | Enable mirror editing. |


###### Proportional editing

![Proportional editing](/docs2/images/editors/3d-viewport/header/object-menu/proportional-editing.png)

Enables proportional editing. Activating proportional editing reveals further settings.

- **Proportional Falloff**: Adjust the falloff methods.
- **Proportional Size**: See and adjust the falloff radius.
- **Connected**: The proportional falloff gets calculated for connected parts only.
- **Projected(2D)**: The proportional falloff gets calculated in the screen space. Depth doesn't play a role. When it's in the radius, then it gets calculated.

#### Warp

![Warp](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/warp.png)

Warps a mesh selection between two defined points.

##### Adjust Last Operation - Warp

Change the settings of **Warp** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.

![Adjust Last Operation - Warp](/docs2/images/editors/3d-viewport/transform/adjust-last-operation-warp.png)


| Entry | What it does |
| ------------ | ---------------------------------- |
| Warp Angle | The strength of the warp effect |
| Offset Angle | An offset angle to bend sidewards. |


###### Min

![Min](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/min.png)

The start point.

###### Max

The end point.

#### Randomize Transform

This tool allows randomizes the positions of the selected vertices.

##### Adjust Last Operation - Randomize Transform

![Last Operator Randomize Transform](/docs2/images/editors/3d-viewport/context-menus/mesh-object-edit-mode-vertex-context-menu/last-operator-randomize.png)

Change the settings of **Randomize Transform** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.


| Entry | What it does |
| ----------- | ------------------------------------------ |
| Amount | Adjust the amount. |
| Uniform | The uniform offset distance. |
| Normal | Align the offset direction to the normals. |
| Random Seed | The seed value for randomization. |


#### Move Texture Space

![Move Texture Space](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/move-texture-space.png)

![Move Texture Space](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/move-texture-space-2.png)

This tool relies at the move tool. With the difference that it moves the texture space instead of the object. It has also a very special use case, and just works with a material with a Texture Coordinate / Generated node. And requires to have the shading at Material or Rendered to see a result in the viewport.

![Move Texture Space](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/move-texture-space-3.png)

In the viewport you will see the UV cage in black color. In the header you will see the values for the current position of the UV cage.

Note that once done and applied, there is no way to reset the UV cage back to zero. When you repeat the operation, then the values will start at 0 again. Even when the UV cage is already offset.

![Move Texture Space](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/move-texture-space-4.png)

##### Adjust Last Operation - Move

![Last Operator Move](/docs2/images/editors/3d-viewport/header/object-menu/last-operator-move.png)

Change the settings of **Move** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.

###### Move

Adjust in which directions you want to transform.

###### Orientation

![Orientation](/docs2/images/editors/3d-viewport/header/object-menu/orientation.png)

Choose the orientation.

###### Mirror Editing

Enable mirror editing.

###### Proportional editing

![Proportional editing](/docs2/images/editors/3d-viewport/header/object-menu/proportional-editing.png)

Enables proportional editing. Activating proportional editing reveals further settings.

- **Proportional Falloff**: Adjust the falloff methods.
- **Proportional Size**: See and adjust the falloff radius.
- **Connected**: The proportional falloff gets calculated for connected parts only.
- **Projected(2D)**: The proportional falloff gets calculated in the screen space. Depth doesn't play a role. When it's in the radius, then it gets calculated.

#### Scale Texture Space

![Scale Texture Space](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/scale-texture-space.png)

Scale Texture space is similar to the Move texture Space. With the only difference that it scales the UV space instead of moving it.

![Scale Texture Space](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/move-texture-space-2.png)

This tool relies at the scale tool. With the difference that it scales the texture space instead of the object. It has also a very special use case, and just works with a material with a Texture Coordinate / Generated node. And requires to have the shading at Material or Rendered to see a result in the viewport.

![Scale Texture Space](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/move-texture-space-3.png)

In the viewport you will see the UV cage in black color. In the header you will see the values for the current position of the UV cage.

Note that once done and applied, there is no way to reset the UV cage back to zero. When you repeat the operation, then the values will start at 0 again. Even when the UV cage is already offset.

![Scale Texture Space](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/scale-texture-space-2.png)

##### Adjust Last Operation - Resize

![Last Operator Resize](/docs2/images/editors/3d-viewport/header/object-menu/last-operator-resize.png)

Change the settings of **Resize** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.

###### Scale

Adjust in which directions you want to transform.

###### Orientation

![Orientation](/docs2/images/editors/3d-viewport/header/object-menu/orientation.png)

Choose the orientation.

###### Mirror Editing

Enable mirror editing.

###### Proportional editing

![Proportional editing](/docs2/images/editors/3d-viewport/header/object-menu/proportional-editing.png)

Enables proportional editing. Activating proportional editing reveals further settings.

- **Proportional Falloff**: Adjust the falloff methods.
- **Proportional Size**: See and adjust the falloff radius.
- **Connected**: The proportional falloff gets calculated for connected parts only.
- **Projected(2D)**: The proportional falloff gets calculated in the screen space. Depth doesn't play a role. When it's in the radius, then it gets calculated.

#### Set Dimensions

![Set Dimensions](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/set-dimensions.png)

Edit Mode Only!

Normally all scale operations in Bforartists are relative to the current selection and dimensions. And you always start with a relative value of 1.

Set dimensions allows to scale mesh selections in absolute world values. No matter how the initial values are. The new values gets set in the Last Operator.

Set dimensions is an add-on. You can turn it off in the add-ons section of the user preferences when you want.

##### Adjust Last Operation - Set Dimensions

Change the settings of **Set Dimensions** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.

![Adjust Last Operation - Set Dimensions](/docs2/images/editors/3d-viewport/transform/adjust-last-operation-set-dimensions.png)

###### New Dimensions

![New Dimensions](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/new-dimensions.png)

When you activate the tool then you will see the world coordinates of the selection. Change the values to other world coordinates.

### Mirror submenu

![Mirror submenu](/docs2/images/editors/3d-viewport/context-menus/curve-surface-object-edit-mode-curve-context-menus/mirror.png)

Mirror mirrors the selected geometry along the defined axis.

#### Interactive Mirror

Mirror by hotkeys. You activate the tool, type in x for x global for example, or x x for x local. And the selection gets mirrored

#### X Global, Y Global etc.

Mirrors the selection around the chosen axis.

##### Adjust Last Operation - Mirror

![Last Operator Mirror](/docs2/images/editors/3d-viewport/header/mesh-edit-mode-mesh-menu/x-global-y-global-etc.png)

The Last Operator Mirror panel gives you tools to adjust the mirror action.

###### Orientation

![Orientation](/docs2/images/editors/3d-viewport/context-menus/object-mode-object-context-menu/last-operator-mirror-2.png)

Orientation is a drop-down box . Choose the type of orientation for the mirroring action.

###### Constraint Axis

Constraint Axis gives you again the possibility to define the mirror axis. You can choose more than one axis here.

### Snap submenu

#### Snap

![Snap](/docs2/images/editors/3d-viewport/context-menus/mesh-object-edit-mode-vertex-context-menu/snap-vertices.png)

Choose several methods to snap one element to another. The menu items should be self explaining.

##### Adjust Last Operation - Snap Selection to Cursor

![Last operator Snap Selection to Cursor](/docs2/images/editors/3d-viewport/context-menus/curve-surface-object-edit-mode-curve-context-menus/last-operator-snap.png)

Some snap operations shows a last operation panel, some not.


| Entry | What it does |
| -------- | ---------------------------------------------------------------------------------------------------- |
| Offset | If the selection should snap as a whole, or if each individual element of the selection should snap. |
| Rotation | If the selection should be rotated to match the cursor. |


### Flip submenu

![Flip submenu](/docs2/images/editors/3d-viewport/header/lattice-edit-mode-lattice-menu/flip-submenu.png)

the lattice object along the world axis X, Y or Z .

#### Adjust Last Operation - Flip (Distortion Free)

![Last Operator Flip (Distortion Free)](/docs2/images/editors/3d-viewport/header/lattice-edit-mode-lattice-menu/last-operator-flip-distortion-free.png)

Change the settings of **Flip (Distortion Free)** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.

##### Flip Axis

Flip the lattice object along the world axis X, Y or Z .

### Single Operators

#### Make Regular

Set the UVW control points by a uniform distance apart.

#### Hooks

![Hooks](/docs2/images/editors/3d-viewport/header/lattice-edit-mode-lattice-menu/hooks.png)

![Hooks](/docs2/images/editors/3d-viewport/header/lattice-edit-mode-lattice-menu/hooks-2.png)

![Hooks](/docs2/images/editors/3d-viewport/header/lattice-edit-mode-lattice-menu/hooks-3.png)

Hooks is a menu with tools around the hook modifier. You could also adjust the hook modifier from the Properties editor. But the menu items are more accessible.

You need to have at least one vertice of the lattice object selected.

When there is no hook modifier at the mesh then you just see three menu items. When there is minimum one hook modifier applied, then you will see an extended menu.

##### Hook to New Object

Creates a new Hook Modifier for the active object and assigns it to the selected vertices. It also creates an empty at the center of those vertices, which are hooked to it.

##### Hook to Selected Object

Does the same as *Hook to New Object*, but instead of hooking the vertices to a new empty, it hooks them to the selected object (if it exists). There should be only one selected object (besides the mesh being edited).

###### Adjust Last Operation - Hook to Selected Object

![Last Operator Hook to Selected Object](/docs2/images/editors/3d-viewport/header/lattice-edit-mode-lattice-menu/last-operator-hook-to-selected-object.png)

Change the settings of **Hook to Selected Object** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.

###### Active Bone

Hook to the object(s) of the active bone.

- **Hook to Selected Object Bone**: Does the same as **Hook to New Object**. B**ut it sets the last selected bone in the also selected armature as a target.
- **Assign to Hook**: Assign the selected vertices to the chosen hook modifier. Existing hooks gets overwritten. One vertex can be assigned to more than one hook.
- **Remove Hook**: Removes the chosen Hook Modifier from the object.
- **Select Hook**: Selects all vertices assigned to the chosen Hook Modifier.
- **Reset Hook**: Resets the chosen Hook Modifier.
- **Recenter Hook**: **Recenter** the Hook Modifier.

#### Make Vertex Parent

Parents an object to the selected vertice(s)

In Object mode select the object that you want to parent to a vertex. Shift select the Lattice object so that both are selected. Enter Edit mode. Then select one vertex for a single point. Or three for an area. Then click the Make Vertex Parent button to make the relation.

# Tool Shelf

## Tools

### Tool Shelf - Lattice - Edit Mode

![Tool Shelf - Lattice - Edit Mode](/docs2/images/editors/3d-viewport/tool-shelf/lattice-edit-mode/tool-shelf-lattice-edit-mode.png)

#### Select, 3D Cursor, Transform, Measure and Annotate tools

The Select, 3D Cursor, Transform, Measure and Annotate tools at the end of the list are explained in the chapter 7.1.1 Editors - 3D View - Tool Shelf - Object Mode. We won't cover this tools again here.

#### Shear

![Shear](/docs2/images/editors/3d-viewport/tool-shelf/lattice-edit-mode/shear.png)

Shear shears the selection. When you activate the tool then you will reveal a widget. This widget allows you to shear the selection in all possible axis.

##### Tool Settings

![Tool Settings](/docs2/images/editors/3d-viewport/tool-shelf/mesh-edit-mode/tool-settings-17.png)

###### Orientation

![Orientation](/docs2/images/editors/3d-viewport/tool-shelf/armature-edit-mode/orientation.png)

Choose the orientation for the shear action.

###### Drag

![Drag](/docs2/images/editors/3d-viewport/tool-shelf/mesh-edit-mode/drag.png)

When you click at the widget of the active tool, then you perform the tool action. Adjust what should happen when you click outside of the widget, in the empty area.

See **Drag** under Tool Settings on the [Tool Shelf](../all-modes/tool-shelf.md) page for the choices and what the button icon shows.

- **Active Tool**: When you click off the widget then the click still does the same than clicking at the widget. It performs the active tool.
- **Tweak, Select Box, Circle and Lasso**: When you choose this options then you will set the off click to the different select methods. Whereas tweak works more than a move tool then. Tweak is the default.

###### Adjust Last Operation - Shear

![Last Operator Shear](/docs2/images/editors/3d-viewport/tool-shelf/armature-edit-mode/last-operator-shear.png)

Change the settings of **Shear** right after you use it, in the Adjust Last Operation panel at the bottom left of the editor.


| Entry | What it does |
| ------ | --------------------------------------------------- |
| Offset | Adjust an offset. |
| Axis | Defines one axis of the imaginary shear axis plane. |


###### Axis Ortho

![Axis Ortho](/docs2/images/editors/3d-viewport/tool-shelf/armature-edit-mode/orientation.png)

Defines the other axis of the imaginary shear axis plane.

- **Orientation**: Choose the orientation for the shear action.
- **Mirror Editing**: Enable Mirror Editing

###### Proportional editing

![Proportional editing](/docs2/images/editors/3d-viewport/tool-shelf/curve-edit-mode/proportional-editing.png)

Enables proportional editing. Activating proportional editing reveals further settings.

- **Proportional Falloff**: Adjust the falloff methods.
- **Proportional Size**: See and adjust the falloff radius.
- **Connected**: The proportional falloff gets calculated for connected parts only.
- **Projected(2D)**: The proportional falloff gets calculated in the screen space. Depth doesn't play a role. When it's in the radius, then it gets calculated.

# Context Menus

## Lattice context menu

![Edit Mode - Lattice Context Menu](/docs2/images/editors/3d-viewport/context-menus/armature-edit-mode-lattice-context-menu/edit-mode-lattice-context-menu.png)

Right click in the 3D View in Edit Mode of a lattice to open this menu. It holds the lattice tools you need most often. They work the same as in the [Lattice menu](#lattice-menu) of the header.

### Mirror

Mirrors the selected lattice points. The entries are the same as in the [Mirror submenu](#mirror-submenu) of the Lattice menu.

### Snap

Snaps the selected lattice points or the 3D cursor. The entries are the same as in the [Snap submenu](#snap-submenu) of the Lattice menu.

### Flip

Flips the lattice along its local U, V or W axis without distorting it. See the [Flip submenu](#flip-submenu) of the Lattice menu.

### Make Regular

Sets the lattice points back to a regular grid, a uniform distance apart. See [Make Regular](#make-regular) in the Lattice menu.
