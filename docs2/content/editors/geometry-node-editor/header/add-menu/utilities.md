---
id: editors.geometry-node-editor.header.add-menu.utilities
title: "Utilities"
section: editors
path:
  - "Editors"
  - "Geometry Node Editor"
  - "Header"
  - "Add Menu"
  - "Utilities"
version: "5.3"
status: needs-review
icon: node
summary: "Utilities nodes: Math, Text, Vector, Bundle, Closure, Field…."
order: 140
cta: "Nodes"
source:
  - "12.1.53 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities.odt"
  - "12.1.44 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities - Math.odt"
  - "12.1.45 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities - Text.odt"
  - "12.1.46 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities - Vector.odt"
  - "12.1.47 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities - Bundle.odt"
  - "12.1.48 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities - Closure.odt"
  - "12.1.49 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities - Field.odt"
  - "12.1.50 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities - Matrix.odt"
  - "12.1.51 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities - Rotation.odt"
  - "12.1.52 Editors - Geometry Nodes Editor - Header - Add Menu - Utilities - Deprecated.odt"
replaces:
  - editors.geometry-node-editor.header.add-menu-utilities
  - editors.geometry-node-editor.header.add-menu-utilities-math
  - editors.geometry-node-editor.header.add-menu-utilities-text
  - editors.geometry-node-editor.header.add-menu-utilities-vector
  - editors.geometry-node-editor.header.add-menu-utilities-bundle
  - editors.geometry-node-editor.header.add-menu-utilities-closure
  - editors.geometry-node-editor.header.add-menu-utilities-field
  - editors.geometry-node-editor.header.add-menu-utilities-matrix
  - editors.geometry-node-editor.header.add-menu-utilities-rotation
  - editors.geometry-node-editor.header.add-menu-utilities-deprecated
---
## Add menu - Utilities

![Add menu - Utilities](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/add-menu-utilities.png)

Utility nodes are mainly for mathematical operations with fields, values and elements.

### For Each Element

![For Each Element](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/for-each-element.png)

The For Each Element Node enables iterative operations on individual elements of a geometry. This node is ideal for tasks requiring unique processing for each element, such as creating distinct objects or attributes for every element: a face, vertex, or curve or other domain.

> **Note:** The For Each Element Node is best for creating detailed or complex geometry for every element of an input. For instance, you can use it to generate a unique tree for each curve or a distinct building on every face of a mesh.

However, it's less efficient for handling tiny elements, like individual strands of hair. Processing small parts separately can slow things down because Blender isn’t able to optimize the operation effectively. For projects with many elements, it's better to design your node setup to avoid working on very small pieces one at a time. In this case, it is best to run operations directly on field domains.

#### For Each Element Input

##### Inputs

###### Geometry

Data type: Geometry.

The input geometry whose elements will be processed individually. This can include meshes, curves, or other geometry types.

###### Selection

Data type: Boolean.

Specifies which subset of elements to process. This allows filtering based on boolean attributes or conditions per field – typically used as a true/false mask.

##### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/properties.png)

###### Element

Defines which element of which domain will be used.

The input geometry is divided into individual geometries, each corresponding to a single element. During each iteration, the node processes one of these single-element geometries.

> **Note:** However, this functionality does not apply to the Face Corner domain, as face corners are inherently tied to their parent face and cannot exist independently.

##### Outputs

###### Index

Data type: Integer.

Provides the Index integer of the current elements of the selected domain to be processed. The same index can come up more than once when the node goes over several geometry components.

###### Element

Data type: Geometry.

A geometry that contains only the element of the current iteration. Not available for the Face Corner domain. Splitting a large geometry into many small ones like this can be slow.

#### For Each Element Output

![For Each Element Output](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/for-each-element-output.png)

##### Inputs

The sockets of the Main Geometry list come first. They create attributes on the "main" output geometry (the first output). Each value calculated within the zone becomes part of the attribute at the corresponding index of this output. By default this list is empty. You add sockets to it in the Properties below.

###### Geometry

Data type: Geometry.

![Generated](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/generated.png)

This socket is in the Generated panel. It takes the geometry that is generated in the current iteration. The node joins it with the geometries from all other iterations.

The Generated inputs contain the individual geometry elements processed inside the zone. This includes any fields and attributes from different domains associated with these elements. You can add more sockets to the Generated panel, for example new attributes or fields for the generated elements.

##### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/properties-2.png)

###### Main Geometry

The main geometry sockets.

###### Generated Geometry

The generated geometry sockets from the zone.

###### Socket Type

![Socket Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/socket-type.png)

What input input and output socket type to evaluate from each iteration in the zone.

###### Inspection Index

Iteration index that is used by inspection features like the viewer node or socket inspection

##### Outputs

###### Geometry

Data type: Geometry.

The original input geometry with potentially new attributes that are output by the zone.

###### Geometry

Data type: Geometry.

This socket is in the Generated panel. It gives the result of joining the generated geometries from each iteration.

### Index Switch

![Index Switch](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/index-switch.png)

The Index Switch node is meant as a simpler version of the Menu Switch node. It doesn't allow naming items or displaying them in a dropdown, but still allows choosing between an arbitrary number of items, unlike the regular Switch node where you can just switch between two states.

#### Inputs

##### Index

Data type: Integer.

Which input to choose.

##### 0

Data type: follows the Data Type setting.

![0 , 1 ...](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/0-1.png)

The value that is used when Index is 0.

##### 1

Data type: follows the Data Type setting.

The value that is used when Index is 1.

The node has one input socket for each index. 0 and 1 are the default items. You can define more input sockets in the sidebar.

#### Properties

##### Data Type

![Data Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/data-type.png)

What input type to evaluate.

#### Outputs

##### Output

Data type: follows the Data Type setting.

The value of the input that Index chooses.

### Menu Switch

![Menu Switch](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/menu-switch.png)

The Menu Switch node selects and computes one input based on a user-defined menu. Only the selected input is computed.

Menu entries can be added, removed, renamed, and reordered. Renaming keeps existing input links.

The menu can be used in node groups and the nodes modifier UI. Connecting the menu to a Group Input node exposes it as a group input. A menu needs to be connected to a Menu Switch node to work. An unconnected menu is empty.

Connecting multiple Menu Switch nodes to the same output creates a conflict. To avoid this, a menu switch can be grouped. Multiple groups of the same type can connect to the same menu.

> **Note:** You cannot plug in the same value socket into the Menu selector. If you’d like to use the same value for various Menu Switches, group the Menu Switch into a Node Group and use the top-level switch override.

Top level grouped Menu Switches with the same inputs work:

![Menu Switch](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/menu-switch-3.png)

Same level Menu Switches with the same input cause a conflict:

![Menu Switch](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/menu-switch-2.png)

#### Inputs

##### Menu

Data type: Menu.

![Menu](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/menu.png)

Determines which of the input options will be selected and passed through as the default.

##### A

Data type: follows the Data Type setting.

The first menu item. It becomes the output value if the menu chooses it.

##### B

Data type: follows the Data Type setting.

The second menu item. It becomes the output value if the menu chooses it.

The node has one input socket for each menu item. A and B are the default items. You can define more input sockets in the sidebar Menu Switch panel.

> **Note:** You can add more menu switch options to the empty socket.

#### Properties

##### Data Type

![Data Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/data-type-2.png)

Determines the type of the data that is handled by the node.

##### Menu Items

![Menu Items](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/menu-items.png)

The sidebar Node tab lists the menu items. Select an item to edit it. The **Description** box under the list is a multi-line text box: press Enter to start a new line, and drag its lower right corner to make it taller. The description is shown as the tooltip of the menu entry.

#### Outputs

##### Output

Data type: follows the Data Type setting.

The value of the chosen menu item.

##### A

Data type: Boolean.

True if the menu chooses item A.

##### B

Data type: Boolean.

True if the menu chooses item B. There is one such output for each menu item.

### Random Value

![Random Value](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/random-value.png)

Generates a random value.

#### Inputs

##### Min

Data type: follows the Data Type setting.

The minimum value of the range. This input is only available for Float, Integer, and Vector types.

##### Max

Data type: follows the Data Type setting.

The maximum value of the range. This input is only available for Float, Integer, and Vector types.

##### Probability

Data type: Float (factor).

How likely the output is True. 0 means always False, 1 means always True. Only in Boolean mode.

##### ID

Data type: Integer.

An ID to drive the random number generator seed. By default, this input uses the same value as if the ID Node, which is the id attribute of the context geometry if it exists, and otherwise the index.

##### Seed

Data type: Integer.

The random seed for the random number generation.

#### Properties

##### Data Type

![Data Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/data-type-3.png)

What kind of random value to create. The items should be self explaining.

#### Outputs

##### Value

Data type: follows the Data Type setting.

The output value.

### Repeat

![Repeat](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/repeat.png)

When adding a repeat zone, two nodes are added with a “zone” set between them. The inputs connected to the *Repeat Input* node reads and gets data at the beginning of the loop before starting the looping - then the data is processed within the zone, here you can set any changes to the data to then repeat the execution again at the beginning of the chain for the next iteration of the loop. This chain of operations is repeated the specified number of times in the *Repeat Input* node.

In the example in the image above, we duplicate the cube, transform it with a rotation, then join it together again. We do this 8 times in a loop, creating a circular array.

> **Note:** It is not possible to set data outside the Repeat Zone, you can only get data from outside the Repeat Zone. Any data connected from the outside of the zone are constant throughout every iteration based on their value at the current frame. The result of the looping can only be accessed via the Repeat Output node.

#### Repeat Zone Input

The beginning of the iteration or loop.

##### Inputs

###### Iterations

Data type: Integer.

Number of repetitions or loops.

###### Geometry

Data type: Geometry.

Standard geometry input. It is the default item of the zone. You can add more items in the sidebar.

##### Outputs

###### Iteration

Data type: Integer.

The index of the current iteration. The count starts at zero.

###### Geometry

Data type: Geometry.

Standard geometry output.

#### Repeat Zone Output

The result and output of the iteration or loop. You can define custom attributes outputs here from the

##### Inputs

###### Geometry

Data type: Geometry.

Standard geometry output.

##### Outputs

###### Geometry

Data type: Geometry.

Standard geometry output.

### Switch

![Switch](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/switch.png)

Switch between two inputs values based on a boolean.

#### Inputs

##### Switch

Data type: Boolean.

The boolean switch.

##### False

Data type: follows the Input Type setting.

The input value used when the switch is off.

##### True

Data type: follows the Input Type setting.

The input value used when the switch is on.

#### Properties

##### Input Type

![Input Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/input-type.png)

What input type the values are, which defines what type to output then.

#### Outputs

##### Output

Data type: follows the Input Type setting.

The value of the input that the switch chooses.

### Implicit Conversion

![Implicit Conversion](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities/implicit-conversion.png)

Converts a value to a fixed type, using the same automatic conversion rules that sockets use when you connect different types. Use it to force a value to be, say, a Float or a Color before a node that cannot decide on its own. The title of the node changes with the chosen type, for example To Color.

#### Inputs

##### Value

Data type: follows the Data Type setting.

The value to convert.

#### Properties

##### Data Type

The type to convert to.

#### Outputs

##### Value

Data type: follows the Data Type setting.

The converted value.

# Math

## Add menu - Utilities - Math

![Add menu - Utilities - Math](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/add-menu-utilities-math.png)

Utility nodes are mainly for mathematical operations.

### Bit Math

![Bit Math](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/bit-math.png)

Performs a bit math operation between its inputs.

#### Inputs

The inputs that you see depend on the chosen operation.

##### A

Data type: Integer.

The first integer value.

##### B

Data type: Integer.

The second integer value. Only for the And, Or and Exclusive Or operations.

##### Shift

Data type: Integer.

How many bits to move the value of A. Only for the Shift and Rotate operations.

#### Properties

##### Operation

![Operation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/operation.png)

###### And

Returns a value where the bits of A and B are both set.

###### Or

Returns a value where the bits of either A or B are set.

###### Exclusive Or

Returns a value where only one bit of A and B is set.

###### Not

Returns the opposite bit value of A, in decimal it is equivalent of A = -A -1

###### Shift

Shifts the bit values of A by the specified Shift amount. Positive values shift left, negative values shift right.

###### Rotate

Rotates the bit values of A by the specified Shift amount. Positive values rotates left, negative values rotates right.

#### Outputs

##### Value

Data type: Integer.

The result of the bit operation.

### Boolean Math

![Boolean Math](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/boolean-math.png)

The Boolean Math node performs a basic logical operation between its inputs.

#### Inputs

##### Boolean

Data type: Boolean.

Two standard Boolean inputs.

#### Properties

##### Operation

![Operation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/operation-2.png)

###### And

True if both inputs are true.

###### Or

True if either or both inputs are true.

###### Not

True if both inputs are false.

###### Not And (NAND)

True when at least one input is false.

###### Nor (NOR)

True when both inputs are false.

###### Equal (XNOR)

True when both inputs are equal.

###### Not Equal (XOR)

True when both inputs are different.

###### Imply (IMPLY)

True unless the first input is true and the second is false.

###### Subtract (NIMPLY)

True when the first input is true and the second is false.

#### Outputs

##### Boolean

Data type: Boolean.

Standard Boolean output.

### Integer Math

![Integer Math](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/integer-math.png)

The Boolean Math node provides mathematical operations with integers.

#### Inputs

##### Value

Data type: Integer.

Two standard value inputs.

#### Properties

##### Functions

![Functions](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/functions.png)

The available mathematical functions to manipulate the input integers.

#### Outputs

##### Value

Data type: Integer.

The value output.

### Clamp

![Clamp](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/clamp.png)

Clamps a value between a minimum and a maximum.

#### Inputs

##### Value

Data type: Float.

The input value to be clamped.

##### Min

Data type: Float.

The minimum value.

##### Max

Data type: Float.

The maximum value.

#### Properties

##### Clamp Type

![Clamp Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/clamp-type.png)

###### Min Max

Clamp values using Min and Max values.

###### Range

Clamp values between Min and Max range.

#### Outputs

##### Result

Data type: Float.

The input value after clamping.

### Compare

![Compare](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/compare.png)

The Compare node takes two inputs and does a math comparison between them.

#### Inputs

##### A

Data type: follows the Input Type setting.

The first value to compare.

##### B

Data type: follows the Input Type setting.

The second value to compare.

##### C

Data type: Float.

The value to compare the dot product of A and B with. Only for the Vector input type in Dot Product mode.

##### Angle

Data type: Float (angle).

The largest angle between the directions of A and B that still counts as a match. Only for the Vector input type in Direction mode.

##### Epsilon

Data type: Float.

How much the values can differ and still count as equal. Only for the Equal and Not Equal operations with the Float, Vector and Color input types.

#### Properties

##### Input Type

![Input Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/input-type.png)

What kind of data to compare.

Besides numbers, vectors, colors and strings, the Compare node can check whether two **Objects** or two **Collections** are equal.

##### Operation

![Operation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/operation-3.png)

###### A is less than B

True if A is smaller than B.

###### A is lesser than or equal B

True if A is smaller or equal than B.

###### A is greater than B

True if A is bigger than B.

###### A is greater than or equal B

True if A is bigger or equal than B.

###### A is equal B

True if A and B are the same.

###### A is not equal B

True if A and B are different.

#### Outputs

##### Result

Data type: Boolean.

Standard Boolean output.

### Float Curve

![Float Curve](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/float-curve.png)

The Float Curve node maps an input float to a curve and outputs a float value. This curve can then be used for profiles for example.

#### Inputs

##### Factor

Data type: Float (factor).

How strong the input influences the output value.

##### Value

Data type: Float.

The input value that the curve maps.

#### Properties

##### Curve Field

##### Channel buttons

![Channel buttons](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/channel-buttons.png)

Clicking on one of the channels displays the curve for each.

C (Combined RGB), R (Red), G (Green), B (Blue).

##### Navigation elements

![Navigation elements](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/navigation-elements.png)

They are described from left to right.

###### Zoom in and out

The two buttons with the magnifying glass at it zooms in and out in the curve window.

###### Clipping Options

![Clipping Options](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/clipping-options.png)

Clipping options. Set up clipping for the stroke.

###### Tools

![Tools](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/tools.png)

Tools is a menu where you can find some curve related tools.

###### Reset View

Resets the curve windows zoom.

###### Extend horizontal

Extends the curve before the first curve point and behind the last curve point horizontally.

###### Extend extrapolated

Extends the curve before the first curve point and behind the last curve point extrapolated.

###### Reset Curve

Resets the curve to the initial shape.

##### Curve edit field

Create and tweak a Bezier curve that varies the input levels (X axis) to produce an output level (Y axis).

###### Selecting Points

![Selecting Points](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/selecting-points.png)

You can select curve points. This reveals two edit boxes for the x and y coordinate of this point.

Selected points can be moved around. Left click at them, hold the mouse button down and move them to a new location.

###### Adding Points

![Adding Points](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/adding-points.png)

You can add new curve points by simply left clicking at the curve. Move the mouse to position them where you need it.

###### Curve point settings

![Curve point settings](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/curve-point-settings.png)

When you have a point selected then you will reveal further settings at the bottom.

###### Vector Handle

Set handle type to Vector.

###### Auto Handle

Set handle type to Auto.

###### Auto Clamped Handle

Set handle type to Auto Clamped.

#### Outputs

##### Value

Data type: Float.

The output value.

### Float to Integer

![Float to Integer](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/float-to-integer.png)

Converts a floating point value into an integer value.

#### Inputs

##### Float

Data type: Float.

The input float value.

#### Properties

##### Rounding Mode

![Rounding Mode](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/rounding-mode.png)

How the float value should be converted.

#### Outputs

##### Integer

Data type: Integer.

The output integer value.

### Hash Value

![Hash Value](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/hash-value.png)

The hash value converts a value input into a hashed value.

Note that Hashes cannot be relied upon to be used as unique identifiers because they are not guaranteed to be unique. It can be used to generate somewhat stable randomness especially in cases where White Noise does not offer enough flexibility.

#### Inputs

##### Value

Data type: follows the Data Type setting.

The input value.

##### Seed

Data type: Integer.

A seed to randomize the value.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/properties.png)

##### Data Type

What data type to create.

#### Outputs

##### Hash

Data type: Integer.

The hash value output.

### Map Range

![Map Range](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/map-range.png)

This node converts (maps) an input value range into a destination range. By default, values outside the specified input range will be proportionally mapped as well. This node is similar to Map Value node but provides a more intuitive way to specify the desired output range.

#### Inputs

##### Value

Data type: Float.

Standard value input. Only in Float mode.

##### Vector

Data type: Vector.

The vector to map. Only in Vector mode.

##### From Min

Data type: follows the Data Type setting.

Start of the input value range.

##### From Max

Data type: follows the Data Type setting.

End of the input value range.

##### To Min

Data type: follows the Data Type setting.

Start of the destination range.

##### To Max

Data type: follows the Data Type setting.

End of the destination range.

##### Steps

Data type: follows the Data Type setting.

The number of steps between the start and the end of the range. Only with the Stepped Linear interpolation type.

#### Properties

##### Data Type

![Data Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/data-type.png)

The data type to calculate.

##### Interpolation Type

![Interpolation Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/interpolation-type.png)

How to interpolate the values between min and max.

##### Clamp

Clamps values to Min/Max of the destination range.

#### Outputs

##### Result

Data type: Float.

Standard value output. Only in Float mode.

##### Vector

Data type: Vector.

The mapped vector. Only in Vector mode.

### Math

![Math](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/math.png)

The Math Node performs math operations.

#### Inputs

The inputs of the node are dynamic. Some inputs are only available with certain operations. For example, the Addend input is only available in the Multiply Add operator.

##### Value

Data type: Float.

Input Value. Trigonometric functions read this value as radians.

##### Multiplier

Data type: Float.

Input Multiplier. The second input is named Multiplier in the Multiply Add operation.

##### Addend

Data type: Float.

Input Addend.

##### Base

Data type: Float.

Input Base.

##### Exponent

Data type: Float.

Input Exponent.

##### Threshold

Data type: Float.

Input Threshold. The second input is named Threshold in the Less Than and Greater Than operations.

##### Epsilon

Data type: Float.

Input Epsilon.

##### Distance

Data type: Float.

Input Distance.

##### Min

Data type: Float.

Input Minimum.

##### Max

Data type: Float.

Input Maximum.

##### Increment

Data type: Float.

Input Increment.

##### Scale

Data type: Float.

Input Scale.

##### Degrees

Data type: Float.

Input Degrees.

##### Radians

Data type: Float.

Input Radians.

#### Properties

##### Operation

![Operation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/operation-4.png)

The mathematical operator to be applied to the input values:

###### Functions

###### Add

The sum of the two values.

###### Subtract

The difference between the two values.

###### Multiply

The product of the two values.

###### Divide

The division of the first value by the second value.

###### Multiply Add

The sum of the product of the two values with Addend.

###### Power

The Base raised to the power of Exponent.

###### Logarithm

The log of the value with a Base as its base.

###### Square Root

The square root of the value.

###### Inverse Square Root

One divided by the square root of the value.

###### Absolute

The input value is read with without regard to its sign. This turns negative values into positive values.

###### Exponent

Raises Euler’s number to the power of the value.

###### Comparison

###### Minimum

Outputs the smallest of the input values.

###### Maximum

Outputs the largest of two input values.

###### Less Than

Outputs 1.0 if the first value is smaller than the second value. Otherwise the output is 0.0.

###### Greater Than

Outputs 1.0 if the first value is larger than the second value. Otherwise the output is 0.0.

###### Sign

Extracts the sign of the input value. All positive numbers will output 1.0. All negative numbers will output -1.0. And 0.0 will output 0.0.

###### Compare

Outputs 1.0 if the difference between the two input values is less than or equal to Epsilon.

###### Smooth Minimum

Smooth Minimum.

###### Smooth Maximum

Smooth Maximum.

##### Rounding

###### Round

Round the input value to the nearest integer.

###### Floor

Rounds the input value down to the nearest integer.

###### Ceil

Rounds the input value up to the nearest integer.

###### Truncate

Outputs the integer part of the value.

###### Fraction

Fraction.

###### Modulo

Outputs the remainder once the first value is divided by the second value.

###### Wrap

Outputs a value between Min and Max based on the absolute difference between the input value and the nearest integer multiple of Max less than the value.

###### Snap

Round the input value to down to the nearest integer multiple of Increment.

###### Ping-pong

The output value is moved between 0.0 and the Scale based on the input value.

##### Trigonometric

###### Sine

The Sine of the input value.

###### Cosine

The Cosine of the input value.

###### Tangent

The Tangent of the input value.

###### Arcsine

The Arcsine of the input value.

###### Arccosine

The Arccosine of the input value.

###### Arctangent

The Arctangent of the input value.

###### Arctan2

Outputs the Inverse Tangent of the first value divided by the second value measured in radians.

###### Hyperbolic Sine

The Hyperbolic Sine of the input value.

###### Hyperbolic Cosine

The Hyperbolic Cosine of the input value.

###### Hyperbolic Tangent

The Hyperbolic Tangent of the input value.

##### Conversion

###### To Radians

Converts the input from degrees to radians.

###### To Degrees

Converts the input from radians to degrees.

###### Clamp

Limits the output to the range (0.0 to 1.0). See Clamp.

#### Outputs

##### Value

Data type: Float.

Numerical value output.

### Mix

![Mix](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/mix.png)

Allows to mix values and vectors in various ways. The node has three different modes. Float, Vector and Color. This node covers the Float mode

#### Inputs

![Input](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/input.png)

##### Factor

Data type: Float (factor).

The mix factor. In Vector mode with the Non-Uniform factor mode, the factor is a Vector.

##### A

Data type: follows the Data Type setting.

Value A input.

##### B

Data type: follows the Data Type setting.

Value B input.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-math/properties-2.png)

##### Data Type

The data type to calculate.

#### Outputs

##### Result

Data type: follows the Data Type setting.

The output value or vector.

# Text

## Add menu - Utilities - Text

![Add menu - Utilities - Text](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/add-menu-utilities-text.png)

Text object related nodes.

### Format String

![Format String](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/format-string.png)

Insert Values into a string using a Python and path template compatible formatting syntax.

The syntax can be found here: [https://docs.python.org/3/library/string.html#format-string-syntax](https://docs.python.org/3/library/string.html#format-string-syntax)

#### Inputs

##### Format

Data type: String.

The format string, written in the Python syntax. For example, "Count: {}" replaces the {} with the first input value.

The value sockets that you add come after the Format socket. Their values are put into the format string.

#### Outputs

##### String

Data type: String.

The output string.

### Join Strings

![Join Strings](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/join-strings.png)

Allows you to join several string into a text string.

#### Inputs

##### Delimiter

Data type: String.

Add a delimiter character.

##### Strings

Data type: String.

The strings that you want to join into one text string.

#### Outputs

##### String

Data type: String.

The output string.

### Match String

![Match String](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/match-strings.png)

Allows you to compare strings to match conditions

#### Inputs

##### String

Data type: String.

The input string.

##### Operation

Data type: Menu.

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/properties.png)

What string condition to match.

##### Key

Data type: String.

The string to find in the input string.

#### Outputs

##### Result

Data type: Boolean.

The output strings that matches the condition.

### Replace String

![Replace String](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/replace-strings.png)

Find and replace strings inside of the input string.

#### Inputs

##### String

Data type: String.

The input string.

##### Find

Data type: String.

The string part that you want to replace.

##### Replace

Data type: String.

The string part that you use to replace the selected string part.

#### Outputs

##### String

Data type: String.

The strings that you want to join into one text string.

### Slice String

![Slice String](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/slice-string.png)

Allows you to extract a string from a substring at given position with given length.

#### Inputs

##### String

Data type: String.

The source string.

##### Position

Data type: Integer.

The start position of the sub string.

##### Length

Data type: Integer.

The length of the substring.

#### Outputs

##### String

Data type: String.

The output substring.

### Find in String

![Find in String](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/find-in-string.png)

Returns an integer of the total count of matching strings or the first integer position of a matching string

#### Inputs

##### String

Data type: String.

The string that you want to search in.

##### Search

Data type: String.

The string that would be matched in the string search.

##### Mode

Data type: Menu.

Where to start the search. From Start finds the first match. From End finds the last match.

#### Outputs

##### First Found

Data type: Integer.

Returns the integer position of the first character of the found string.

##### Count

Data type: Integer.

Returns how many times the search string is found.

### String Length

![String Length](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/string-length.png)

Gives back the number of characters in this string.

#### Inputs

##### String

Data type: String.

The string that you want to calculate.

#### Outputs

##### Length

Data type: Integer.

How many characters the string has.

### String to Curves

![String to Curves](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/string-to-curves.png)

Converts the letters of a text into curve objects.

#### Inputs

##### String

Data type: String.

The text string to convert.

##### Size

Data type: Float (distance).

Size of the string.

##### Font

Data type: Font.

![Font property](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/font-property.png)

The font to use for the text.

![Font browser](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/font-browser.png)

The font browser shows a list of the loaded fonts.

The font picker has these parts:

- **Font Edit Box**: The active font.
- **Number of Users**: The number of users for this font.
- **Fake User**: Keep this font in the .blend file even when it has no users. The default font is special in this regards. It will not vanish when you close the file, even when it has no fake user assigned.
- **Open Font**: Load a system font.
- **Remove**: Removes the active font. The default font is special in this regards. You cannot delete it.

##### Alignment

###### Align X

Data type: Menu.

How to align the text horizontally.

###### Align Y

Data type: Menu.

![Align Y](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/align-y.png)

How to align the text vertically.

###### Pivot Point

Data type: Menu.

![Pivot Point](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/pivot-point.png)

What point of the string to use as the pivot point. Each character instance rotates around this point.

##### Spacing

###### Character Spacing

Data type: Float.

The character spacing of the string.

###### Word Spacing

Data type: Float.

The word spacing of the string.

###### Line Spacing

Data type: Float.

The line spacing of the string.

##### Text Box

###### Overflow

Data type: Menu.

![Overflow](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/overflow.png)

The overflow method for the text.

![Overflow](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/overflow-2.png)

###### Text Box Width

Data type: Float (distance).

The width of the text box. 0 means no limit.

###### Text Box Height

Data type: Float (distance).

The height of the text box. Only for the Scale To Fit and Truncate overflow modes.

#### Outputs

##### Curve Instances

Data type: Geometry.

The curves output.

##### Remainder

Data type: String.

The part of the text that does not fit into the text box. Only for the Truncate overflow mode.

##### Line

Data type: Integer.

Outputs the line number of the character.

##### Word

Data type: Integer.

Outputs the word number of the character.

##### Pivot Point

Data type: Vector.

Outputs the selected pivot point position per character.

### String to Value

![String to Value](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/string-to-value.png)

Converts a **string input** (e.g. *"3.14"* or *"42"*) into a **numeric value** that can be used in fields, modifiers, or procedural logic. It also outputs the **length** of the string for additional control or validation.

#### Inputs

##### String

Data type: String.

The input string.

##### Base

Data type: Integer.

The number base of the input string, for example 2 for binary or 16 for hexadecimal. Only in Integer mode.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/properties-2.png)

##### Data Type

Specifies the target data type for conversion

#### Outputs

##### Value

Data type: follows the Data Type setting.

The output value.

##### Length

Data type: Integer.

The number of characters in the input string as an Integer.

### Value to String

![Value to String](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/value-to-string.png)

Converts a value to a string.

#### Inputs

##### Value

Data type: follows the Data Type setting.

The input value.

##### Decimals

Data type: Integer.

How many decimals the value has. Only in Float mode.

##### Base

Data type: Integer.

The number base of the output string, for example 2 for binary or 16 for hexadecimal. Only in Integer mode.

##### Padding

Data type: Integer.

The minimum number of characters in the output. A shorter result gets zeros at the front. Only in Integer mode.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/properties-2.png)

##### Data Type

Specifies the target data type for conversion

#### Outputs

##### String

Data type: String.

The output string.

### Special Characters

![Special Characters](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/special-character.png)

Adds special characters to the text string.

#### Outputs

##### Line Break

Data type: String.

Adds a Line Break to the text string.

##### Tab

Data type: String.

Adds a tab to the text string.

### Split String

![Split String](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/split-string.png)

Cuts a string into pieces and gives them as a list. Use it to take apart a path or a tag list such as `red,green,blue`. The node cuts the string at every place the separator appears.

#### Inputs

##### String

Data type: String.

The string to cut.

##### Separator

Data type: String.

The characters to cut at. They are not kept in the pieces.

#### Outputs

##### List

Data type: String list.

The pieces, in the order they appear in the string.

### Trim String

![Trim String](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-text/trim-string.png)

Removes characters from the start and the end of a string. Use it to clean up a name that has spaces around it or a prefix you do not want. The node walks in from each end and drops characters as long as they are in the list.

#### Inputs

##### String

Data type: String.

The string to clean.

##### Characters

Data type: String.

The characters to remove.

##### Whitespace

Data type: Boolean.

Also remove spaces, tabs and line breaks.

##### Limit

###### Start

Data type: Boolean.

Trim the beginning of the string.

###### End

Data type: Boolean.

Trim the end of the string.

#### Outputs

##### String

Data type: String.

The trimmed string.

# Vector

## Add menu - Vector

![Add menu - Vector](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/add-menu-vector.png)

Vector nodes are for calculating vector operations.

### Combine XYZ

![Combine XYZ](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/combine-xyz.png)

The Combine XYZ Node combines a vector from its individual components.

#### Inputs

##### X

Data type: Float.

The X value.

##### Y

Data type: Float.

The Y value.

##### Z

Data type: Float.

The Z value.

#### Outputs

##### Vector

Data type: Vector.

The combined vector.

### Map Range

![Map Range](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/map-range.png)

Remap a value from a range to a target range.

#### Inputs

##### Vector

Data type: Vector.

The vector to map.

##### From Min

Data type: follows the Data Type setting.

Vector 3 from the minimum input.

##### From Max

Data type: follows the Data Type setting.

Vector 3 from the maximum input.

##### To Min

Data type: follows the Data Type setting.

Vector 3 to the minimum input.

##### To Max

Data type: follows the Data Type setting.

Vector 3 to the maximum input.

##### Steps

Data type: follows the Data Type setting.

The number of steps between the start and the end of the range. Only with the Stepped Linear interpolation type.

#### Properties

##### Data Type

![Data Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/data-type.png)

What data to calculate.

##### Interpolation Type

![Interpolation Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/interpolation-type.png)

The interpolation method for the operation.

##### Clamp

Clamp the result to the target range of To Min - To Max.

#### Outputs

##### Vector

Data type: Vector.

The output vector.

### Mix Vector

![Mix Vector](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/mix-vector.png)

Allows to mix values and vectors in various ways. The node has three different modes. Float, Vector and Color. This here is the node in Vector mode.

#### Inputs

##### Factor

Data type: Float (factor).

![Factor](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/factor.png)

![Factor](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/factor-2.png)

The mix factor. With mode Uniform it is a single value. With mode Non Uniform it is a vector.

##### A

Data type: Vector.

![A](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/a.png)

Vector A input.

##### B

Data type: Vector.

Vector B input.

#### Properties

##### Data Type

![Data Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/data-type-2.png)

Which mode to use. We cover here the Vector mode.

##### Factor Mode

![Factor Mode](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/factor-mode.png)

Use a single value or a vector for the factor.

#### Outputs

##### Result

Data type: Vector.

The output value or vector.

### Separate XYZ

![Separate XYZ](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/separate-xyz.png)

The Separate XYZ Node splits a vector into its individual components.

#### Inputs

##### Vector

Data type: Vector.

The Input vector.

#### Outputs

##### X

Data type: Float.

The X value of the vector.

##### Y

Data type: Float.

The Y value of the vector.

##### Z

Data type: Float.

The Z value of the vector.

### Radial Tiling

![Radial Tiling](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/radial-tiling.png)

The Radial Tiling node transforms a coordinate system for radial tiling. It splits the space around the center into angular segments.

#### Inputs

##### Vector

Data type: Vector (2d).

The input texture coordinates.

##### Sides

Data type: Float.

Number of angular segments for tiling.

##### Roundness

Data type: Float (factor).

Roundness of the segments coordinate systems.

#### Properties

##### Normalize

Stretch the textures to fit into each angular segment.

#### Outputs

##### Segment Coordinates

Data type: Vector.

The segment coordinates for texture mapping.

##### Segment ID

Data type: Float.

Unique ID for every segment.

##### Segment Width

Data type: Float.

The width of every segment.

##### Segment Rotation

Data type: Float.

The rotation of every segment.

### Vector Curves

![Vector Curves](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/vector-curves.png)

The Vector Curves node maps an input vector components to a curve.

#### Inputs

##### Factor

Data type: Float (factor).

How strong the node influences the output vector.

##### Vector

Data type: Vector.

Standard vector input.

#### Properties

##### Channel

##### X Y Z

![X Y Z](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/x-y-z.png)

X, Y, Z Channel buttons. Clicking on one of the channels displays the curve for each.

##### Curve edit field

Create and tweak a Bezier curve that varies the input levels (X axis) to produce an output level (Y axis).

##### Selecting Points

![Selecting Points](/docs2/images/editors/geometry-node-editor/header/add-menu-color/selecting-points.png)

You can select curve points. This reveals two edit boxes for the x and y coordinate of this point.

Selected points can be moved around. Left click at them, hold the mouse button down and move them to a new location.

![Selecting Points](/docs2/images/editors/geometry-node-editor/header/add-menu-color/adding-points.png)

##### Adding Points

> This setting uses the **curve widget**: click to add points, drag to move them. See **[Curve Widget](../../../../interface/properties.md#curve-widget)** in the Interface chapter.

##### Navigation elements

![Navigation elements](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/navigation-elements.png)

The navigation elements at the top are described from left to right.

###### Zoom in and out

The two buttons with the magnifying glass at it zooms in and out in the curve window.

##### Clipping

![Clipping](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/clipping.png)

Clipping options. Set up clipping for the stroke.

##### Tools

![Tools](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/tools.png)

Tools is a menu where you can find some curve related tools.

###### Reset View

Resets the curve windows zoom.

###### Extend horizontal

Extends the curve before the first curve point and behind the last curve point horizontally.

###### Extend extrapolated

Extends the curve before the first curve point and behind the last curve point extrapolated.

###### Reset Curve

Resets the curve to the initial shape.

###### Vector Handle

![Vector Handle](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/vector-handle.png)

Set handle type to Vector.

###### Auto Handle

Set handle type to Auto.

###### Auto Clamped Handle

Set handle type to Auto Clamped.

###### X Y values

The x and y values of the selected curve point.

###### Delete Points

Deletes selected curve points.

#### Outputs

##### Vector

Data type: Vector.

Standard vector output.

### Vector Math

![Vector Math](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/vector-math.png)

The Vector Math node performs the selected math operation on the input vectors.

#### Inputs

The inputs of the node are dynamic. Some inputs are only available in certain operations. For instance, the Scale input is only available in the Scale operator.

##### Vector

Data type: Vector.

Input vector A. It is named Base in the Power operation.

##### Vector

Data type: Vector.

Input vector B. Its name changes with the operation: Exponent, Multiplier, Incident, Max or Increment.

##### Vector

Data type: Vector.

The third input vector. Only for the Multiply Add, Faceforward and Wrap operations, where it is named Addend, Reference or Min.

##### Scale

Data type: Float.

Input Scale. It is named IOR in the Refract operation.

#### Properties

##### Operation

![Operation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/operation.png)

The vector math operator to be applied on the input vectors.

#### Outputs

The output of the node is dynamic. It is either a vector or a scalar depending on the operator. For instance, the Length operator have a scalar output while the Add operator have a vector output.

##### Vector

Data type: Vector.

Output vector.

##### Value

Data type: Float.

Output value.

### Vector Rotate

![Vector Rotate](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/vector-rotate.png)

The Vector Rotate node allows rotations by a vector.

#### Inputs

The inputs of the node are dynamic. Some inputs are only available in certain operations. For instance, the Angle input is just available with the Axis Angle type.

##### Vector

Data type: Vector.

Input vector.

##### Center

Data type: Vector.

The point to rotate around.

##### Axis

Data type: Vector.

The axis to rotate around. Only with the Axis Angle type.

##### Angle

Data type: Float (angle).

Input Angle. Not used with the Euler type.

##### Rotation

Data type: Vector (euler).

The rotation as Euler angles. Only with the Euler type.

#### Properties

##### Type

![Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-vector/type.png)

The rotation type.

#### Outputs

##### Vector

Data type: Vector.

The Output vector.

# Bundle

## Add menu - Bundle

![Add menu - Bundle](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/add-menu-bundle.png)

**Bundles** are like packed containers—they let you group multiple values (like vectors, floats, booleans) into a single wire. Think of them as a way to **package data** together and pass it around cleanly.

> **Note:** The nodes that store a bundle on a geometry and read it back are in the Geometry menu: [Get Geometry Bundle](geometry.md#get-geometry-bundle) in **Read** and [Set Geometry Bundle](geometry.md#set-geometry-bundle) in **Write**.

### Combine Bundle

![Combine Bundle](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/combine-bundle.png)

This node takes multiple inputs and wraps them into a single bundle.

#### Inputs

![Sockets](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/sockets.png)

The inputs are dynamic. The node starts with one empty socket. Connect a link to it to add a new input socket of that type. Each input becomes one item in the bundle.

These could represent attributes, geometry sets, values, vectors, or grouped attributes depending on context.

#### Outputs

##### Bundle

Data type: Bundle.

Standard bundle socket with a unified bundle containing all input elements. Use this to pass the packaged sockets to a Separate Bundle node for later user down the node tree lines.

### Join Bundle

![Join Bundle](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/join-bundle.png)

Merges two or more *Bundle* inputs into a single output bundle.

![Join Bundle](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/join-bundle-2.png)

This enables modular data structuring, reuse, and override logic in procedural workflows—similar to combining structs in programming.

#### Inputs

##### Bundle

Data type: Bundle.

**Bundle 1, Bundle 2, …** Accepts multiple bundles created via the **Combine Bundle** node.   Each bundle may contain different types of data (e.g. Float, Vector, String, Color)

#### Outputs

##### Bundle

Data type: Bundle.

Standard bundle socket with a unified bundle containing all input elements. Use this to pass the packaged sockets to a Separate Bundle node for later user down the node tree lines.

### Separate Bundle

![Separate Bundle](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/separate-bundle.png)

This node unpacks a bundle back into its individual components.

![Separate Bundle](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/separate-bundle-2.png)

#### Inputs

##### Bundle

Data type: Bundle.

Standard bundle socket with a unified bundle containing all input elements from a Combine Bundle node.

#### Outputs

The outputs are dynamic. The node starts with one empty socket. Each output gives one item of the incoming bundle. Outputs one or more bundle-compatible data streams. These could represent attributes, geometry sets, vales, vectors, or grouped attributes depending on context.

### Get Bundle Item

![Get Bundle Item](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/get-bundle-item.png)

Reads one value out of a bundle by its path. Use it when a bundle arrives from outside and you want a single value without taking the whole bundle apart. The path is the name of the item, and the data type tells the node what kind of value to expect.

#### Inputs

##### Bundle

Data type: Bundle.

The bundle to read from.

##### Path

Data type: String.

The name of the item to read.

##### Remove

Data type: Boolean.

On: the item is taken out of the bundle.

#### Properties

##### Socket Type

The type of the item. Pick the type that matches what you put in or read out.

#### Outputs

##### Bundle

Data type: Bundle.

The bundle. Without the item if Remove is on.

##### Item

Data type: follows the Socket Type setting.

The value found at that path.

##### Exists

Data type: Boolean.

True when the bundle has an item at that path.

### Get Nested Bundle Paths

![Get Nested Bundle Paths](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/get-nested-bundle-paths.png)

Lists where things are stored inside a bundle that has other bundles in it. Each path is a string, with the names of the nested bundles and the item joined by `/`. Use it to find items without knowing their names in advance.

A nested bundle that has a Type item is handled as one item. The node does not look inside it.

#### Inputs

##### Bundle

Data type: Bundle.

The bundle to search.

##### Mode

Data type: Menu.

Chooses which paths are listed.

**All** lists the path of every item.

**Bundle Type** lists the paths of nested bundles whose Type matches the Bundle Type input.

**Data Type** lists the paths of items that have the chosen Data Type.

##### Pattern Mode

Data type: Menu.

Only used in Bundle Type mode. Chooses how the Bundle Type input is compared with the Type of each nested bundle.

**Exact** matches only the same text.

**Wildcard** allows one `*` in the text, which stands for any characters. If you use more than one `*`, the node shows an error.

##### Bundle Type

Data type: String.

Only used in Bundle Type mode. The type to look for. If it is empty, no paths are listed.

##### Data Type

Data type: Menu.

Only used in Data Type mode. Items with this data type are listed.

#### Outputs

##### Paths

Data type: String list.

A list of strings, one path per item found, sorted alphabetically. If no bundle is connected, the list is empty.

### Store Bundle Item

![Store Bundle Item](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/store-bundle-item.png)

Writes one value into a bundle under a path. Use it to add a value to a bundle that already exists, without building the bundle again from scratch. If an item with that path is already there, the new value takes its place.

#### Inputs

##### Bundle

Data type: Bundle.

The bundle to add to.

##### Path

Data type: String.

The name to store the value under.

##### Item

Data type: follows the Socket Type setting.

The value to store.

#### Properties

##### Socket Type

The type of the item. Pick the type that matches what you put in or read out.

#### Outputs

##### Bundle

Data type: Bundle.

The bundle with the new item.

### Typed Bundle

![Typed Bundle](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-bundle/typed-bundle.png)

Adds a Combine Bundle node that already has a String item named Type. The Type tells other nodes what kind of bundle this is, for example when you look for bundles with Get Nested Bundle Paths.

Click the Type field of the new node and pick a type from the list, or type your own name. When you pick a known type, the node adds the items that type needs.

# Closure

## Add menu - Closure

![Add menu - Closure](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-closure/add-menu-closure.png)

**Closures** allow you to pass custom logic into node groups—like injecting a mini-function or behavior block. They’re ideal for creating reusable, pluggable systems where the user can define part of the logic externally.

### Closure Zone

![Closure Zone](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-closure/closure-zone.png)

The closure function to be executed.

#### Purpose

Defines logic that will be injected into a node group or node tree. Think of it as a sandbox where the user builds a mini-node tree that gets executed when the closure is evaluated during the execution of another node tree.

A Closure encapsulates the logic defined in the Closure Zone. This output is typically connected to an Evaluate Closure node inside a node group or injected into another node tree.

Use Cases:

- Custom deformation logic injected into a reusable node group.
- Procedural scattering patterns defined externally.
- Field-based attribute manipulation with user-defined formulas.
- Behavior overrides for geometry processing pipelines.

#### Behavior

![Behavior](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-closure/behavior.png)

The Closure Node creates a **Closure Zone**—a subgraph where the logic is built using the declared inputs. This zone behaves like a function.

- **Closure Inputs** appear as sockets at the top of the zone. Data from outside the zone can also be referenced.
- Outputs are defined using Closure output nodes.

&lt;!-- --&gt;

- The logic inside is **encapsulated** and only runs when evaluated externally.

How It Works (Conceptually)

1. **Authoring**: You define a Closure Zone with custom logic (e.g., a tree scattering pattern).
2. **Packaging**: The Closure node wraps that logic into a closure line.
3. **Injection**: Inside a node group or elsewhere in a node tree, the Evaluate Closure node pulls in that logic and runs it with the provided inputs.
4. **Modularity**: You can swap closures to change behavior without modifying the node tree or nodegroup itself.

When the node group containing an Evaluate Closure node runs, it pulls in the logic from the Closure Zone and executes it in place. The zone is not executed immediately—it’s stored as a callable block.

#### Requirements

Input and output names in the Closure Zone must match those expected by the Evaluate Closure node.

Can include any Geometry Nodes logic, including fields, math, distribution patterns, etc.

#### Inputs

The Closure Output node has one input socket for each output item of the closure. The items are dynamic. You add them in the Properties below or by connecting a link to the empty socket.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-closure/properties.png)

These panel defines the **parameters** that the closure will pass when evaluated. Each item becomes a socket in the Closure Zone.

You can access these properties in the sidebar to the right in the Node tab.

##### Sync Button

Updates the sockets to what is actually used from a Closure Zone, meaning the input/output sockets update to what is evaluated in the logic of the closure automatically. Useful to not do this manually.

##### Input Items

Parametersofvalues passed into the Closure logic (e.g., geometry, fields, values) for user customizability.

##### Output Items

Whatever parameters the Closure logic returns—could be geometry, fields, instances, values, etc

##### Common Properties

###### Add / Remove / Reorder Controls

**+ (Add)**: Creates a new input socket. **– (Remove)**: Deletes the selected input. **↑ / ↓ (Reorder)**: Adjusts the order of inputs for visual clarity and UX consistency.

###### Name

Identifier for the input. Must match the name used in Evaluate Closure.

###### Socket Type

Data type of the input (e.g., Float, Vector, Boolean, Geometry, Field).

###### Structure Type

Defines how the input is treated: *Auto, Dynamic, Field, Grid, List*, or *Single*.

#### Outputs

##### Closure

Data type: Closure.

The closure that the zone defines. Connect it to an Evaluate Closure node to run the logic.

### Evaluate Closure

![Evaluate Closure](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-closure/evaluate-closure.png)

This node **calls** the logic stored in the Closure object.

It **passes in** the provided parameters and **returns** the result of the closure’s internal node tree. Execution is **deferred**—the logic only runs when this node is evaluated in the context of the node group.

#### Inputs

##### Closure

Data type: Closure.

A Closure socket input created by a Closure zone. This contains the logic to be executed from that Closure zone.

The other inputs are dynamic. They are the named input items from the Properties below, and they must match the parameters that the Closure Zone expects.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-closure/properties-2.png)

This panel defines the **parameters** that the closure will accept when evaluated. Each item becomes a socket in the Closure Zone.

You can access these properties in the sidebar to the right in the Node tab.

##### Sync Button

Updates the sockets to what is actually used from a Closure Zone, meaning the input/output sockets update to what is evaluated in the logic of the closure automatically. Useful to not do this manually.

##### Add / Remove / Reorder Controls

###### + (Add)

Creates a new input socket. **– (Remove)**: Deletes the selected input. **↑ / ↓ (Reorder)**: Adjusts the order of inputs for visual clarity and UX consistency.

##### Name

Identifier for the input. Must match the name used in Evaluate Closure.

##### Socket Type

Data type of the input (e.g., Float, Vector, Boolean, Geometry, Field).

##### Structure Type

Defines how the input is treated: *Auto, Dynamic, Field, Grid, List*, or *Single*.

#### Outputs

The outputs are dynamic. They are the named output items from the Properties above. They give the results of the closure logic.

# Field

## Add menu - Utilities - Field

![Add menu - Utilities - Field](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/add-menu-utilities-field.png)

Field nodes.

### Accumulate Field

![Accumulate Field](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/accumulate-field.png)

Creates a running total of a given Vector, Float, or Int field.

#### Inputs

##### Value

Data type: follows the Data Type setting.

The field to be accumulated.

##### Group ID

Data type: Integer.

The values of this input are used to aggregate the input into separate 'bins', creating multiple accumulations.

#### Properties

##### Data Type

![Data Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/data-type.png)

What data type to work with.

![Data Type](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/data-type-2.png)

Domain

From which domain to use the data.

#### Outputs

##### Leading

Data type: follows the Data Type setting.

Returns the running total of the values in each group, starting at the first value.

##### Trailing

Data type: follows the Data Type setting.

Returns the running total of the values in each group, starting at zero.

##### Total

Data type: follows the Data Type setting.

Returns the total accumulation at all positions of the field.

### Cluster by Distance

![Cluster by Distance](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/cluster-by-distance.png)

Sorts elements into groups by how close together they are. Every group gets a number, the Cluster ID, and all elements in one group share it. Use it to find points that belong to the same blob, to give each pile of scattered points its own random color, or to feed Merge Points so that near points are merged into one. Elements within the Distance of each other end up in the same cluster, and a cluster can grow as a chain from one element to the next.

#### Inputs

##### Selection

Data type: Boolean.

Which elements are put into clusters.

##### Group ID

Data type: Integer.

Elements only join a cluster with others that have the same Group ID. Use it to keep different kinds of elements apart, for example points of different layers.

##### Position

Data type: Vector.

The position used to measure the distance. It is usually the Position node, but you can use any vector.

##### Distance

Data type: Float (distance).

Elements closer than this value belong to the same cluster.

#### Outputs

##### Cluster ID

Data type: Integer.

The number of the cluster. The number is the index of the first element of the cluster, so the first element of a cluster has its own index as ID.

#### How to use

Take five points at x = 0, 0.0005, 0.002, 1 and 1.0005, and set Distance to 0.001. The Cluster ID is 0, 0, 2, 3, 3. The first two points are close enough to share a cluster, the third is too far away and is alone, and the last two form a second cluster. Store the Cluster ID with Store Named Attribute to look at it in the spreadsheet.

### Evaluate at Index

![Evaluate at Index](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/evaluate-at-index.png)

This node allows accessing data of other elements in the context geometry.  
It is similar to the Transfer Attribute node in Index mode. The main difference  
is that this node does not require a geometry input, because the context  
is used.

#### Inputs

##### Value

Data type: follows the Data Type setting.

Input Value.

##### Index

Data type: Integer.

Input Index.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/properties.png)

##### Data Type

What data type to calculate.

##### Domain

![Domain](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/domain.png)

What geometry to calculate.

#### Outputs

##### Value

Data type: follows the Data Type setting.

The output value.

### Evaluate on Domain

![Evaluate on Domain](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/evaluate-on-domain.png)

This node evaluates an existing field on a separate domain in a larger field context - an alternative to the Capture Attribute node. This nodes gets the field type of an existing field from the input socket and interpolates the field type as an array in the output socket.

#### Inputs

##### Value

Data type: follows the Data Type setting.

The input value to get the field.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/properties.png)

##### Data Type

Select the Data Type - which can be float, integer, vector, color and boolean.

##### Domain

![Domain](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/domain-2.png)

The domain the Field evaluates. This gets and filters the field type. The domain can be point, edge, face, face corner, spline or instance.

#### Outputs

##### Value

Data type: follows the Data Type setting.

The output value.

### Field Average

![Field Average](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/field-average.png)

Calculate the mean and median of a given field.

#### Inputs

##### Value

Data type: follows the Data Type setting.

The input value to get the field.

##### Group ID

Data type: Integer.

The input Group ID to get the field.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/properties-2.png)

##### Data Type

Select the Data Type - which can be float, integer, vector, color and boolean.

##### Domain

![Domain](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/domain-3.png)

The domain the Field evaluates. This gets and filters the field type. The domain can be point, edge, face, face corner, spline or instance.

#### Outputs

##### Mean

Data type: follows the Data Type setting.

The Mean output value.

##### Median

Data type: follows the Data Type setting.

The Median output value.

### Field Min & Max

![Field Min & Max](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/field-min-and-max.png)

Calculate the minimum and maximum of a given field.

#### Inputs

##### Value

Data type: follows the Data Type setting.

The input value to get the field.

##### Group ID

Data type: Integer.

The input Group ID to get the field.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/properties-2.png)

##### Data Type

Select the Data Type - which can be float, integer, vector, color and boolean.

##### Domain

![Domain](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/domain-3.png)

The domain the Field evaluates. This gets and filters the field type. The domain can be point, edge, face, face corner, spline or instance.

#### Outputs

##### Min

Data type: follows the Data Type setting.

The Min output value.

##### Max

Data type: follows the Data Type setting.

The Max output value.

### Field Variance

![Field Variance](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/field-variance.png)

Calculate the standard derivation and variance of a given field.

#### Inputs

##### Value

Data type: follows the Data Type setting.

The input value to get the field.

##### Group ID

Data type: Integer.

The input Group ID to get the field.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/properties-2.png)

##### Data Type

Select the Data Type - which can be float, integer, vector, color and boolean.

##### Domain

![Domain](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-field/domain-3.png)

The domain the Field evaluates. This gets and filters the field type. The domain can be point, edge, face, face corner, spline or instance.

#### Outputs

##### Standard Deviation

Data type: follows the Data Type setting.

The standard deviation of the values in each group.

##### Variance

Data type: follows the Data Type setting.

The variance of the values in each group.

# Lists

## Add menu - Utilities - Lists

![Add menu - Utilities - Lists](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-lists/add-menu-utilities-lists.png)

A list holds many values of one type in a fixed order. Lists are new in Geometry Nodes: they let you build, filter and read many values without making a geometry for them.

### Field to List

![Field to List](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-lists/field-to-list.png)

Runs a field a set number of times and keeps every result in a list. Use it to turn a per-item calculation, such as a random value or a position, into a list you can read from later. The node evaluates the field once for each index, from 0 up to Count minus one, and stores the answers in order.

#### Inputs

##### Count

Data type: Integer.

How many items the list holds.

The other inputs are dynamic. The empty socket adds a value to build. Connect a field to it. Each value you add gets its own list on the output side.

#### Outputs

The outputs are dynamic. There is one list output per value you added, with the same name. The first item is at position 0.

### Get List Item

![Get List Item](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-lists/get-list-item.png)

Reads one value out of a list by its position. Use it to pick, for example, the third name out of a list of strings. Positions are counted from 0, so the first item is at index 0.

#### Inputs

##### List

Data type: a list. The type of its values follows the Socket Type setting.

The list to read from.

##### Index

Data type: Integer.

The position of the item to read.

#### Properties

##### Socket Type

The type of the values in the list. Pick the type that matches what you put in or read out.

#### Outputs

##### Value

Data type: follows the Socket Type setting.

The item found at that position.

### List Length

![List Length](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-lists/list-length.png)

Counts how many items a list holds. Use it to know how many times to repeat something, or to check that a list is not empty before you read from it.

#### Inputs

##### List

Data type: a list. The type of its values follows the Data Type setting.

The list to count.

#### Properties

##### Data Type

The type of the values in the list. Pick the type that matches what you put in or read out.

#### Outputs

##### Length

Data type: Integer.

The number of items.

### Filter List

![Filter List](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-lists/filter-list.png)

Removes items from a list. Each item has a true or false selection, and the node sorts the list into the items you keep and the items you drop. Use it to keep only the names that match a test, or only the objects above a certain height.

#### Inputs

##### List

Data type: a list. The type of its values follows the Socket Type setting.

The list to filter.

##### Selection

Data type: Boolean.

One true or false value per item. True means the item is selected.

#### Properties

##### Socket Type

The type of the values in the list. Pick the type that matches what you put in or read out.

#### Outputs

##### Selection

Data type: a list. The type of its values follows the Socket Type setting.

The items whose selection is true.

##### Inverted

Data type: a list. The type of its values follows the Socket Type setting.

The items whose selection is false.

# Sound

## Add menu - Utilities - Sound

![Add menu - Utilities - Sound](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-sound/add-menu-utilities-sound.png)

Nodes that read sound.

### Sample Sound Frequencies

![Sample Sound Frequencies](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-sound/sample-sound-frequencies.png)

Reads how loud a sound is, in a range of frequencies, at a moment in time. Use it to make geometry react to music: scale things with the bass, spawn points on a snare. The node cuts a short window out of the sound at the given time and measures the strength between the Low and High frequencies.

#### Inputs

##### Sound

Data type: Sound.

The sound to read. Use the folder button to open an audio file.

##### Time

Data type: Float (time).

The moment of the sound to read, in seconds. Connect the Scene Time node to follow the animation.

##### All Channels

Data type: Boolean.

On: the channels of the sound are combined. Off: only the channel set below is read.

##### Channel

Data type: Integer.

The channel to read when All Channels is off.

##### Low

Data type: Float (frequency).

The lowest frequency of the range, in Hz.

##### High

Data type: Float (frequency).

The highest frequency of the range, in Hz.

##### FFT

###### FFT Size

Data type: Menu.

How many samples are analysed at once, from 128 to 32768. Bigger sizes separate nearby frequencies better but blur fast changes in time. The default is 4096.

###### Window Function

Data type: Menu.

How the edges of the sampled window are softened. Hann, Hamming and Blackman give smoother results; Rectangular does no softening.

#### Outputs

##### Amplitude

Data type: Float.

The strength of the sound in the chosen range.

### Sound Info

![Sound Info](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-sound/sound-info.png)

Tells you how long a sound is and how many samples it has per second. Use it to match an animation to the length of a sound, or to check the quality of the file. The node reads these values from the sound you connect.

#### Inputs

##### Sound

Data type: Sound.

The sound to read the values from. Use the folder button to open an audio file.

#### Outputs

##### Duration

Data type: Float (time).

The length of the sound in seconds.

##### Sample Rate

Data type: Integer.

The number of samples per second of the sound, in Hz.

# Matrix

## Add menu - Utilities - Matrix

![Add menu - Utilities - Matrix](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/add-menu-utilities-matrix.png)

Matrix nodes.

### Combine Matrix

![Combine Matrix](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/combine-matrix.png)

Combines values into a matrix. A matrix is something like a transform cage. A vector 4 in 4 dimensions.

#### Inputs

![Inputs](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/inputs.png)

Allows you to combine values into the matrix. A matrix is made of four vector 4 in 4 dimensions. So 16 values. The inputs are in four panels, one panel for each column.

##### Column 1

###### Column 1 Row 1

Data type: Float.

The value in column 1, row 1 of the matrix.

###### Column 1 Row 2

Data type: Float.

The value in column 1, row 2 of the matrix.

###### Column 1 Row 3

Data type: Float.

The value in column 1, row 3 of the matrix.

###### Column 1 Row 4

Data type: Float.

The value in column 1, row 4 of the matrix.

##### Column 2

###### Column 2 Row 1

Data type: Float.

The value in column 2, row 1 of the matrix.

###### Column 2 Row 2

Data type: Float.

The value in column 2, row 2 of the matrix.

###### Column 2 Row 3

Data type: Float.

The value in column 2, row 3 of the matrix.

###### Column 2 Row 4

Data type: Float.

The value in column 2, row 4 of the matrix.

##### Column 3

###### Column 3 Row 1

Data type: Float.

The value in column 3, row 1 of the matrix.

###### Column 3 Row 2

Data type: Float.

The value in column 3, row 2 of the matrix.

###### Column 3 Row 3

Data type: Float.

The value in column 3, row 3 of the matrix.

###### Column 3 Row 4

Data type: Float.

The value in column 3, row 4 of the matrix.

##### Column 4

###### Column 4 Row 1

Data type: Float.

The value in column 4, row 1 of the matrix.

###### Column 4 Row 2

Data type: Float.

The value in column 4, row 2 of the matrix.

###### Column 4 Row 3

Data type: Float.

The value in column 4, row 3 of the matrix.

###### Column 4 Row 4

Data type: Float.

The value in column 4, row 4 of the matrix.

#### Outputs

##### Matrix

Data type: Matrix.

The output matrix.

### Combine Transform

![Combine Transform](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/combine-transform.png)

Combines transforms.

#### Inputs

##### Translation

Data type: Vector (translation).

The translation input vector.

##### Rotation

Data type: Rotation.

The rotation input vector.

##### Scale

Data type: Vector (XYZ).

The scale input vector.

#### Outputs

##### Transform

Data type: Matrix.

The output transform.

### Matrix Determinant

![Matrix Determinant](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/matrix-determinant.png)

The Matrix Determinant Node is used for calculating the determinant of a given matrix. Use this node to evaluate whether a matrix has properties for invertibility, scaling, and orientation.

#### Inputs

##### Matrix

Data type: Matrix.

Accepts a matrix input.

#### Outputs

##### Determinant

Data type: Float.

Returns a single numerical value representing the determinant of the input matrix. If the determinant is zero, the matrix is non-invertible.

### Invert Matrix

![Invert Matrix](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/invert-matrix.png)

Inverts the matrix values.

#### Inputs

##### Matrix

Data type: Matrix.

The input matrix.

#### Outputs

##### Matrix

Data type: Matrix.

The inverted matrix. If the input matrix cannot be inverted, this is the identity matrix.

##### Invertible

Data type: Boolean.

True if the input matrix can be inverted.

### Multiply Matrices

![Multiply Matrices](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/multiply-matrix.png)

Multiplies the values of two matrices.

#### Inputs

##### Matrix

Data type: Matrix.

The first input matrix.

##### Matrix

Data type: Matrix.

The second input matrix.

#### Outputs

##### Matrix

Data type: Matrix.

The output matrix.

### Project Point

![Project Point](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/project-point.png)

Projects a transform point by a vector.

#### Inputs

##### Vector

Data type: Vector (XYZ).

The input vector

##### Transform

Data type: Matrix.

The input transform point

#### Outputs

##### Vector

Data type: Vector (XYZ).

The output vector.

### Separate Matrix

![Separate Matrix](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/separate-matrix.png)

Extract single values from a matrix. A matrix is something like a transform cage. A vector 4 in 4 dimensions.

#### Inputs

##### Matrix

Data type: Matrix.

The input matrix.

#### Outputs

![Output](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/output.png)

Extract the values from a row in a column. A matrix is made of four vector 4 in 4 dimensions. So 16 values. The outputs are in four panels, one panel for each column.

##### Column 1

###### Column 1 Row 1

Data type: Float.

The value in column 1, row 1 of the matrix.

###### Column 1 Row 2

Data type: Float.

The value in column 1, row 2 of the matrix.

###### Column 1 Row 3

Data type: Float.

The value in column 1, row 3 of the matrix.

###### Column 1 Row 4

Data type: Float.

The value in column 1, row 4 of the matrix.

##### Column 2

###### Column 2 Row 1

Data type: Float.

The value in column 2, row 1 of the matrix.

###### Column 2 Row 2

Data type: Float.

The value in column 2, row 2 of the matrix.

###### Column 2 Row 3

Data type: Float.

The value in column 2, row 3 of the matrix.

###### Column 2 Row 4

Data type: Float.

The value in column 2, row 4 of the matrix.

##### Column 3

###### Column 3 Row 1

Data type: Float.

The value in column 3, row 1 of the matrix.

###### Column 3 Row 2

Data type: Float.

The value in column 3, row 2 of the matrix.

###### Column 3 Row 3

Data type: Float.

The value in column 3, row 3 of the matrix.

###### Column 3 Row 4

Data type: Float.

The value in column 3, row 4 of the matrix.

##### Column 4

###### Column 4 Row 1

Data type: Float.

The value in column 4, row 1 of the matrix.

###### Column 4 Row 2

Data type: Float.

The value in column 4, row 2 of the matrix.

###### Column 4 Row 3

Data type: Float.

The value in column 4, row 3 of the matrix.

###### Column 4 Row 4

Data type: Float.

The value in column 4, row 4 of the matrix.

### Separate Transform

![Separate Transform](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/separate-transform.png)

Extracts the translation, rotation or scale values from a transform.

#### Inputs

##### Transform

Data type: Matrix.

The input transform.

#### Outputs

##### Translation

Data type: Vector (translation).

The translation output vector.

##### Rotation

Data type: Rotation.

The rotation output vector.

##### Scale

Data type: Vector (XYZ).

The scale output vector.

### Transform Direction

![Transform Direction](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/transform-direction.png)

Set the direction of a transform.

#### Inputs

##### Direction

Data type: Vector (XYZ).

The input vector 3.

##### Transform

Data type: Matrix.

The input transform.

#### Outputs

##### Direction

Data type: Vector (XYZ).

The output direction.

### Transform Point

![Transform Point](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/transform-point.png)

Transform a transform point.

#### Inputs

##### Vector

Data type: Vector (XYZ).

The input vector 3.

##### Transform

Data type: Matrix.

The input transform.

#### Outputs

##### Vector

Data type: Vector (XYZ).

The output vector.

### Transpose Matrix

![Transpose Matrix](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/transpose-matrix.png)

Retreive the transpose matrix from a matrix.

#### Inputs

##### Matrix

Data type: Matrix.

The input matrix.

#### Outputs

##### Matrix

Data type: Matrix.

The output transpose matrix.

### Matrix SVD

![Matrix SVD](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-matrix/matrix-svd.png)

Splits a matrix into three parts: a rotation **U**, a scale **S** and a second rotation **V**. Multiplying them back together gives the original matrix. Use it to find out how much a matrix stretches along each axis. Only the 3×3 part of the matrix is used, so the location is ignored.

#### Inputs

##### Matrix

Data type: Matrix.

The matrix to split.

#### Outputs

##### U

Data type: Matrix.

The first rotation, as a matrix.

##### S

Data type: Vector.

The scale along each axis, as a vector.

##### V

Data type: Matrix.

The second rotation, as a matrix.

# Rotation

## Add menu - Utilities - Rotation

![Add menu - Utilities - Rotation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/add-menu-utilities-rotation.png)

Utility nodes are mainly for mathematical operations.

### Align Rotation to Vector

![Align Rotation to Vector](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/align-rotation-to-vector.png)

Aligns a rotation to a vector.

#### Inputs

##### Rotation

Data type: Rotation.

The input euler rotation vector.

##### Factor

Data type: Float (factor).

The factor to align the euler value to the vector.

##### Vector

Data type: Vector (XYZ).

The vector to align to.

#### Properties

##### Align Axis

To which axis to align the vector.

##### Pivot

![Pivot](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/pivot.png)

The pivot axis.

#### Outputs

##### Rotation

Data type: Rotation.

The output rotation euler angle.

### Axes to Rotation

![Axes to Rotation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/axes-to-rotation.png)

Creates a rotation from a primary and a secondary axis. The axis should be ideally orthogonal.

#### Inputs

##### Primary Axis

Data type: Vector.

The axis to rotate around.

##### Secondary Axis

Data type: Vector.

The secondary axis that gives the alignment.

#### Properties

##### Primary Axis

Which axis to rotate around.

##### Secondary Axis

Which axis to align to.

#### Outputs

##### Rotation

Data type: Rotation.

The output rotation euler angle.

### Axis Angle to Rotation

![Axis Angle to Rotation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/axis-angle-to-rotation.png)

Converts an axis angle to a rotation.

#### Inputs

##### Axis

Data type: Vector.

The input axis.

##### Angle

Data type: Float (angle).

The input angle.

#### Outputs

##### Rotation

Data type: Rotation.

The output rotation value.

### Euler to Rotation

![Euler to Rotation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/euler-to-rotation.png)

Converts an euler angle to a rotation.

#### Inputs

##### Euler

Data type: Vector (euler).

The input euler angle vector.

#### Outputs

##### Rotation

Data type: Rotation.

The output rotation value.

### Invert Rotation

![Invert Rotation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/invert-rotation.png)

Inverts a rotation

#### Inputs

##### Rotation

Data type: Rotation.

The input rotation vector.

#### Outputs

##### Rotation

Data type: Rotation.

The output rotation value.

### Mix Rotation

![Mix Rotation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/mix-rotation.png)

Rotates an euler rotation by another euler rotation.

#### Inputs

##### Factor

Data type: Float (factor).

amount of mixing between a and b inputs.

##### A

Data type: Rotation.

The first rotation.

##### B

Data type: Rotation.

The second rotation.

#### Properties

![Properties](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/properties.png)

##### Data Type

What data to calculate.

#### Outputs

##### Result

Data type: Rotation.

The mixed rotation.

### Rotate Rotation

![Rotate Rotation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/rotate-rotation.png)

Rotates an euler rotation by another euler rotation.

#### Inputs

##### Rotation

Data type: Rotation.

Use the rotation of an existing geometry.

##### Rotate By

Data type: Rotation.

The input rotation.

#### Properties

##### Rotate Space

###### Global

Rotate by the global orientation

###### Local

Rotate by the local orientation

#### Outputs

##### Rotation

Data type: Rotation.

The euler angle output.

### Rotate Vector

![Rotate Vector](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/rotate-vector.png)

Rotates a vector.

#### Inputs

##### Vector

Data type: Vector.

The input vector.

##### Rotation

Data type: Rotation.

The input rotation.

#### Outputs

##### Vector

Data type: Vector.

The rotated vector.

### Rotation to Axis Angle

![Rotation to Axis Angle](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/rotation-to-axis-angle.png)

Converts a rotation vector to axis angle.

#### Inputs

##### Rotation

Data type: Rotation.

The input vector.

#### Outputs

##### Axis

Data type: Vector.

The axis output.

##### Angle

Data type: Float (angle).

The angle output.

### Rotation to Euler

![Rotation to Euler](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/rotation-euler.png)

Converts a rotation vector to an euler angle.

#### Inputs

##### Rotation

Data type: Rotation.

The input vector.

#### Outputs

##### Euler

Data type: Vector (euler).

The euler angle.

### Rotation to Quaternion

![Rotation to Quaternion](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/rotation-to-quaternion.png)

Converts a quaternion to a rotation vector.

#### Inputs

##### Rotation

Data type: Rotation.

The input vector.

#### Outputs

##### W

Data type: Float.

The W value of the quaternion.

##### X

Data type: Float.

The X value of the quaternion.

##### Y

Data type: Float.

The Y value of the quaternion.

##### Z

Data type: Float.

The Z value of the quaternion.

### Quaternion to Rotation

![Quaternion to Rotation](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/quaternion-to-rotation.png)

Converts a rotation vector to a quaternion.

#### Inputs

##### W

Data type: Float.

The W value of the quaternion.

##### X

Data type: Float.

The X value of the quaternion.

##### Y

Data type: Float.

The Y value of the quaternion.

##### Z

Data type: Float.

The Z value of the quaternion.

#### Outputs

##### Rotation

Data type: Rotation.

The output rotation.

# Deprecated

## Add menu - Deprecated

![Add menu - Deprecated](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-deprecated/add-menu-deprecated.png)

These deprecated nodes are kept for compatibility reasons.

### Align Euler to Vector (Deprecated)

![Align Euler to Vector (Deprecated)](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-deprecated/align-euler-to-vector-deprecated.png)

Aligns a euler value to a vector.

#### Inputs

##### Rotation

Data type: Vector (euler).

The input euler rotation vector.

##### Factor

Data type: Float (factor).

The factor to align the euler value to the vector.

##### Vector

Data type: Vector.

The vector to align to.

#### Properties

##### Align Axis

To which axis to align the vector.

##### Pivot

![Pivot](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-rotation/pivot.png)

The pivot axis.

#### Outputs

##### Rotation

Data type: Vector (euler).

The output rotation euler angle.

### Rotate Euler (Deprecated)

![Rotate Euler (Deprecated)](/docs2/images/editors/geometry-node-editor/header/add-menu-utilities-deprecated/rotate-euler-deprecated.png)

Rotates an euler rotation. This node will be removed in the near future. Alternatively use the Rotate Rotation node.

#### Inputs

##### Rotation

Data type: Vector (euler).

Use the rotation of an existing geometry.

##### Rotate By

Data type: Vector (euler).

The rotation to add. Only with the Euler type.

##### Axis

Data type: Vector (XYZ).

The axis to rotate around. Only with the Axis Angle type.

##### Angle

Data type: Float (angle).

The angle to rotate by. Only with the Axis Angle type.

#### Properties

##### Rotate Type

###### Axis Angle

Rotate around an axis by an angle.

###### Euler

Rotate around the x, y and z axis.

##### Rotate Space

###### Object

Rotate points in the local space of the object.

###### Point

Rotate every point in its local space.

#### Outputs

##### Rotation

Data type: Vector.

The euler angle output.
