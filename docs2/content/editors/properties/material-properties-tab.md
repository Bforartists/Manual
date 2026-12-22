---
id: editors.properties.material-properties-tab
title: "Material"
section: editors
path:
  - Editors
  - Properties Editor
  - Material Properties Tab
version: "5.4"
status: needs-review
screenshots: "5.1"
source:
  - 26.15 Editors - Properties Editor - Material Properties Tab.odt
summary: "Materials controls the appearance of meshes, curves, volumes and other objects."
icon: material_data
order: 160
---
## Preface

![Preface](/docs2/images/editors/properties/material-properties-tab/preface.png)

![Preface](/docs2/images/editors/properties/material-properties-tab/preface-2.png)

Materials controls the appearance of meshes, curves, volumes and other objects.

A material is the container that contains all the necessary data to define the look of an object. I is made of a code part, the shaders. They control how the surface reacts. And color data like textures. A black and white texture can also control what areas of a shader reacts in what way. Like a gloss map.

Materials can be created in either the Material properties, or in the Shader Editor. The content that is displayed is the same. But the way how it is represented is different.

Materials can be assigned to one or more objects, and different materials can be assigned to different parts of meshes.

The material system is built with physically-based rendering in mind. But can also be used to create toon style materials.

### Affected Renderer

The material system is for Eeevee and Cycles. Workbench renderer is meant for fast preview display. It does not use materials like Eevee or Cycles. All you can choose is a color.

Eevee and Cycles have nearly the same nodes available. But some nodes differs. Eevee is a realtime renderer. Cycles is a physically based render. That's two different approaches. So you should take that into account when creating the materials.

## Material header

![Material header](/docs2/images/editors/properties/material-properties-tab/material-header.png)

![Material header](/docs2/images/editors/properties/material-properties-tab/preface-2.png)

The header area contains the list of materials and the functionality to create new materials and to remove them.

![Material header](/docs2/images/editors/properties/material-properties-tab/material-header-2.png)

Note that a material for a grease pencil object differs from the rest. It is basically the same. But grease pencil objects have other icons in the material browser.

### Material List

![Material List](/docs2/images/editors/properties/material-properties-tab/material-list.png)

The list of assigned materials to this object. The list shows the material slots. A material slot that has the red material icon assigned has no material content yet. It is just an empty slot. You have to create it first by clicking at the New button below, in the material property.

Clicking at the name allows renaming of the material.

![Material List](/docs2/images/editors/properties/material-properties-tab/material-list-2.png)

Grease pencil materials have additional functionality in the list.

#### Show in ghosts

Turn on onion skinning for this material. Onion skinning displays strokes before and after the current frame.

#### Hide

Show or hide the material.

#### Locked

Protect color from further editing.

#### Drag Handler

The two vertical lines at the end is a handler with which you can expand the list.

#### Search Field

You can expand a search field at the bottom of the list. Type in your term and hit enter to filter for your term. · **Sort by Name**: Sort the List by name. · **Reverse**: Exclude the search term instead of searching for it.

#### Add Material Slot

Add a new material slot

#### Remove Material Slot

Remove the selected material slot.

### Materials Specials menu

#### With a mesh or curve or other object type

![With a mesh or curve or other object type](/docs2/images/editors/properties/material-properties-tab/with-a-mesh-or-curve-or-other-object-type.png)

##### Copy Material

Copy the material settings and nodes.

##### Copy Material to selected

Copy material to selected objects. First select the object without material. Hold down shift and select the object with material. Perform Copy material to selected.

##### Paste Material

Pastes a copied material.

##### Remove Unused Slots

Remove material slots that does not contain a material.

##### Remove All Materials

Removes all material slots

#### With a grease pencil stroke object

![With a grease pencil stroke object](/docs2/images/editors/properties/material-properties-tab/with-a-grease-pencil-stroke-object.png)

##### Show All

Show all materials.

##### Hide Others

Hide unselected materials.

### Material data property

![Material data property](/docs2/images/editors/properties/material-properties-tab/material-data-property.png)

#### Material Browser

![Material Browser](/docs2/images/editors/properties/material-properties-tab/material-browser.png)

A list of the available materials in the scene where you can choose a material from.

#### New

![New](/docs2/images/editors/properties/material-properties-tab/new.png)

When the object has no material yet. Creates a new default material and adds a first material slot to the list.

##### Name

The name of the active material. Double clicking allows to rename it.

##### Fake User

Keep this data even when it has no user in the scene.

##### New

Creates a new default material, and assigns it to the active material slot.

##### Remove

—

#### Link

![Link](/docs2/images/editors/properties/material-properties-tab/link.png)

Specifies whether the material is to be linked to the Object or to the Object Data.

Different objects may share the same mesh data. And if the material is linked to the mesh, every object will share it. If the material is linked directly to the object data, the objects can have different materials and still share the same mesh. Default is Data.

#### Open Shader Editor

![Open Shader Editor button](/docs2/images/ui/interface/controls/open-node-editor-button.png)

The button with the node tree icon at the right end of the material selector. It opens a Shader Editor window with the nodes of the active material. Use it to edit the material nodes without switching to the Shading workspace. It works with EEVEE and Cycles. See [Data-Block Selector](/docs2/content/interface/properties.md#data-block-selector) in the Interface chapter.

#### Right Click menus

When you right click at the material property then you will reveal context menus with different content, dependant of where you click. Most of the content is explained in chapter 6, the general right click menu functionality. The rest should be self explaining.

![Right Click menus](/docs2/images/editors/properties/material-properties-tab/right-click-menus.png)

![Right Click menus](/docs2/images/editors/properties/material-properties-tab/right-click-menus-2.png)

![Right Click menus](/docs2/images/editors/properties/material-properties-tab/right-click-menus-3.png)

![Right Click menus](/docs2/images/editors/properties/material-properties-tab/right-click-menus-4.png)

### Edit Mode

![Edit Mode](/docs2/images/editors/properties/material-properties-tab/edit-mode.png)

In Edit mode you can assign different materials at different mesh or curve parts.

#### Workflow

Enter Edit Mode. Select the material that you want to assign. Select the mesh or curve part. Click at the assign button.

![Edit Mode - Grease Pencil](/docs2/images/editors/properties/material-properties-tab/edit-mode-grease-pencil.png)

Grease Pencil objects show the same three buttons in Edit Mode, with the same icons as for meshes.

#### Assign

![Assign button](/docs2/images/editors/properties/material-properties-tab/edit-mode-assign.png)

Assign active material slot and material to the selected faces in the mesh, strokes in a Grease Pencil, and similar for other object types.

#### Select

![Select button](/docs2/images/editors/properties/material-properties-tab/edit-mode-select.png)

Select faces or strokes assigned to the active material slot.

#### Deselect

![Deselect button](/docs2/images/editors/properties/material-properties-tab/edit-mode-deselect.png)

Deselect faces or strokes assigned to the active material slot.

## Preview Panel

![Preview Panel](/docs2/images/editors/properties/material-properties-tab/preview-panel.png)

A preview window to judge the material.

### Flat, Sphere, Cube, etc.

Different shaped preview objects.

### Preview World

Include the world settings into the preview rendering.

## Surface Panel

![Surface Panel](/docs2/images/editors/properties/material-properties-tab/surface-panel.png)

This panel displays the Surface part of the material as a list. And allows you to edit its values.

### Use Nodes

Choose if you want to use nodes or not. Unticked it will use a default material with just basic values. Ticked it will use the material as defined in the shader editor in the Shading workspace. And display its values.

The values with unticked Use Nodes will not appear in the material node editor.

#### Use Nodes unticked with Eevee

![Use Nodes unticked with Eevee](/docs2/images/editors/properties/material-properties-tab/use-nodes-unticked-with-eevee.png)

Gives you the values for a very basic PBR realtime shader.

#### Use Nodes unticked with Cycles

![Use Nodes unticked with Cycles](/docs2/images/editors/properties/material-properties-tab/use-nodes-unticked-with-cycles.png)

Gives you a base color.

#### Use Nodes ticked

Displays the content of the material in the shader editor as a list.

Triangle buttons indicates that there is a node connected to this input. You can expand this triangle to access the values of the connected node.

![Use Nodes ticked](/docs2/images/editors/properties/material-properties-tab/use-nodes-ticked.png)

![Use Nodes ticked](/docs2/images/editors/properties/material-properties-tab/use-nodes-ticked-2.png)

For the nodes and the values please have a look in the shader editor.

## Surface Panel - Grease Pencil Object

![Surface Panel - Grease Pencil Object](/docs2/images/editors/properties/material-properties-tab/surface-panel-grease-pencil-object.png)

The content of the surface panel with a grease pencil object is a bit different from other object types since Grease pencil objects uses materials for the drawing color.

### Presets

The presets in the header allows you to use and store presets.

### Stroke Subpanel

Stroke related settings.

#### Mode Type

![Mode Type](/docs2/images/editors/properties/material-properties-tab/mode-type.png)

The draw mode for the stroke. The modes should be self explaining. Most settings are the same in all modes.

##### Mode Type Line

![Mode Type Line](/docs2/images/editors/properties/material-properties-tab/mode-type-line.png)

###### Style

![Style](/docs2/images/editors/properties/material-properties-tab/style.png)

The draw style.

###### Solid

![Solid](/docs2/images/editors/properties/material-properties-tab/solid.png)

###### Base Color

The color of the stroke.

###### Texture

![Texture](/docs2/images/editors/properties/material-properties-tab/texture.png)

###### Base Color

The base color of the stroke. You can blend the texture with this color.

###### Image Prop

![Image Prop](/docs2/images/editors/properties/material-properties-tab/image-prop.png)

![Image Prop](/docs2/images/editors/properties/material-properties-tab/image-prop-2.png)

This property contains the list of loaded images. When no image is loaded then it displays the Open Buttons. When an image exists then it displays the name of the currently selected image.

The image settings (Source, Color Space and Alpha Mode, and the frame settings of a sequence or movie) show up only once you pick an image. Until then the panel goes on directly with the settings that follow, such as Blend.

From left to right ...

- **Image browser**: This is a list of the images in the scene. This list allows you to switch to other images.
- **Search form**: Search for specific images.
- **Image Edit Box**: Read the name of the currently selected image. And you can rename the image here too.
- **Number of Fake Users**: In case this file has a fake user assigned, then this number displays the number of fake users.
- **Fake User**: Wit this button you assign a fake user to this selected image. Data, like images, that is not longer linked to anything else gets removed when you save and reload a scene. Bforartists has the concept of fake users to go around this behavior. An image with a fake user is in fact linked to something. And so it is not lost when you save and reload the scene.
- **Open**: Open a new image.
- **Remove**: Removes the image.

- **Self Overlap**: Disable stencil and allow self intersections with alpha materials.
- **Holdout**: Remove the color from underneath this stroke by using the stroke as a mask.

###### Source

Where the texture image comes from. **Single Image** is one image file. **Image Sequence** is a numbered series of image files, and **Movie** is a movie file. **Generated** is an image made inside Bforartists. **UDIM Tiles** is a tiled UDIM image. With a sequence or a movie, the texture is animated: the image changes with the frame of the scene.

###### Frames

Only for Image Sequence and Movie. The number of images of the sequence, or of frames of the movie, to use. The button on the right (Match Movie Length) sets it to the full length of the movie.

###### Start Frame

Only for Image Sequence and Movie. The scene frame on which the sequence or movie starts, assuming the first picture is number 1.

###### Offset

Only for Image Sequence and Movie. Shifts the number of the picture that is used. Use it to start in the middle of the sequence.

###### Cyclic

Only for Image Sequence and Movie. Repeats the images in a loop after the last one.

###### Auto Refresh

Only for Image Sequence and Movie. Always shows the picture that belongs to the current frame, so the texture updates while you move through the timeline.

###### Color Space

How the colors of the image file are read. Leave it at sRGB for normal color images.

###### Alpha Mode

How transparency is stored in the image file. **Straight** keeps color and alpha separate, as most image editors and PNG files do. **Premultiplied** has the alpha already multiplied into the colors, as in renders and OpenEXR. **Channel Packed** stores separate images in the color and alpha channels. **None** ignores the alpha channel and makes the image fully opaque.


##### Mode Type Dots + Squares

![Mode Type Dots + Squares](/docs2/images/editors/properties/material-properties-tab/mode-type-dots-squares.png)

![Mode Type Dots + Squares](/docs2/images/editors/properties/material-properties-tab/mode-type-dots-squares-2.png)

###### Style

![Style](/docs2/images/editors/properties/material-properties-tab/style.png)

The draw style.

###### Solid

![Solid](/docs2/images/editors/properties/material-properties-tab/solid.png)

###### Base Color

The color of the stroke.

###### Texture

![Texture](/docs2/images/editors/properties/material-properties-tab/texture.png)

###### Base Color

The base color of the stroke. You can blend the texture with this color.

###### Image Prop

![Image Prop](/docs2/images/editors/properties/material-properties-tab/image-prop.png)

![Image Prop](/docs2/images/editors/properties/material-properties-tab/image-prop-2.png)

This property contains the list of loaded images. When no image is loaded then it displays the Open Buttons. When an image exists then it displays the name of the currently selected image.

The image settings (Source, Color Space and Alpha Mode, and the frame settings of a sequence or movie) show up only once you pick an image. Until then the panel goes on directly with the settings that follow, such as Blend.

From left to right ...

- **Image browser**: This is a list of the images in the scene. This list allows you to switch to other images.
- **Search form**: Search for specific images.
- **Image Edit Box**: Read the name of the currently selected image. And you can rename the image here too.
- **Number of Fake Users**: In case this file has a fake user assigned, then this number displays the number of fake users.
- **Fake User**: Wit this button you assign a fake user to this selected image. Data, like images, that is not longer linked to anything else gets removed when you save and reload a scene. Bforartists has the concept of fake users to go around this behavior. An image with a fake user is in fact linked to something. And so it is not lost when you save and reload the scene.
- **Open**: Open a new image.
- **Remove**: Removes the image.

###### Image settings

The settings below the image (**Source**, **Frames**, **Start Frame**, **Offset**, **Cyclic**, **Auto Refresh**, **Color Space** and **Alpha Mode**) are the same as in Mode Type Line. See Mode Type Line, Texture, above.

###### Placement

How the dots or squares are spread along the stroke. Here is the same stroke three times, with Count 2, Spacing 150% and Density 2.2:

![The same stroke with Placement set to Count, Radius and Density](/docs2/images/editors/properties/material-properties-tab/dots-placement.png)

- **Count**: Places the same number of dots between every two points of the stroke, set with **Count**. Where you drew slowly the points sit close together, so the dots bunch up; where you drew fast they spread out. Good for a hand-made, uneven look.
- **Radius**: Spaces the dots by their own size, set with **Spacing** as a percentage of the dot diameter. At 100% the dots just touch; thick parts of the stroke get bigger gaps, thin parts smaller ones. This is the default, and gives a tidy beaded line.
- **Density**: Spreads the dots evenly along the whole length of the stroke, set with **Density**, no matter how fast you drew or how thick the stroke is. Good for dotted lines, stitches and perforations.

###### Count

How many dots are placed per stroke segment. Shows when Placement is Count.

###### Spacing

The gap between dots, as a percentage of the dot diameter. Shows when Placement is Radius.

###### Density

How many dots are placed along the stroke. Shows when Placement is Density.

###### Alignment

![Alignment](/docs2/images/editors/properties/material-properties-tab/alignment.png)

How the dots and squares are turned.

- **Path**: They follow the drawing direction of the stroke and the object rotation.
- **Object**: They follow the object rotation only.
- **Fixed**: They stay aligned with the view and ignore the stroke direction and the object rotation.

###### Rotation

![Rotation](/docs2/images/editors/properties/material-properties-tab/rotation.png)

An extra rotation for the dots and the square textures.

#### Self Overlap

Disable stencil and allow self intersections with alpha materials.

#### Holdout

Remove the color from underneath this stroke by using the stroke as a mask.

#### Randomize

![Randomize](/docs2/images/editors/properties/material-properties-tab/randomize.png)

Only for the Dots and Squares line types. Turn on the checkbox in the header of the panel to add random variation to every dot or square. Use it for a hand-made look, for example for chalk or scattered sand. The values below only act while the checkbox is on.

##### Size

Randomizes the size of the dots or squares.

##### Strength

Randomizes the strength (opacity) of the dots or squares.

##### Rotation

Randomizes the rotation of the texture.

##### Hue

Randomizes the hue of the color.

##### Saturation

Randomizes the saturation of the color.

##### Value

Randomizes the value (brightness) of the color.

##### Noise Scale

Scales the frequency of the noise that drives the random values. Higher values change faster along the stroke.

##### Seed

The seed of the random pattern. Change the number to get a different random result with the same settings. Strokes keep the same look as long as the seed stays the same.

### Fill Subpanel

Fill color related settings.

#### Style

##### Solid

![Solid](/docs2/images/editors/properties/material-properties-tab/solid-2.png)

###### Base Color

The color of the stroke.

#### Holdout

Remove the color from underneath this stroke by using the stroke as a mask.

##### Gradient

![Gradient](/docs2/images/editors/properties/material-properties-tab/gradient.png)

A Gradient fill blends colors across your stroke's fill. It uses a **color ramp**, just like the ColorRamp node, so you can blend as many colors as you like. Older files that used two colors are converted automatically and look the same.

Choose **Linear** for colors that run in a straight line, or **Radial** for colors that spread out in a circle from the center.

**Base Color** is the base color of the fill. **Blend** is a slider that mixes the gradient with this base color.

On the color ramp, click **+** to add a color stop and **–** to remove one. Drag the stops along the bar, and pick a stop to set its color. Double click a stop to open its color picker.

**Location**, **Rotation** and **Scale** move, turn and stretch the gradient on the fill. Rotation only matters for Linear, since a radial gradient looks the same at any angle. **Holdout** turns the fill into a mask that removes the color underneath it.

> **Tip:** You can also place the gradient right in the viewport with the **Gradient** tool in Grease Pencil Edit Mode.

#### Holdout

Remove the color from underneath this stroke by using the stroke as a mask.

#### Texture

![Texture](/docs2/images/editors/properties/material-properties-tab/texture-2.png)

##### Base Color

The base color of the stroke. You can blend the texture with this color.

##### Image Prop

![Image Prop](/docs2/images/editors/properties/material-properties-tab/image-prop.png)

![Image Prop](/docs2/images/editors/properties/material-properties-tab/image-prop-2.png)

This property contains the list of loaded images. When no image is loaded then it displays the Open Buttons. When an image exists then it displays the name of the currently selected image.

The image settings (Source, Color Space and Alpha Mode, and the frame settings of a sequence or movie) show up only once you pick an image. Until then the panel goes on directly with the settings that follow, such as Blend.

From left to right ...

###### Image browser

This is a list of the images in the scene. This list allows you to switch to other images. · **Search form**: Search for specific images.

###### Image Edit Box

Read the name of the currently selected image. And you can rename the image here too.

###### Number of Fake Users

In case this file has a fake user assigned, then this number displays the number of fake users.

###### Fake User

Wit this button you assign a fake user to this selected image. Data, like images, that is not longer linked to anything else gets removed when you save and reload a scene. Bforartists has the concept of fake users to go around this behavior. An image with a fake user is in fact linked to something. And so it is not lost when you save and reload the scene.

###### Open

Open a new image.

###### Remove

Removes the image.

###### Location X / Y

The location of the image.

###### Rotation

The rotation of the image.

###### Scale X / Y

The scale of the image.

###### Clip Image

Do not repeat the image, but clamp it to one instance.

###### Image settings

Below the image, the Fill texture has the same settings as the Stroke texture: **Source**, **Frames**, **Start Frame**, **Offset**, **Cyclic**, **Auto Refresh**, **Color Space** and **Alpha Mode**. They are explained in the Stroke Subpanel, in Mode Type Line under Texture. A fill texture can also be a movie or an image sequence.

###### Holdout

Remove the color from underneath this stroke by using the stroke as a mask.

## Volume Panel

![Volume Panel](/docs2/images/editors/properties/material-properties-tab/surface-panel.png)

This panel displays the Volume part of the material as a list. And allows you to edit its values.

### Use Nodes

Choose if you want to use a volume node or not.

![Use Nodes](/docs2/images/editors/properties/material-properties-tab/use-nodes.png)

![Use Nodes](/docs2/images/editors/properties/material-properties-tab/use-nodes-2.png)

Removing the volume node in the shader editor will clear the volume panel.

## Displacement Panel

![Displacement Panel](/docs2/images/editors/properties/material-properties-tab/displacement-panel.png)

This panel displays the Displacement part of the material as a list. And allows you to edit its values.

### Use Nodes

Choose if you want to use a displacement node or not.

![Use Nodes](/docs2/images/editors/properties/material-properties-tab/use-nodes-3.png)

![Use Nodes](/docs2/images/editors/properties/material-properties-tab/use-nodes-4.png)

Removing the displacement node in the shader editor will clear the panel.

## Thicknes Panel

![Thicknes Panel](/docs2/images/editors/properties/material-properties-tab/thicknes-panel.png)

This shader panel displays whatever you plug in into the Thickness input of the Material Output node.

![Thicknes Panel](/docs2/images/editors/properties/material-properties-tab/thicknes-panel-2.png)

## Settings Panel - Eevee renderer

![Settings Panel - Eevee renderer](/docs2/images/editors/properties/material-properties-tab/settings-panel-eevee-renderer.png)

### Pass Index

Index number for the material index pass.

### Surface subpanel

![Surface subpanel](/docs2/images/editors/properties/material-properties-tab/surface-subpanel.png)

#### Backface Culling

##### Camera

Use back face culling to hide the back side of faces.

##### Shadow

Use back face culling when casting shadows.

#### Displacement

The maximum distance that a vertex can be displaced. Displacement over this threshold may cause visibility issues.

##### Method

![Method](/docs2/images/editors/properties/material-properties-tab/method.png)

###### Bump only

Bump mapping simulates the displacement mapping.

###### Displacement only

![Displacement only](/docs2/images/editors/properties/material-properties-tab/displacement-only.png)

Use true displacement. Requires fine subdivision.

###### Max distance

The maximum distance the vertices can be displaced.

###### Displacement and Bump

![Displacement and Bump](/docs2/images/editors/properties/material-properties-tab/displacement-and-bump.png)

Uses a mixture of displacement and bump mapping.

###### Max distance

The maximum distance the vertices can be displaced.

#### Transparency

##### Transparent Shadows

Use transparent shadows for this material.

#### Method

![Method](/docs2/images/editors/properties/material-properties-tab/method-2.png)

Controls the blending and the compatibility with certain features.

##### Dithered

![Dithered](/docs2/images/editors/properties/material-properties-tab/dithered.png)

Allows for grayscale hashed transparency, and is compatible with render passes and raytracing. This is also known als deferred rendering.

###### Raytraced refraction

Use raytracing to determine refracted color instead of using only light probes. This prevents the surface from contributing to the lighting of surfaces not using this setting.

###### From Shadow

![From Shadow](/docs2/images/editors/properties/material-properties-tab/from-shadow.png)

Use the shadow map from shadow casting lights to refine the thickness defined by the material node tree.

##### Blended

Allows for colored transparency, but is incompatible with render passes and raytracing. This is also known als forward rendering.

###### Transparency Overlap

Render multiple transparent layers. Note that this may introduce transparency sorting problems.

#### Render

##### Thickness

![Thickness](/docs2/images/editors/properties/material-properties-tab/thickness.png)

The thickness model to consider geometry to be inside the object.

#### Light Probe Volume

##### Light Probe Volume Backfaces

Consider materials single sided for light probe volume capture.

### Volume subpanel

#### Intersection

![Intersection](/docs2/images/editors/properties/material-properties-tab/intersection.png)

##### Fast

Each face is considered as a medium interface. It gives correct results for manifold geometry that contains no inner parts.

##### Accurate

Faces are considered as a medium interface only when they have different consectuive facing. It gives correct results as longa s the max ray depth is not exceeded. This method also has a significant higher memory requirement.

## Settings Panel - Cycles renderer

![Settings Panel - Cycles renderer](/docs2/images/editors/properties/material-properties-tab/settings-panel-cycles-renderer.png)

Material settings.

### Pass Index

The index number of this material. This material index can be used for masking in post processing for example.

### Surface subpanel

![Surface subpanel](/docs2/images/editors/properties/material-properties-tab/surface-subpanel-2.png)

Surface related settings.

#### Displacement

![Displacement](/docs2/images/editors/properties/material-properties-tab/displacement.png)

What method to use for displacement.

#### Emission Sampling

![Emission Sampling](/docs2/images/editors/properties/material-properties-tab/emission-sampling.png)

Sampling strategy for emission surfaces.

##### Transparent Shadows

Use transparent shadows if the material contains a transparent bsdf node.

##### Bump map correction

Correwct shadow terminator artifacts caused by bump mapping.

### Volume subpanel

![Volume subpanel](/docs2/images/editors/properties/material-properties-tab/volume-subpanel.png)

#### Sampling

![Sampling](/docs2/images/editors/properties/material-properties-tab/sampling.png)

What sampling method to use for volume rendering.

#### Interpolation

![Interpolation](/docs2/images/editors/properties/material-properties-tab/interpolation.png)

What interpolation method to use for volume rendering.

## Line Art

### Material Mask

![Material Mask](/docs2/images/editors/properties/material-properties-tab/material-mask.png)

Use material masks to filter out occluded strokes. You can filter out up to eight mask bits. The index starts with 0.

#### Levels

Faces with this material will behave as if it has set nubmers of layers in occlusion.

#### Intersection Priority

Overwrite object and collection priority value. · **Intersection Priority Value**: The intersection line will be included into the object with the higher intersection priority value.

## Viewport Display

![Viewport Display](/docs2/images/editors/properties/material-properties-tab/viewport-display.png)

Display settings for viewport display mode Solid. The items should be self explaining.

In solid mode the material colors are not displayed. With the viewport display color you can change this, and give each material its own color. Which can be any color, not necessarily the color from the material. Each material can have its own viewport display color.

Note that the Workbench renderer does not use materials and its colors at all. It relies completely at the viewport display color, even for rendering. But you can also here use different materials to have different colors at the mesh.

### Settings Subpanel

![Settings Subpanel](/docs2/images/editors/properties/material-properties-tab/settings-subpanel.png)

Cycles only. And with Cycles these settings are just relevant for the viewport rendering in Material Preview mode. That's why they are in the viewport display panel.

![Settings Subpanel](/docs2/images/editors/properties/material-properties-tab/settings-subpanel-2.png)

#### Backface Culling

##### Camera

Use back face culling to hide the back side of faces.

##### Shadow

Use back face culling when casting shadows.

#### Displacement

The maximum distance that a vertex can be displaced. Displacement over this threshold may cause visibility issues.

##### Method

![Method](/docs2/images/editors/properties/material-properties-tab/method.png)

###### Bump only

Bump mapping simulates the displacement mapping.

###### Displacement only

![Displacement only](/docs2/images/editors/properties/material-properties-tab/displacement-only.png)

Use true displacement. Requires fine subdivision.

###### Max distance

The maximum distance the vertices can be displaced.

###### Displacement and Bump

![Displacement and Bump](/docs2/images/editors/properties/material-properties-tab/displacement-and-bump.png)

Uses a mixture of displacement and bump mapping.

###### Max distance

The maximum distance the vertices can be displaced.

#### Transparency

##### Transparent Shadows

Use transparent shadows for this material.

#### Method

![Method](/docs2/images/editors/properties/material-properties-tab/method-2.png)

Controls the blending and the compatibility with certain features.

##### Dithered

![Dithered](/docs2/images/editors/properties/material-properties-tab/dithered.png)

Allows for grayscale hashed transparency, and is compatible with render passes and raytracing. This is also known als deferred rendering.

###### Raytraced refraction

Use raytracing to determine refracted color instead of using only light probes. This prevents the surface from contributing to the lighting of surfaces not using this setting.

###### From Shadow

![From Shadow](/docs2/images/editors/properties/material-properties-tab/from-shadow.png)

Use the shadow map from shadow casting lights to refine the thickness defined by the material node tree.

##### Blended

Allows for colored transparency, but is incompatible with render passes and raytracing. This is also known als forward rendering.

###### Transparency Overlap

Render multiple transparent layers. Note that this may introduce transparency sorting problems.

#### Render

##### Thickness

![Thickness](/docs2/images/editors/properties/material-properties-tab/thickness.png)

The thickness model to consider geometry to be inside the object.

#### Light Probe Volume

##### Light Probe Volume Backfaces

Consider materials single sided for light probe volume capture.

#### Volume Intersection

![Volume Intersection](/docs2/images/editors/properties/material-properties-tab/volume-intersection.png)

The volume intersection method.

## Custom Properties panel

![Custom Properties panel](/docs2/images/editors/properties/object-data-properties-tab/custom-properties-panel.png)

This panel exists for all object types in the Object Data Properties. Allows you to add custom properties that can be used in various ways then. For scripting, or to drive animation etc.

In this panel you might also find custom properties from addons or scripts.

### Add

Adds a new property.

### Property Value

The value of the property.

### Edit

![Edit](/docs2/images/editors/properties/object-data-properties-tab/edit.png)

Opens a panel where you can adjust the settings for the custom property. The settings should be self explaining.

### Remove

Removes the property.

