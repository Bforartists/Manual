---
id: editors.geometry-node-editor.header.add-menu.input
title: "Input"
section: editors
path:
  - "Editors"
  - "Geometry Node Editor"
  - "Header"
  - "Add Menu"
  - "Input"
version: "5.3"
status: needs-review
icon: node
summary: "Input nodes: Constant, Gizmo, Import, Scene."
order: 10
cta: "Nodes"
source:
  - "12.1.6 Editors - Geometry Nodes Editor - Header - Add Menu - Input - Constant.odt"
  - "12.1.7 Editors - Geometry Nodes Editor - Header - Add Menu - Input - Gizmo.odt"
  - "12.1.8 Editors - Geometry Nodes Editor - Header - Add Menu - Input - Import.odt"
  - "12.1.9 Editors - Geometry Nodes Editor - Header - Add Menu - Input - Scene.odt"
replaces:
  - editors.geometry-node-editor.header.add-menu-input-constant
  - editors.geometry-node-editor.header.add-menu-input-gizmo
  - editors.geometry-node-editor.header.add-menu-input-import
  - editors.geometry-node-editor.header.add-menu-input-scene
---
# Constant

## Add menu - Input - Constant

![Add menu - Input - Constant](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/add-menu-input-constant.png)

Here you find input nodes.

### Boolean

![Boolean](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/boolean.png)

Inputs a boolean value.

#### Properties

##### Value

The input boolean.

#### Outputs

##### Boolean

Data type: Boolean.

The boolean state.

### Collection

![Collection](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/collection.png)

Outputs a single collection.

#### Properties

##### Collection

The collection to select from the scene.

#### Outputs

##### Collection

Data type: Collection.

The collection data useful to get instances as children.

### Color

![Color](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/color.png)

![Color](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/color-2.png)

Define a input color.

This node is a color wheel.

Clicking at the color field at the bottom will reveal the standard Blender color dialog, where you can input numeric values.

#### Outputs

##### Color

Data type: Color.

Standard color output.

### Font

![Font](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/font.png)

Provides a constant reference to a font data inside Geometry Nodes. Useful for procedural text generation, typography-driven effects, and node-based workflows where font consistency is required

#### Properties

##### Font Selector

Dropdown or file browser to choose the font datablock. Can reference internal fonts or external font files.

#### Outputs

##### Font

Data type: Font.

Provides a **Font datablock reference** that other nodes can consume. Typically used as input for text-related nodes.

### Image

![Image](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/image.png)

Add a input image.

#### Properties

##### Image

Load or connect a image.

##### New

![New](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/new.png)

Create a new image.

Opens a new image dialog where you can adjust the color, size and further settings.

##### Open

Open a existing image.

##### Image prop

![Image prop](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/image-prop.png)

###### Image browser

A list of available images

###### Image name

The name of the image

###### Fake user

Add a fake user to this asset.

###### New

![New](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/new-2.png)

Create a new image.

Opens a new image dialog where you can adjust the color, size and further settings.

###### Open Image

Open a existing image.

###### Remove

Removes the image as the active image.

##### Frame

For videos. Which frame to use.

#### Outputs

##### Image

Data type: Image.

The output image.

### Integer

![Integer](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/integer.png)

Inputs a integer value.

#### Properties

##### Value

The input integer.

#### Outputs

##### Integer

Data type: Integer.

The integer value.

### Material

![Material](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/material.png)

Retreive a material.

#### Outputs

##### Material

Data type: Material.

The material output.

### Object

![Object](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/object.png)

Retrieves a single object.

#### Properties

##### Object

The object to select from the scene.

#### Outputs

##### Object

Data type: Object.

The object data useful to get object info.

### Rotation

![Rotation](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/rotation.png)

Apply a constant rotation.

#### Properties

##### X, Y Z

The rotation that you want to apply.

#### Outputs

##### Rotation

Data type: Rotation.

The output rotation vector.

### String

![String](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/string.png)

Input a string.

#### Properties

##### String

The string that you want to input.

#### Outputs

##### String

Data type: String.

The value set in the node properties.

### Value

![Value](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/value.png)

Input numerical values to other nodes in the tree.

#### Properties

##### Value

Single numerical value (floating point).

#### Outputs

##### Value

Data type: Float.

The value set in the node properties.

### Vector

![Vector](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/vector.png)

Creates a single vector of three values that can be used as an input.

#### Properties

##### X Y Z

The values of the vector.

#### Outputs

##### Vector

Data type: Vector.

Standard vector output.

# Gizmo

## Add menu - Input - Gizmo

![Add menu - Input - Gizmo](/docs2/images/editors/geometry-node-editor/header/add-menu-input-gizmo/add-menu-input-gizmo.png)

Here you find input nodes.

### Dial Gizmo

![Dial Gizmo](/docs2/images/editors/geometry-node-editor/header/add-menu-input-gizmo/dial-gizmo.png)

Displays the rotation gizmo in the 3d view.

#### Inputs

##### Value

Data type: Float.

The value that the gizmo changes. You can connect more than one value.

##### Position

Data type: Vector (translation).

Where to show the widget in relation to the object.

##### Up

Data type: Vector (XYZ).

The up vector to define the rotation.

##### Screen Space

Data type: Boolean.

Use screen space or object space values to display the widget.

##### Radius

Data type: Float.

The radius of the widget.

#### Properties

##### Color

![Color](/docs2/images/editors/geometry-node-editor/header/add-menu-input-gizmo/color.png)

The widget color, defined in the theming.

##### Pin Gizmo

Always display the gizmo.

#### Outputs

##### Transform

Data type: Geometry.

The output transform. No positions, no matrices, Gizmos.

### Linear Gizmo

![Linear Gizmo](/docs2/images/editors/geometry-node-editor/header/add-menu-input-gizmo/linear-gizmo.png)

Displays the translation gizmo in the 3d view.

#### Inputs

##### Value

Data type: Float.

The value that the gizmo changes. You can connect more than one value.

##### Position

Data type: Vector (translation).

Where to show the widget in relation to the object.

##### Direction

Data type: Vector (XYZ).

The direction vector.

#### Properties

##### Color

![Color](/docs2/images/editors/geometry-node-editor/header/add-menu-input-gizmo/color.png)

The widget color, defined in the theming.

##### Draw Style

![Draw Style](/docs2/images/editors/geometry-node-editor/header/add-menu-input-gizmo/draw-style.png)

How to draw the widget.

##### Pin Gizmo

Always display the gizmo.

#### Outputs

##### Transform

Data type: Geometry.

The output transform. No positions, no matrices, Gizmos.

### Transform Gizmo

![Transform Gizmo](/docs2/images/editors/geometry-node-editor/header/add-menu-input-gizmo/transform-gizmo.png)

Displays the transform gizmo in the 3d view.

#### Inputs

##### Value

Data type: Matrix.

The transform that the gizmo changes. You can connect more than one value.

##### Position

Data type: Vector (translation).

Where to show the widget in relation to the object.

##### Rotation

Data type: Rotation.

The rotation of the gizmo.

#### Properties

##### Pin Gizmo

Always display the gizmo.

#### Outputs

##### Transform

Data type: Geometry.

The output transform. No positions, no matrices, Gizmos.

# Import

## Add menu - Input - Import

![Add menu - Input - Import](/docs2/images/editors/geometry-node-editor/header/add-menu-input-import/add-menu-input-import.png)

Here you find import nodes. These are useful for importing file based data into the Geometry Nodes trees.

### Import CSV (.csv)

![Import CSV (.csv)](/docs2/images/editors/geometry-node-editor/header/add-menu-input-import/import-csv-csv.png)

The **Import CSV** node is used to bring structured tabular data into Geometry NOdes, particularly for workflows involving **point cloud generation**. You can select a CSV file, specify the appropriate delimiter, and extract formatted data to use in the node tree.

#### Inputs

##### Path

Data type: String.

Specifies the location of the CSV file to be imported. This can also be a string input. The folder icon button opens a file browser.

##### Delimiter

Data type: String.

Defines the character separating values in the CSV file. Default value is a comma (*,*). The **Delimiter** field determines how data is parsed from the fil

#### Outputs

##### Point Cloud

Data type: Geometry.

Generates a point cloud data type from the imported CSV file.

### Import Wavefront (.obj)

![Import Wavefront (.obj)](/docs2/images/editors/geometry-node-editor/header/add-menu-input-import/import-wavefront-obj.png)

The **Import OBJ** node is used to load **Wavefront OBJ** files into Geometry Nodes, allowing you to integrate external 3D models into the Geometry Nodes tree. Useful for importing static meshes into a procedural workflow

#### Inputs

##### Path

Data type: String.

Specifies the location of the OBJ file to be imported. This can also be a string input. The **folder icon button** opens a file browser.

#### Outputs

##### Instances

Data type: Geometry.

Outputs the imported OBJ file as an instance within the node tree. You can later realize the instance for mesh data.

### Import Stanford (.ply)

![Import Stanford (.ply)](/docs2/images/editors/geometry-node-editor/header/add-menu-input-import/import-stanford-ply.png)

The **Import PLY** node is used to bring **Polygon File Format (PLY) meshes** into Geometry Nodes, facilitating workflows that incorporate 3D scanned data or procedural mesh generation. It allows you to load PLY files with vertex color and geometry information into the Geometry Nodes node tree.

#### Inputs

##### Path

Data type: String.

Specifies the location of the PLY file to be imported. This can also be a string input. The **folder icon button** opens a file browser.

#### Outputs

##### Geometry

Data type: Geometry.

Outputs the imported PLY file as a **mesh**, including vertex positions, colors, and potential additional attributes.

### Import SPZ (.spz)

![Import SPZ (.spz)](/docs2/images/editors/geometry-node-editor/header/add-menu-input-import/import-spz.png)

Loads an SPZ file as a point cloud that is shown as a 3D Gaussian Splat. The file is read again only when the path changes.

If your version of Bforartists was built without SPZ support, the node shows the error "Disabled, Blender was compiled without SPZ I/O".

#### Inputs

##### Path

Data type: String.

The path to the SPZ file. Use the folder button to browse for a file. Only files that end with .spz are offered.

#### Outputs

##### Points

Data type: Geometry.

The imported point cloud. Warnings from the import are shown on the node.

### Import STL (.stl)

![Import STL (.stl)](/docs2/images/editors/geometry-node-editor/header/add-menu-input-import/import-stl-stl.png)

The **Import STL** node is used to bring **Stereolithography (STL) files** into Geometry Nodes, making it ideal for workflows involving 3D printing, CAD models, and mesh-based processing. This node allows you to load STL files and integrate them into Geometry Nodes tree.

#### Inputs

##### Path

Data type: String.

Specifies the location of the STL file to be imported. This can also be a string input. The **folder icon button** opens a file browser.

#### Outputs

##### Mesh

Data type: Geometry.

Outputs the imported STL file as a **mesh**. Typically this may be curve data, so you can use the Mesh to Curve node to convert to curves without a problem.

### Import Text (.txt)

![Import Text (.txt)](/docs2/images/editors/geometry-node-editor/header/add-menu-input-import/import-text-txt.png)

The Text Node is used to generate and manipulate text within Geometry Nodes. It allowsyouto input and format text dynamically, making it useful for procedural labeling, engraving, and other text-based effects.

#### Inputs

##### Path

Data type: String.

Specifies the location of the TXT file to be imported. This can also be a string input. The **folder icon button** opens a file browser.

#### Outputs

##### String

Data type: String.

Outputs the imported text file as string value.

### Import OpenVDB (.vdb)

![Import OpenVDB (.vdb)](/docs2/images/editors/geometry-node-editor/header/add-menu-input-import/import-openvdb-vdb.png)

The** I**mport VDB node is used to bring** OpenVDB volumetric data **into Geometry Nodes, making it an essential tool for fluid simulations, smoke, and cloud-based effects. It allowsyouto import voxel-based data and integrate it into procedural workflows.

#### Inputs

##### Path

Data type: String.

Specifies the location of the VDB file to be imported. This can also be a string input. The **folder icon button** opens a file browser.

#### Outputs

##### Volume

Data type: Geometry.

Outputs the imported VDB file as a volumetric grid, which can be modified within the node tree.

# Scene

## Add menu - Input - Scene

![Add menu - Input - Scene](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/add-menu-input-scene.png)

Here you find input nodes.

### Active Camera

![Active Camera](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/active-camera.png)

The node outputs the the scene's current active camera.

Typical usage would be to connect this node to an Object Info node to  
obtain its transform.

#### Outputs

##### Active Camera

Data type: Object.

The active camera.

### Bone Info

![Bone Info](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/bone-info.png)

Reads the pose and the shape values of one bone of an armature. Use it to let a bone drive geometry, for example to place instances on a bone or to scale a shape by the bone length. You give it the armature object and the name of the bone, and it returns the bone's matrices, its length, its envelope values and the name of its parent bone.

#### Inputs

##### Armature

Data type: Object.

The armature object that holds the bone. The object must be an armature.

##### Bone Name

Data type: String.

The name of the bone to read. Use the Get Bone Names node to list the names of all bones.

#### Properties

##### Transform Space

The space of the pose matrices. The setting is in the Properties panel of the Node tab in the sidebar.

###### Original

Output the bone pose relative to the armature object transform.

###### Relative

Bring the bone pose into the modified object.

#### Outputs

##### Pose

Data type: Matrix.

The final transform of the bone in armature space, after the animation and the constraints.

##### Local Pose

Data type: Matrix.

The difference between the pose and the rest pose, relative to the parent bone.

##### Transform Pose

Data type: Matrix.

The matrix made from the location, rotation and scale values of the bone.

##### Rest Pose

Data type: Matrix.

The original transform of the bone in armature space, as set in Edit Mode.

##### Rest Length

Data type: Float.

The original length of the bone.

##### Parent Name

Data type: String.

The name of the parent bone. It is empty when the bone has no parent. Connect it to another Bone Info node to walk up the bone chain.

##### Exists

Data type: Boolean.

On when the armature has a bone with that name.

##### Envelope

This panel holds the envelope outputs. It is closed by default.

###### Envelope Distance

Data type: Float.

The original envelope distance of the bone.

###### Radius Head

Data type: Float.

The original radius of the head of the bone.

###### Radius Tail

Data type: Float.

The original radius of the tail of the bone.

### Get Bone Names

![Get Bone Names](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/get-bone-names.png)

Lists the names of all bones of an armature. Use it when you do not know the bone names in advance, for example to build one piece of geometry for every bone. It reads the armature and returns the bone names as a list of strings.

#### Inputs

##### Armature

Data type: Object.

The armature object to read the bones from. The object must be an armature.

#### Outputs

##### Names

Data type: String list.

The names of all bones of the armature.

### Camera Info

![Camera Info](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/active-camera.png)

The node outputs settings from the chosen camera.

Typical usage would be to connect this node to an Object Info node to  
obtain its transform.

#### Inputs

##### Camera

Data type: Object.

The camera object.

#### Outputs

##### Projection Matrix

Data type: Matrix.

The projection matrix.

##### Focal Length

Data type: Float.

The focal length of a perspective camera.

##### Sensor

Data type: Vector (2d).

The sensor size.

##### Shift

Data type: Vector (2d).

The camera shift.

##### Clip Start

Data type: Float.

The camera near clipping distance.

##### Clip End

Data type: Float.

The camera far clipping distance.

##### Focus Distance

Data type: Float.

Distance to the focus point for depth of field.

##### Is Orthographic

Data type: Boolean.

If the camera is using orthographic view.

##### Orthographic Scale

Data type: Float.

The orthographic camera scale in case it is using Orthographic view.

### Collection Info

![Collection Info](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/collection-info.png)

The Collection Info node retreives information from collections. This can be useful to use an external collection to control parameters in the geometry node tree.

#### Inputs

##### Collection

Data type: Collection.

Collection to get the properties from.

##### Separate Children

Data type: Boolean.

Output each child of the collection as a separate instance. The output is sorted alphabetically.

##### Reset Children

Data type: Boolean.

Reset the transform of every child instance in the output. This setting is just active when Separate Children is active.

#### Properties

##### Transform Space

The transformation of the geometry outputs.

###### Original

Output the geometry relative to the collection offset.

###### Relative

Bring the input collection geometry into the modified object, maintaining the relative position between the objects in the scene.

#### Outputs

##### Instances

Data type: Geometry.

Geometry of the collection in world space with all its modifiers applied, as instances.

### Image Info

![Image Info](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/image-info.png)

Retreive infos from an image.

#### Inputs

##### Image

Data type: Image.

Load or connect a image.

![New](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/new.png)

When no image is loaded, the socket shows two buttons:

- **New**: Create a new image. Opens a new image dialog where you can adjust the color, size and further settings.
- **Open**: Open a existing image.

![Image prop](/docs2/images/editors/geometry-node-editor/header/add-menu-input-constant/image-prop.png)

When an image is loaded, the socket shows the image picker:

- **Image browser**: A list of available images.
- **Image name**: The name of the image.
- **Fake user**: Add a fake user to this asset.
- **New**: Create a new image.
- **Open Image**: Open a existing image.
- **Remove**: Removes the image as the active image.

##### Frame

Data type: Integer.

For videos. Which frame to use.

#### Outputs

##### Width

Data type: Integer.

The width of the image.

##### Height

Data type: Integer.

The height of the image

##### Has Alpha

Data type: Boolean.

Returns true if the image has an alpha channel

##### Frame Count

Data type: Integer.

For movies. How many frames.

##### FPS

Data type: Float.

For movies, what FPS rate.

### Is Viewport

![Is Viewport](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/is-viewport.png)

The Is Viewport node outputs true when geometry nodes is evaluated for the viewport. For the final render the node outputs false.

#### Outputs

##### Is Viewport

Data type: Boolean.

A booleran that indicates if the geometry nodes is evaluated for preview.

### Object Info

![Object Info](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/object-info.png)

The Object Info node retreives information from objects. And outputs it then.

#### Inputs

##### Object

Data type: Object.

Object to get the properties from.

##### As Instance

Data type: Boolean.

Output the whole object as one instance. This lets you instance object types that have no geometry.

#### Outputs

##### Transform

Data type: Matrix.

Transform matrix output.

##### Location

Data type: Vector.

Location of the object in world space.

##### Rotation

Data type: Rotation.

Rotation of the object in world space.

##### Scale

Data type: Vector.

Scale of the object in world space.

##### Geometry

Data type: Geometry.

Geometry of the object in world space with all its modifiers applied.

### Scene Time

![Scene Time](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/scene-time.png)

Outputs the current scene time in seconds or in frames.  
The Frame output is a float value to make subframe rendering for motion  
blur possible.

#### Outputs

##### Seconds

Data type: Float.

Output in seconds.

##### Frame

Data type: Float.

Output in Frames.

### Self Object

![Self Object](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/self-object.png)

Retreives the parent object of the geometry nodegroup.

#### Outputs

##### Self Object

Data type: Object.

The object that the geometry nodes modifier is on.

### Collection Children

![Collection Children](/docs2/images/editors/geometry-node-editor/header/add-menu-input-scene/collection-children.png)

Lists the objects and the collections that sit inside a collection, sorted by name. Use it to loop over everything in a collection, for example to instance every object it holds. With Recursive on, the node also looks inside the collections it finds.

#### Inputs

##### Collection

Data type: Collection.

The collection to look into.

##### Recursive

Data type: Boolean.

On: also include the children of child collections.

#### Outputs

##### Collections

Data type: Collection list.

The child collections.

##### Objects

Data type: Object list.

The child objects.

