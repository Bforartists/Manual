---
id: snippet.fcurve-modifiers-basic
title: "F-Curve modifiers: header, Generator, Built-in Function, Envelope"
section: snippets
version: "5.4"
status: draft
screenshots: "5.3"
source:
  - 18.3 Editors - Graph Editor - Sidebar.odt
---
## Modifier header

![Modifier header](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/modifier-header.png)

Every modifier is a panel. And every panel has a header area with some general UI elements.

### Triangle button

Every modifier panel can be expanded or collapsed by clicking at this triangle button.

### Active

This is the panel that you currently edit. When you edit a panel while it is not set to the active one, then the changes will not be applied.

### Modifier name

The name of the modifier. Read only.

### Muted

Enable or disable this modifier.

### Delete F-Curve Modifier

Delete this modifier.

## Generator modifier

![Generator modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/generator-modifier.png)

### Polynomial Mode

![Polynomial Mode](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/polynomial-mode.png)

![Polynomial Mode](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/polynomial-mode-2.png)

Use Expanded Polynominal or Factorized Polynominal algorithm. With these mathematical formulas you can create lines, parabolas, and other more complex curves by changing the values in the poly order field.

#### Additive

Add on top of the existing curve instead of replacing the existing curve.

#### Order

The hightes value of X for this polynominal.

#### Constant

The constant term of the polynomial. This is the value of the curve when X is zero.

#### x^1

Coefficient for X.

#### Use Influence

Temper the F-Curve Modifier effect by a default influence factor. Tick the **Influence** checkbox to turn it on. Its slider shows only while it is on. While it is off, a small triangle stands in the place of the slider. · **Influence**: The influence factor.

### Restrict Frame Range

![Restrict Frame Range](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/restrict-frame-range.png)

Expanding the Restrict Frame range sets it to active. It reveals some value slider then.

#### Start / End

The start and end frame of the generated curve.

#### Blend In / Out

Fade the curve in or out for chosen frame numbers.

## Built- in Function modifier

![Built- in Function modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/built-in-function-modifier.png)

Generate a curve by built in functions.

![Built- in Function modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/built-in-function-modifier-2.png)

### Curve Type

![Curve Type](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/curve-type.png)

The available wave forms for the curve.

#### Additive

Add on top of the existing curve instead of replacing the existing curve.

#### Amplitude

The amplitude of the curve wave. Adjusts the Y scaling.

#### Phase Multiplier

A phase multiplier for the curve wave. Adjusts the X scaling.

#### Phase Offset

A phase offset for the curve wave. Adjusts the Y scaling.

#### Value Offset

A constant value offset for the whole curve. Adjusts the X scaling.

#### Use Influence

Temper the F-Curve Modifier effect by a default influence factor. Tick the **Influence** checkbox to turn it on. Its slider shows only while it is on. While it is off, a small triangle stands in the place of the slider. · **Influence**: The influence factor.

### Restrict Frame Range

![Restrict Frame Range](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/restrict-frame-range.png)

Expanding the Restrict Frame range sets it to active. It reveals some value slider then.

#### Start / End

The start and end frame of the generated curve.

#### In / Out

Fade the curve in or out for chosen frame numbers.

## Envelope modifier

![Envelope modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/envelope-modifier.png)

The Envelope modifier allows you to modify the overall shape of the curve by control points.

![Envelope modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/envelope-modifier-2.png)

![Envelope modifier](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/envelope-modifier-3.png)

### Envelope

**Reference Value**: Set the Y value to center the envelope around. · **Min**: The lower distance from reference value for 1:1 default influence. · **Max**: The higher distance from reference value for 1:1 default influence.

### Add Control Point

Add a control point. A control point has two sub points, a lower control point and a higher control point.

### Use Influence

![Use Influence](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/use-influence.png)

Temper the F-Curve Modifier effect by a default influence factor.

Tick the **Influence** checkbox to turn it on. Its slider shows only while it is on. While it is off, a small triangle stands in the place of the slider.

#### Influence

The influence factor.

### Restrict Frame Range

![Restrict Frame Range](/docs2/images/editors/graph-editor/sidebar/modifiers-tab/restrict-frame-range.png)

Expanding the Restrict Frame range sets it to active. It reveals some value slider then.

#### Start / End

The start and end frame of the generated curve.

#### In / Out

Fade the curve in or out for chosen frame numbers.
