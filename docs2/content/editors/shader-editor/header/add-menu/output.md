---
id: editors.shader-editor.header.add-menu.output
title: "Output"
section: editors
path:
  - "Editors"
  - "Shader Editor"
  - "Header"
  - "Add Menu"
  - "Output"
version: "5.3"
status: needs-review
icon: node
summary: "Output nodes."
order: 20
cta: "Nodes"
source:
  - "13.1.7 Editors - Shader Editor - Header - Add Menu - Output.odt"
replaces:
  - editors.shader-editor.header.add-menu-output
---
## Add menu - Output

The output section contains the different output nodes. The content is different for the sub modes Object, World and Line Style. And also for the different renderers.

![Add menu - Output](/docs2/images/editors/shader-editor/header/add-menu-output/add-menu-output.png)

![Add menu - Output](/docs2/images/editors/shader-editor/header/add-menu-output/add-menu-output-2.png)

![Add menu - Output](/docs2/images/editors/shader-editor/header/add-menu-output/add-menu-output-3.png)

![Add menu - Output](/docs2/images/editors/shader-editor/header/add-menu-output/add-menu-output-4.png)

### How to activate the Line Style Nodes

To make used of the line style nodes you need a grease pencil object. As a whole, or as a Line Art on a mesh geometry.

![How to activate the Line Style Nodes](/docs2/images/editors/shader-editor/header/add-menu-output/how-to-activate-the-line-style-nodes.png)

In the Render Properties activate Freestyle.

![How to activate the Line Style Nodes](/docs2/images/editors/shader-editor/header/add-menu-output/how-to-activate-the-line-style-nodes-2.png)

In the View Layer tab you will now find a Freestyle section. And a first active Freestyle Line Set that you now can use.

![How to activate the Line Style Nodes](/docs2/images/editors/shader-editor/header/add-menu-output/how-to-activate-the-line-style-nodes-3.png)

As a last step tick Use Nodes up right in the shader editor. This enables the freestyle nodes.

### AOV Output

![AOV Output](/docs2/images/editors/shader-editor/header/add-menu-output/aov-output.png)

Shader AOVs (Arbitrary Output Variables) provide custom render passes for arbitrary shader node components. As an artist this can be a good way to debug or tweak very fine details of a scene in post processing. To use shader AOVs create the pass in the Shader AOV panel then reference that pass with the AOV Output shading node. Shader AOVs can be added or removed in the Shader AOV panel.

> **Tip:** The AOV Output node can be used in Material and World shader nodes.

> **Note:** In EEVEE, light accumulation also works for AOV outputs. You can connect the result of a [Light Accumulation](shader.md#light-accumulation) node to an AOV Output, so the pass holds the lit result of your own per-light setup.

#### Inputs

##### Color

Data type: Color.

Output a color variable. As the name suggests, it can be used for a color, but also for a normal value.

##### Value

Data type: Float.

Output a single numerical value.

#### Properties

##### Name

The name of the render pass to assign the input value to. This property is the same Name that is specified in the Shader AOV panel.

### Material Output

![Material Output](/docs2/images/editors/shader-editor/header/add-menu-output/material-output.png)

The Material Output node is used to output surface material information to a surface object. It is what goes to the render engine then.

#### Inputs

##### Surface

Data type: Shader.

Shading for the surface of the object.

##### Volume

Data type: Shader.

Shading for the volume inside the object. The types of volume shaders are: Emission shader. Volume Absorption shader. Volume Scatter shader.

##### Displacement

Data type: Vector.

Used to create bump mapping or actual subdivided displacement.

##### Thickness

Data type: Float.

Used to give a geometry a thickness by shader.

#### Properties

##### Target

![Target](/docs2/images/editors/shader-editor/header/add-menu-output/target.png)

Choose which renderer the output should go to.

### Light Output

![Light Output](/docs2/images/editors/shader-editor/header/add-menu-output/light-output.png)

Cycles Only

Outputs light information to a light object.

#### Inputs

##### Surface

Data type: Shader.

The shading for the surface of the light object.

#### Properties

##### Target

![Target](/docs2/images/editors/shader-editor/header/add-menu-output/target-2.png)

What render engine to use. By default shaders are shared between Cycles and Eevee. By using multiple output nodes specialized shader setups can be created for each.

### World Output

![World Output](/docs2/images/editors/shader-editor/header/add-menu-output/world-output.png)

Shader type World. The World Output node is used to output light and color information to the scene’s World.

#### Inputs

##### Surface

Data type: Shader.

The appearance of the environment, usually preceded by a Background shader.

##### Volume

Data type: Shader.

Used to add volumetric effects to the world. See the shaders Volume Absorption and Volume Scatter for more information.

> **Note:** It is not possible to have an HDR and volumetric due to the fact that HDR’s are assumed to be an infinite distance from the camera.

#### Properties

##### Target

![Target](/docs2/images/editors/shader-editor/header/add-menu-output/target-2.png)

What render engine to use. By default shaders are shared between Cycles and Eevee. By using multiple output nodes specialized shader setups can be created for each.

### Line Style Output

![Line Style Output](/docs2/images/editors/shader-editor/header/add-menu-output/line-style-output.png)

Shader Type Line Style

#### Inputs

##### Color

Data type: Color.

The input color.

##### Color Fac

Data type: Float (factor).

The factor for the color.

##### Alpha

Data type: Float (factor).

Alpha channel information.

##### Alpha Fac

Data type: Float (factor).

The factor for the alpha channel.

#### Properties

##### Blending Mode

![Blending Mode](/docs2/images/editors/shader-editor/header/add-menu-output/blending-mode.png)

The blending mode between grease pencil and background.

##### Clamp

Clamp the result to the range between 0 and 1.
