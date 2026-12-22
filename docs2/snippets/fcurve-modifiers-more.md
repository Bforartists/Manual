---
id: snippet.fcurve-modifiers-more
title: "F-Curve modifiers: Noise, Limits, Stepped Interpolation"
section: snippets
version: "5.4"
status: draft
screenshots: "5.3"
source:
  - 18.3 Editors - Graph Editor - Sidebar.odt
---
## Noise modifier

![Noise modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/noise-modifier.png)

Adds noise to the curve.

![Noise modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/noise-modifier-2.png)

### Blend Type

![Blend Type](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/blend-type.png)

How to blend the noise with the curve.

#### Scale

The overall size of the noise. The bigger the value the less frequent the noise.

#### Strength

Adjust the Y value of the noise.

#### Offset

Time offset of the noise.

#### Phase

The random seed for the noise.

#### Depth

How detailed the noise function is.

#### Legacy Noise

Use the legacy way of generating noise.

#### Lacunarity

Gap between successive frequencies. A value of 0 disables the feature.

#### Roughness

Amount of high frequency details.

#### Use Influence

Temper the F-Curve Modifier effect by a default influence factor. Tick the **Influence** checkbox to turn it on. Its slider shows only while it is on. While it is off, a small triangle stands in the place of the slider. · **Influence**: The influence factor.

### Restrict Frame Range

![Restrict Frame Range](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/restrict-frame-range.png)

Expanding the Restrict Frame range sets it to active. It reveals some value slider then.

#### Start / End

The start and end frame of the generated curve.

#### In / Out

Fade the curve in or out for chosen frame numbers.

## Limits modifier

![Limits modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/limits-modifier.png)

Sets limits to the curve in specified x and y range values.

![Limits modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/limits-modifier-2.png)

The panel has a **Minimum** and a **Maximum** group, each with an X and a Y row. Every row has its own checkbox: tick it to use that limit. Its value field shows only while the checkbox is on.

### Minimum / Maximum X

Cuts the curve at these minimum and maximum frame values.

### Minimum / Maximum Y

Clamps the curve at these minimum and maximum values.

### Use Influence

Temper the F-Curve Modifier effect by a default influence factor. Tick the **Influence** checkbox to turn it on. Its slider shows only while it is on. While it is off, a small triangle stands in the place of the slider. · **Influence**: The influence factor.

### Restrict Frame Range

![Restrict Frame Range](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/restrict-frame-range.png)

Expanding the Restrict Frame range sets it to active. It reveals some value slider then.

#### Start / End

The start and end frame of the generated curve.

#### In / Out

Fade the curve in or out for chosen frame numbers.

## Stepped Interpolation modifier

![Stepped Interpolation modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/stepped-interpolation-modifier.png)

Adds steps to the curve by rounding the values.

![Stepped Interpolation modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/stepped-interpolation-modifier-2.png)

### Step Size

The number of frames to hold each frame

### Offset

A number of offset frames before frames get held.

### Start Frame

Tick the checkbox to make the modifier act only after this frame. The frame field shows only while the checkbox is on.

### End Frame

Tick the checkbox to make the modifier act only before this frame. The frame field shows only while the checkbox is on.

### Use Influence

Temper the F-Curve Modifier effect by a default influence factor. Tick the **Influence** checkbox to turn it on. Its slider shows only while it is on. While it is off, a small triangle stands in the place of the slider. · **Influence**: The influence factor.

### Restrict Frame Range

![Restrict Frame Range](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/restrict-frame-range.png)

Expanding the Restrict Frame range sets it to active. It reveals some value slider then.

#### Start / End

The start and end frame of the generated curve.

#### In / Out

Fade the curve in or out for chosen frame numbers.
