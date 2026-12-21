---
id: editors.preferences
title: Preferences
icon: preferences
summary: "Set up Bforartists: interface, themes, keymap, add-ons and more."
section: editors
path:
  - Editors
  - Preferences
version: "5.3"
status: needs-review
screenshots: "5.1"
source:
  - 30 Editors - Preferences.odt
---
## Preferences

![Preferences](/docs2/images/editors/preferences/preferences.png)

The Preferences is the place where you can tweak several settings to your needs. It can be opened in the Edit menu in the top bar.

The Preferences contains several tabs. And every tab contains several rows or panels with content. We will go through them one by one.

When you have changed something, and want that changes to be permanent, then you are required to save the user settings. See the Save User Settings button in the header.

### Navigation Sidebar

![Navigation Sidebar](/docs2/images/editors/preferences/navigation-sidebar.png)

At the left side you will find the navigation elements to access the different categories. Including a search bar where you can search for specific items.

At the bottom resides the Save Preferences menu.

#### Save Preferences menu

##### Auto Save preferences

Changes at the preferences are saved automatically when Auto Save Preferences is ticked. When this option is off, then changes needs to be saved manually. When you don't save the changes, then Bforartists loads the next time with the status before the changes.

![Auto Save preferences](/docs2/images/editors/preferences/auto-save-preferences.jpg)

Note that when Auto Save Preferecnes is unticked, then the Save Preferences button is displayed in the sidebar besides the Save Preferences menu, and not longer in the Save Preferences menu.

###### Save Preferences

Manually saves the current state.

###### Revert to Saved Preferences

This option is just available when Auto Save preferences is off. It reverts the settings to the last saved state.



##### Load Factory Preferences

Resets the settings to the factory defaults.

> **Note:** ![Load Factory Preferences](/docs2/images/editors/preferences/load-factory-preferences.png)
>
> Not everything can be changed from the Preferences. Everything regarding layout is stored in the Startup File, and not in the Preferences. So when you want to save a layout change then you have to save the startup file. The menu item is right above the Preferences button in the Edit menu.

## Interface Tab

![Interface Tab](/docs2/images/editors/preferences/interface-tab.png)

The Interface category contains settings to change how UI elements are displayed and how they react.

### Display Panel

![Display Panel](/docs2/images/editors/preferences/display-panel.png)

#### Resolution Scale

At 4K displays the whole UI elements are usually ways too small. Scale the whole UI size display by moving the slider to the needed value.

#### Line Width

![Line Width](/docs2/images/editors/preferences/line-width.png)

Define the size of the line between the editors. This is a theming setting.

#### Viewport Line Width

![Viewport Line Width](/docs2/images/editors/preferences/viewport-line-width.png)

Changes the appearance of only lines in the 3D Viewport.

##### Splash Screen

Display the Splash Screen when starting Bforartists.

##### Tool tips

Display tool tips in the UI. With this feature unticked you won't see any tool tips anymore. It is not recommended to turn this feature off. The icon buttons needs the tool tips to display the tool name.



#### Python Tool tips

![Python Tool tips](/docs2/images/editors/preferences/python-tool-tips.png)

Every tool tip can also display the Python code tag for the tool. It may look like noise in the first moment. But can give you some further hints here and there. Some tool tips, like the Node editor buttons, doesn't have a proper tool description by design. Here the Python tool tip can tell you the function when you turn it into pure icon buttons.

![Python Tool tips](/docs2/images/editors/preferences/python-tool-tips-2.png)

The tools in the tool shelf doesn't have a Python tool tip by design. This buttons sits on top of the normal operators, and doesn't access the tool tip of it.

> **Note:** It is not recommended to turn the Python tool tips off.

#### Developer Extras

![Developer Extras](/docs2/images/editors/preferences/developer-extras.png)

![Developer Extras](/docs2/images/editors/preferences/developer-extras-2.png)

This tick box turns on or off the developer entries in the right click menus.

##### Sort Search by Most Recent

This affects all search fields. Sort the recently searched items at the top.

##### Show Hidden

Show hidden data that are hidden away with a dot before the name in search menus.

##### Disable Search on Key Press

Ignore menus toggling with Search on Key Press, and fallback to using accelerator keys instead. This is a Bforartists only feature.

##### Disable Material Icon Rendering

Stops the preview icons on the material properties from rendering, which helps avoid causing the UI to stutter or freeze. This is a Bforartists only feature.

#### Tear-Off Menus and Panels

Lets you tear menus, dropdowns, popovers and panels off, so they stay open and float over the editor. On by default. When off, menus have no Tear Off row and behave as in Blender, and open tear-offs close until you turn it on again. This is a Bforartists only feature. See [Tear-Off Menus and Panels](../interface/tear-off-menus-and-panels.md).



### Editors Panel

![Editors Panel](/docs2/images/editors/preferences/editors-panel.png)

#### Region Overlap

![Region Overlap](/docs2/images/editors/preferences/region-overlap.png)

This checkbox will enable Blender to draw the Header, Tool Shelf and the Sidebar overlapping the 3D View. The transparent areas becomes workspace area. You can for example select vertices now in the transparent areas.

If you have a capable graphics card and drivers with *Triple Buffer* support, clicking the checkbox will enable the overlapping regions to be drawn using the *Triple Buffer* method, which will also enable them to be drawn using Alpha, showing the 3D View contents trough the *Object Tools* and *Transform Properties* regions.

#### Corner Handles

![Corner Handles](/docs2/images/editors/preferences/corner-handles.png)

Displays small clickable handles in the **corners of editor regions**. Makes it easier to **resize or split** editors by dragging from the corners, especially in dense layouts. mproves discoverability and precision for users who prefer visual cues over edge-hovering in the editors.

#### Numeric Input Arrows

![Numeric Input Arrows](/docs2/images/editors/preferences/numeric-input-arrows.png)

Adds **left/right arrow buttons** beside numeric fields. Lets you increment or decrement values by clicking, rather than typing or dragging. Offers a more tactile, UI-friendly way to adjust numbers—especially useful for tablets, styluses, or keyboard-free setups.

#### Navigation Controls

Show the navigation controls in the 2d and 3d views

#### Vertical Navigation Gizmos Alignment

![Vertical Navigation Gizmos Alignment](/docs2/images/editors/preferences/vertical-navigation-gizmos-alignment.png)

![Vertical Navigation Gizmos Alignment](/docs2/images/editors/preferences/vertical-navigation-gizmos-alignment-2.png)

Revert Navigation Controls to be vertical instead of Bforartists default horizontal alignment. Default is off.

#### Border Width

Size of the padding around each editor.

#### Color Picker Type

![Color Picker Type](/docs2/images/editors/preferences/color-picker-type.png)

![Color Picker Type](/docs2/images/editors/preferences/color-picker-type-2.png)

![Color Picker Type](/docs2/images/editors/preferences/color-picker-type-3.png)

Choose the type of Color picker that will show when you click on a color field. You can choose between three square types and two circle types.

#### Header Position

![Header Position](/docs2/images/editors/preferences/header-position.png)

Define at which default position the headers of the editors should reside.

#### Factor Display Type

![Factor Display Type](/docs2/images/editors/preferences/factor-display-type.png)

Display factor values either as percentage or as factor.

#### Temporary Editors subpanel

![Temporary Editors subpanel](/docs2/images/editors/preferences/temporary-editors-subpanel.png)

How the temporary editors behave.

##### Render in

![Render in](/docs2/images/editors/preferences/render-in.png)

Where to display the rendered image.

##### File browser

![File browser](/docs2/images/editors/preferences/file-browser.png)

Where to open the file browser.

#### Status Bar subpanel

These checkboxes let you customize what info appears in the status bar at the footer of the main window. The list is explicit.

![Status Bar subpanel](/docs2/images/editors/preferences/status-bar-subpanel.png)

![Status Bar subpanel](/docs2/images/editors/preferences/status-bar-subpanel-2.png)

### Language Panel

![Language Panel](/docs2/images/editors/preferences/language-panel.png)

Choose another default language for Bforartists.

#### Language

![Language](/docs2/images/editors/preferences/language.png)

Choose between automatic language detection. In this case the system language gets chosen. Or pick a language that you want to use.

Azerbaijani (Azərbaycan dili) is a new language in the list.

#### Translate

##### Tool tips

Tool tips translates the tool tips too.

##### Interface

Interface translates all the interface texts.

##### Reports

Translate report and error messages too.



##### New Data

![New Data](/docs2/images/editors/preferences/new-data.png)

New data is meant to edit the localization texts.

This can be done in the right click menus of the tools when everything is set up in the correct way.

This is a development feature. You need a repository of Bforartists!

#### Date Format

Choose how dates are displayed in the interface. The default shows the date with the month spelled out.

| Format | Example |
| --- | --- |
| Default | 20 Mar 1960 |
| dd/mm/yyyy | 20/03/1960 |
| dd.mm.yyyy | 20.03.1960 |
| dd-mm-yyyy | 20-03-1960 |
| mm/dd/yyyy | 03/20/1960 |
| yyyy/mm/dd | 1960/03/20 |
| yyyy.mm.dd | 1960.03.20 |
| yyyy-mm-dd | 1960-03-20 |

#### Time

Choose between the 24-hour clock and the 12-hour clock for times shown in the interface.

| Format | Example |
| --- | --- |
| 24-Hour | 23:59 |
| 12-Hour | 11:59 PM |

### Accessibility Panel

![Accessibility Panel](/docs2/images/editors/preferences/accessibility-panel.png)

#### Reduce Motion

The **Reduce Motion** option is designed to improve usability for users sensitive to motion effects. When enabled, the interface minimizes or disables non-essential animations in the interface.

#### Tooltip Align Cursor Size

Moves tooltips so that the mouse cursor never covers them. Turn it on when you use a large mouse cursor, for example with a bigger cursor size in your system settings, and the tooltip text ends up hidden under it. Bforartists checks the size of the cursor and, when the tooltip would overlap it, moves the tooltip just past the cursor: down, right, left or up, whichever is the shortest move that stays inside the window. It is off by default.

#### Tooltip Offset

Moves every tooltip by an extra number of pixels. The first value moves it to the right, the second value moves it up. Use negative values to move it left or down. Good for a slight adjustment of where tooltips appear, together with Tooltip Align Cursor Size or on its own. Both values are 0 by default.

### Text Rendering Panel

![Text Rendering Panel](/docs2/images/editors/preferences/text-rendering-panel.png)

Text related settings for the font of the interface.

#### Anti-Aliasing

Use Anti Alias at the UI elements to prevent pixelated look of the font.

#### Subpixel Anti-Aliasing

Use subpixel calculations to refine the horizontal spacing between characters.



#### Hinting

![Hinting](/docs2/images/editors/preferences/hinting.png)

What sharpening method to use to make the text render sharp.

##### Interface Font

Define a custom interface font. The font in the whole UI.

##### Monospace Font

Define a custom Monospace font. That's the one used in the python console for example.

#### Font Style subpanel

![Font Style subpanel](/docs2/images/editors/preferences/font-style-subpanel.png)

The **Font Style** subpanel sets how big and how bold the interface text is. There are three kinds of text, and each one has its own **Size** and **Weight**.

Use it when the text is hard to read on your screen, or when you want panel titles to stand out more than the rest.

> **Note:** These settings used to be part of the theme. They are preferences now, so loading a theme preset no longer changes your font sizes.

##### Panel Title Size

The font size of the panel headers, in points. The range is 6 to 32, the default is 11.

##### Widget Size

The font size of the buttons, fields, menus and labels, in points. This is most of the text you see in the interface.

##### Tooltip Size

The font size of the tooltips, in points.

##### Weight

Each size has a **Weight** field under it. It sets how thick the characters are, from 100 (thin) to 900 (very bold). 400 is normal.



### Menus Panel

![Menus Panel](/docs2/images/editors/preferences/menus-panel.png)

#### Open on Mouse Over

Normally you click at a menu to open it. With Open on Mouse Over the menu opens up when you just hover with the mouse over it.

##### Top Level

Adjust the time delay before the top level menu opens on mouse over.

##### Sub Level

Adjust the time delay before a sub level menu opens on mouse over.

#### Pie Menus

Bforartists has some pie menus that can be called by hotkeys. Here you find some settings for it.

##### Animation Timeout

The pie menu fades in with an animation. Adjust the time needed to fully unfold the pie menu.

##### Top Key Timeout

Pie menu button longer held than this time will dismiss the menu on release.

##### Recenter Timeout

Pie menus will use the initial mouse position as center for this amount of time. The value is in 1/100 seconds.

##### Radius

The pie menu size in pixels.

##### Threshold

The distance that is needed from the center to move the mouse so that a selection can be made.

##### Confirm Threshold

Distance threshold after which selection is made. A value of zero disables this feature.



## Viewport

![Viewport](/docs2/images/editors/preferences/viewport.png)

Contains the settings for the 3D Viewport.

### Display

![Display](/docs2/images/editors/preferences/display.png)

#### Text Info Overlay

##### Object Info

![Object Info](/docs2/images/editors/preferences/object-info.png)

Display current frame, collection name and Object name in the upper left edge of the 3D view.

![Object Info](/docs2/images/editors/preferences/object-info-2.png)

The letters appears in yellow when the current frame of the selected object has a keyframe.

##### View Name

![View Name](/docs2/images/editors/preferences/view-name.png)

Display the name of the current view up left in the 3D view.

##### Playback Frame Rate (FPS)

![Playback Frame Rate (FPS)](/docs2/images/editors/preferences/playback-frame-rate-fps.png)

Show the frames per second screen refresh rate while an animation is played back. It appears in the viewport corner, displaying red if the frame rate set cannot be reached. And replaces the View name while the animation is playing.

###### Samples

Shows below Playback Frame Rate (FPS) when that is on, indented under it. The arrow next to the checkbox shows whether the setting is open. The number of frames to use for calculating the fps average. A value of zero calculates the fps automatically, where the number of samples matches the target fps.

##### Gizmo Size

![Gizmo Size](/docs2/images/editors/preferences/gizmo-size.png)

Adjust the size of the transform gizmo that appears when you have one of the transform tools activated.

##### Reference Sphere Size

How big the preview spheres are displayed.

##### 3D Viewport Axis

![3D Viewport Axis](/docs2/images/editors/preferences/3d-viewport-axis.png)

![3D Viewport Axis](/docs2/images/editors/preferences/3d-viewport-axis.jpg)

Adjust the apperance of the 3D Viewport mini axis widget.

###### Off

Hides the Mini axis widget

###### Simple Axis

![Simple Axis](/docs2/images/editors/preferences/simple-axis.png)

Shows simple axis. This widget type is not interactive. It just shows the state of the viewport rotation.

###### Size

![Size](/docs2/images/editors/preferences/size.png)

The size of the simple mini axis widget.

###### Brightness

The brighness of th simple mini axis widget.

###### Interactive Navigation

![Interactive Navigation](/docs2/images/editors/preferences/interactive-navigation.png)

The default mini axis widget. This widget is interactive. Clicking and dragging will rotate the viewport. Clicking at one of the colored spots at the end of the axis will snap to the neares orthographic view.

###### Size

The size of the interactive navigation widget.

###### Fresnel in Edit Mode

Enable a fresnel effect on edit mesh overlays. This feature improves shape readability of very dense meshes. But can increase eye fatigue when modeling lower poly.



### Quality

![Quality](/docs2/images/editors/preferences/quality.png)

How smooth and detailed the 3D Viewport looks. Higher settings look better but need a faster graphics card.

#### Viewport Anti-Aliasing

Smooths jagged edges in the 3D Viewport. More samples look smoother but are slower.

#### Overlay Smooth Wires

Smooths the lines of overlays such as wireframes and grids.

#### Edit Mode Smooth Wires

Smooths the edges you see in Edit Mode. Bforartists needs a restart before this change shows.


#### Shadows

##### Hardware Raytracing

Draws viewport shadows with raytracing on your graphics card. It needs Vulkan and a graphics card with hardware raytracing. Without them, the option is greyed out.


### Textures

![Textures](/docs2/images/editors/preferences/textures.png)

#### Limit Size

![Limit Size](/docs2/images/editors/preferences/limit-size.png)

Limit the maximum resolution for pictures used in textured display to save memory. The limit options are specified in a square of pixels, (e.g.: the option 256 means a texture of 256×256 pixels) This is useful for game engineers, whereas the texture limit matches paging blocks of the textures in the target graphic card memory. Available Options are: *Off* (No limit), *128*, *256*, *512*, *1024*, *2048*, *4096*, and *8192*.

##### Anisotropic Filtering

Sets the level of anisotropic filtering. This improves the quality of how textures are drawn at the cost of performance. Available Options are: *Off* (No Filtering), *2x*, *4x*, *8x*, and *16x*.

##### Clip Alpha

Clip alpha when the value is below the here defined value.



#### Image Display Method

![Image Display Method](/docs2/images/editors/preferences/image-display-method.png)

The method that is used to draw textures in the viewport.

### Subdivisions

#### GPU Subdivisions

Enable GPU acceleration for evaluating the last subdivision surface modifier at the bottom of the modifier stack. This greatly improves subdivision performance on playback and evaluation.

## Lights

![Lights](/docs2/images/editors/preferences/lights.png)

The viewport uses different light setups in different situations. You can switch between them in the shading drop down in the 3d view up right.

This tab allows you to customize these light setups. And install custom light setups.

### Studio Lights

![Studio Lights](/docs2/images/editors/preferences/studio-lights.png)

The 3D view uses Solid OpenGL lamps to light the 3D view. You can enable four different light sources here. These lamps does not affect the rendering. Their only purpose is to light the 3D view.

You can turn on or off the lamps. But there should be at least one light enabled.

#### Install

Install an external studio light.

#### Preview Window

![Preview Window](/docs2/images/editors/preferences/preview-window.png)

This window appears when you have a studio light saved, or a new studio light installed.

Down left you can see the name of the saved library. mystudio.sl .

This window gives you a preview of how this studio light looks like in the 3D view then.

Up right you can find two buttons.

##### Delete Studio Light

Deletes the studio light.

##### Copy Studio Light settings to the Studio Light Editor

The editor settings does not update immediately. It shows the default studio light setting. So when you want to edit the studio light, then you want to press this button to update the editor values first.

###### Edit Studio Light

Enable the editing of the studio light setup.

###### Save as Studio Light

Save the current light setup as a studio light setup. Note that this does not export the light, but saves its settings internally in the appdata directory.

###### Use Light

Turn on or off this specific light.

###### Diffuse

**Diffuse** color is the constant color of the lamp.

###### Specular

**Specular** is the highlight color of the lamp.

###### Smooth

Smooth the lighting from this specific light.

###### Direction

Adjust the direction. Click into the field and drag the sphere around until you have your desired light setup.



### MatCaps

![MatCaps](/docs2/images/editors/preferences/matcaps.png)

Matcaps is a special material that can be assigned quickly to preview geometry. Usually matcaps are used while sculpting. You can switch between them in the shading drop down in the 3d view up right.

Install and manage custom matcaps.

### LookDevHDRI's

![LookDevHDRI's](/docs2/images/editors/preferences/lookdevhdri-s.png)

You can light the scene with an environment image instead of lights. This is done with hdri images.

The viewport can do this in realtime when the shading is set to Viewport Shading.

Install and manage custom LookDev HDRI's. Basically every image could do the trick here. But the hdri's uses a special spherical mapping. So you better use hdri images for this purpose.

![LookDevHDRI's](/docs2/images/editors/preferences/lookdevhdri-s-2.png)

## Editing

![Editing](/docs2/images/editors/preferences/editing.png)

Contains the settings around editing. Objects, Data, etc.

### Objects

![Objects](/docs2/images/editors/preferences/objects.png)

#### New Objects

##### Link Materials To

![Link Materials To](/docs2/images/editors/preferences/link-materials-to.png)

Define how materials will be linked to its objects. Almost everything in Bforartists is organized in a hierarchy of data-blocks. A data-block can be thought of as containers for certain pieces of information. For example, the Object data-block contains information about the Object’s location while the Object Data *ObData* data-block contains information about the mesh.

###### ObData

Any created material will be created as part of the ObData data-block.

###### Object

Any created material will be created as part of the Object data-block.



##### Align To

![Align To](/docs2/images/editors/preferences/align-to.png)

###### World

New objects align with world coordinates.

###### View

New object align with view coordinates.

###### Enter Edit Mode

If selected, Edit Mode is automatically activated when you create a new object.

###### Instance Empty Size

Increase or decrease the size of collection empties.



#### Copy on Duplicate Data subtab

![Copy on Duplicate Data subtab](/docs2/images/editors/preferences/copy-on-duplicate-data-subtab.png)

When you duplicate data, then most or all its subpart gets duplicated too. Define which supports should be duplicated when you duplicate an object.

### 3D Cursor

![3D Cursor](/docs2/images/editors/preferences/3d-cursor.png)

#### Surface Project

Use the surface depth to place the 3D cursor. That way you can place the 3D cursor at the surface of an object.

#### Lock Adjust

Place the cursor without a jumping effect at the new location when lock to cursor is used.



### Annotations

![Annotations](/docs2/images/editors/preferences/annotations.png)

#### Default Color

The default color for the annotations pencil.

#### Eraser radius

The eraser radius.



### Weight Paint

![Weight Paint](/docs2/images/editors/preferences/weight-paint.png)

#### Use Custom Colors

![Use Custom Colors](/docs2/images/editors/preferences/use-custom-colors.png)

Bforartists uses by default a gradient that goes from red to green to blue to black to display the different weight at a mesh.

Setup a custom gradient for the colors of a weight paint.

**The + Button** adds a color stop point, which can be moved around. That way you can have more than one color in the gradient.

![Use Custom Colors](/docs2/images/editors/preferences/use-custom-colors-2.png)

**The - Button** removes the currently selected color stop point.

##### Tools Menu

![Tools Menu](/docs2/images/editors/preferences/tools-menu.png)

**Flip Color ramp** flips the color ramp.

**Distribute Stops from Left** distributes the color stops from the left. The position at the right will remain empty.

**Distribute Stops evenly** distributes the color stops evenly across the gradient.

Eyedropper allows you to pick a color from the gradient.

**Reset color ramp** resets the color ramp to the default state.

![Tools Menu](/docs2/images/editors/preferences/tools-menu-2.png)

**Color Mode** is a drop down box to choose the color mode for the gradient.

![Tools Menu](/docs2/images/editors/preferences/tools-menu-3.png)

**Interpolation** is a drop down box to choose the interpolation mode for the gradient.

![Tools Menu](/docs2/images/editors/preferences/tools-menu-4.png)

In the **Color Ramp element** you will see the color ramp with the single color stops. Double click a color stop to open its color picker.

![Tools Menu](/docs2/images/editors/preferences/tools-menu-5.png)

**Choose Active Color Stop** is the stop point of the gradient.

![Tools Menu](/docs2/images/editors/preferences/tools-menu-6.png)

**Position** is an edit box where you can numerically fine tune the position of the currently selected color stop.

**Color Ramp Element** displays the color of the current selected color stop. When you click at it then you can open a color picker to change the color of the current color stop.

##### Background Color

Background color is the same color than the secondary color from the color picker. When you click at it then you can open a color picker to change the secondary color.

##### Gradient Stroke Mode

![Gradient Stroke Mode](/docs2/images/editors/preferences/gradient-stroke-mode.png)

Set the gradient stroke mode.

### Grease Pencil

![Grease Pencil](/docs2/images/editors/preferences/grease-pencil.png)

#### Manhattan Distance

The minimum number of pixels the mouse has to move horizontally or vertically before the movement is recorded.

#### Euclidean Distance

The minimum distance that mouse has to travel before movement is recorded.



### Text

![Text](/docs2/images/editors/preferences/text.png)

#### Auto-close Character Pairs

Automatically close relevant character pairs when typing in the text editor.

### Node Editor

![Node Editor](/docs2/images/editors/preferences/node-editor.png)

#### Noodle Curving

How curved the links (the "noodles") between nodes are drawn. The range is 0 to 10.

Bforartists uses **0** by default, so links are **straight lines**. Straight links make it easy to follow where a link goes in a busy node tree. Raise the value if you prefer soft, curved links.

![Noodle Curving at 0: straight links](/docs2/images/editors/preferences/noodle-curving-0.png)

![Noodle Curving at 5: curved links](/docs2/images/editors/preferences/noodle-curving-5.png)

The setting applies to every node editor: Shader, Geometry Nodes, Compositor and Texture nodes.

> **Note:** Noodle Curving used to be a theme setting. It is a preference now, so a theme preset can no longer change it. Blender uses 4 by default.

#### Auto Offset

Use Auto Offset.

#### Auto Offset Margin

![Auto Offset Margin](/docs2/images/editors/preferences/auto-offset-margin.png)

Minimum distance in the node editor between nodes for auto offsetting.

When you insert a new node between two existing connected nodes, then the two nodes gets pushed to left and right, with an offset. Adjust this offset.

##### Preview Resolution

Resolution used for shader node previews, which are displayed above the nodes.

##### Auto position Viewer Node

Automatically reposition the Viewer node near the selected socket when viewing data.

##### Node Color Blend

Bforartists blends node type color to its body, disable if the color is enabled.



### Video Sequencer

![Video Sequencer](/docs2/images/editors/preferences/video-sequencer.png)

Defaults for the Video Sequencer editor.

#### Clamp Strips by Default

When slipping a strip or adjusting its handles, the movement is clamped to the bounds of the underlying content. This avoids producing extra hold frames or silence at the ends of a strip.

This only sets the default. The behavior can still be switched for a single operation in the Video Sequencer.

#### New Strips

Settings for strips that you add later.

##### Strip Length

The duration of newly added strips that have no length of their own, like Color, Text and Image strips. The value is in seconds. The default is 1 second.

Strips that come from a file with a length, like movies and sounds, always use the length of the file.

##### Connect Movie Strips

Connect new Movie Strips by default if they have multiple channels.

### Outliner

![Outliner](/docs2/images/editors/preferences/outliner.png)

#### Colored Collection Rows

Displays collections in the outliner with a colored line and background. You need to give the collection a color first in the right click menu to show this colored line.

![Colored Collection Rows](/docs2/images/editors/preferences/colored-collection-rows.png)

![Colored Collection Rows](/docs2/images/editors/preferences/colored-collection-rows.png)

### Miscellaneous

![Miscellaneous](/docs2/images/editors/preferences/miscellaneous.png)

#### Sculpt Overlay Color

![Sculpt Overlay Color](/docs2/images/editors/preferences/sculpt-overlay-color.png)

This color button allows the user to define a color to be used in the inner part of the brushes circle when in sculpt mode, and it is placed as an overlay to the brush, representing the focal point of the brush influence.

The overlay color is visible only when the overlay visibility is selected (clicking at the *eye* to set its visibility), and the transparency of the overlay is controlled by the alpha slider located at the brush pop-up, located at the top of the tool shelf, when in sculpt mode.

## Animation

![Animation](/docs2/images/editors/preferences/animation.png)

Contains the settings for the animation editors.

### Timeline

#### Minimum Grid Spacing

![Minimum Grid Spacing](/docs2/images/editors/preferences/minimum-grid-spacing.png)

Adjust the minimum number of pixels between grid lines in a 2D viewport. This affects for example Timeline, Dope sheet, Graph or NLE Editor.

#### Time Code Style

![Time Code Style](/docs2/images/editors/preferences/time-code-style.png)

![Time Code Style](/docs2/images/editors/preferences/time-code-style-2.png)

In Timeline, Dope sheet, Graph and NLE editor you can either display the keyframe number or the time in the timeline. Define how the time gets displayed when you have chosen to display time.

#### Zoom To Frame Type

![Zoom To Frame Type](/docs2/images/editors/preferences/zoom-to-frame-type.png)

Timeline, Dope sheet, Graph and NLE. Define how zooming to frame focuses around current frame.

#### Advanced subpanel

![Advanced subpanel of the Timeline panel](/docs2/images/editors/preferences/timeline-advanced.png)

Settings you rarely need to change. The subpanel is closed by default.

##### Allow Negative Frames

Lets you set the current frame to a negative number, so the playhead can go before frame 0. This is handy when an animation needs a run-up before the shot starts, or when you line up imported data that starts below zero.

The warning under the checkbox is always shown, so you see it before you turn the option on.

> **Warning:** Negative frames can cause issues with audio playback and with exporters. If you run into problems there, move the animation so it starts at frame 0 or later.

#### Keyframes

![Keyframes](/docs2/images/editors/preferences/keyframes.png)

##### Default Key channels

Define which channels are recorded by default In case no keyingset is defined.

##### Visual Keying

When an object is using constraints, the objects property value doesn't actually change. *Visual Keying* will add keyframes to the object property, with a value based on the visual transformation from the constraint.



##### Only Insert Needed

With Auto it will only insert keyframes if the value of the property is different.

If there is a keyframe on the current frame, and it has no changes, it will skip recording over the keyframe.

If there is no keyframe, and it has no changes, skip recording the keyframe.

###### Auto Keyframing subpanel

###### Show Warning

Displays a warning at the top right of the *3D View*, when moving objects, if *Auto Keyframe* is on.

###### Only Insert Available

This will only add keyframes to channel F-Curves that already exist.

###### Enable in new scenes

Automatic keyframe insertion for objects and bones as Default setting for new scenes.



#### F-Curves

![F-Curves](/docs2/images/editors/preferences/f-curves.png)

##### Unselected Opacity

The amount that unselected F-curves stands out from the background in the Graph Editor.

##### Default Smoothing Mode

![Default Smoothing Mode](/docs2/images/editors/preferences/default-smoothing-mode.png)

Auto handle smoothing mode for new added curves. None or Continuous accelleration.

##### Default Interpolation

![Default Interpolation](/docs2/images/editors/preferences/default-interpolation.png)

This controls how the state between two keyframes is computed. Default interpolation for new keyframes is Bezier which provides smooth acceleration and de-acceleration whereas Linear or Constant is more abrupt.

##### Default Handles

![Default Handles](/docs2/images/editors/preferences/default-handles.png)

The default handle types for F-Curves.

###### XYZ to RGB

Color for X, Y or Z animation curves (location, scale or rotation) are the same as the color for the X, Y and Z axis.

###### Channel Group Colors

Use animation channel group colors. Uses the bone group colors.

###### Only Show Selected F-Curve Keyframes

Just show the keyframes from the selected curves only.

###### F-Curve High Quality Drawing

Display the curves in highest quality.



## Extensions

![Extensions](/docs2/images/editors/preferences/extensions.png)

In this section you can manage the availability of online add-ons, asset libraries and themes. Blender has an online repository with it. And you can download the ones that you need.

A theme allows you to customize the colors of the user interface. An extension add-on is external software written by other developers. Add-ons are a way to extend the core functionality of Bforartists. Bforartists already comes with lots of extensions add-ons. Some already activated. Here you can manage them, and add even more extension add-ons if required.

> **Note:** All add-ons are generally compatible with Bforartists. Please note, however, that we are always one release version ahead of Blender. We merge our code from the Blender main branch. This means that when Blender releases version 4.1, for example, we've already been using version 4.2 of Blender for at least a month. Blender switches to a release branch one month before release and then develops the next version in the main branch. This means that some add-ons might not work because they've become too old. And there is little that we can do here.

Some addons and themes are included. Some addons and themes can now be downloaded externally when you opt-in to Allow Online Access. And this is what the Extensions tab is good for.

![Extensions](/docs2/images/editors/preferences/extensions-2.png)

> **Note:** Bforartists comes with some add-ons that are required by Bforartists to work properly. You will see a warning in those addons. Don't turn them off. If off, vital parts of Bforartists will not longer work, ei the toolbar settings.

### Search Extensions

You need to have online access granted so that you can see and search the available themes and/or addons.

### Type tabs

![Type tabs](/docs2/images/editors/preferences/extensions-type-tabs.png)

The tabs show all extensions, or only **Add-ons**, **Asset Libraries** or **Themes**. Asset Libraries lists the extensions that bring asset libraries.

### Filter Extensions

![Filter Extensions](/docs2/images/editors/preferences/filter-extensions.png)

Filters the extensions list by tags and repositories, so you find extensions and themes for one area of work faster.

The funnel button turns the filter on or off. While the filter is on the funnel is plain, while it is off the funnel is crossed out in red and the list shows all extensions. The arrow next to it opens the filter settings. They are greyed out while the filter is off.

#### Filter Extensions Settings Dropdown

##### Dropdown – Repository Filter

Filters extensions by repository source. Selecting a repository updates the tag list and extension visibility accordingly.

##### Show Tags

**All** checks every tag in the list, **None** unchecks them all.

##### Tag List (Checkboxes)

Each tag stands for a functional area, for example 3D View, Mesh or Render. The list shows extensions that have at least one checked tag. It holds the tags of the extensions that are installed or offered by the repositories.

### Repositories

![Repositories](/docs2/images/editors/preferences/repositories.png)

Manage the extension repositories.

Extensions are managed in so called repositories. A place where the addons are stored. This includes the online sources, but also where the addons are stored at your local installation.

### Repository List

![Repository List](/docs2/images/editors/preferences/repository-list.png)

The list of currently available repositories.

extensions.blender.org is the official extension repository from Blender, which we rely at. It is online.

User Default is the offline default repository. This includes the core addons and the addons that you have installed.

#### Enable

Enable the repository.

#### URL field

In case the selected repository is a online source you will see the URL property to this repository. You can also edit this URL here.



### Add

![Add](/docs2/images/editors/preferences/add.png)

Add a repository.

#### Add Remote Repository

![Add Remote Repository](/docs2/images/editors/preferences/add-remote-repository.png)

Add a repository from an online source. It should ideally contain extensions. A dialog will pop up.

##### Add New Extension Repository dialog

—

##### URL

The url for the online repository

##### Check for Updates on Startup

Check if updates are available.

##### Authentification

For addons that requires an authentification.

###### Requires Access Token

Enable Requires Access Token.

###### Secret

The secret password for the authentification.



#### Custom Directory

`Use a custom install directory. By default it installs in \AppData\Roaming\Bforartists\Bforartists\VERSIONNUMBER\scripts\addons`

VERSIONNUMBER stands for the Blender version number here.

`Note that the custom directory needs still to be in the \AppData\Roaming\Bforartists\Bforartists\VERSIONNUMBER\ path.`

##### Custom Directory

The custom directory that you want to use.

###### Create

Create the new repository.

###### Cancel

Cancel.



#### Add Local Repository

![Add Local Repository](/docs2/images/editors/preferences/add-local-repository.png)

Add a local repository.

##### Name

The name of the repository

##### Use Custom Directory

`Use a custom install directory. By default it installs in \AppData\Roaming\Bforartists\Bforartists\VERSIONNUMBER\scripts\addons VERSIONNUMBER stands for the Blender version number here. Note that the custom directory needs still to be in the \AppData\Roaming\Bforartists\Bforartists\VERSIONNUMBER\ path.`

##### Custom Directory

The custom directory that you want to use.

##### Create

Create the new repository.

##### Cancel

Cancel.



### Remove

![Remove](/docs2/images/editors/preferences/remove.png)

Remove the chosen repository.

### Remove Repository

![Remove Repository](/docs2/images/editors/preferences/remove-repository.png)

Removes the repository from the repository list. But keeps the files locally.

#### Remove Repository & Files

![Remove Repository & Files](/docs2/images/editors/preferences/remove-repository-and-files.png)

Removes the repository from the repository list. And removes the local files too.

### Refresh Remote

![Refresh Remote](/docs2/images/editors/preferences/refresh-remote.png)

Refreshes the content. You must be online to set the menu item to active.

### Active Extension Repository

![Active Extension Repository](/docs2/images/editors/preferences/active-extension-repository.png)

You must be online to set the menu items to active.

#### Install Available Updates

Install all available updates. Note that this feature requires to allow online access. Also note that this feature works at the selected repository only.

#### Force Unlock Repository

Remove the repository file-system lock in case it is locked.



### Check for Updates on Startup

In case the selected repository is an online source you will see the Check for Updates on Startup properties to this repository.

Checks for available updates. And notifies you about it in the list of extensions then. You can also turn on the Extensions Updates notification in the footer.

### Advanced Subpanel

Adjust settings for the repositories.

![Advanced Subpanel](/docs2/images/editors/preferences/advanced-subpanel.png)

![Advanced Subpanel](/docs2/images/editors/preferences/advanced-subpanel-2.png)

![Advanced Subpanel](/docs2/images/editors/preferences/advanced-subpanel-3.png)

The content differs, dependant of the chosen repository.

#### Custom Directory

`Use a custom install directory. By default it installs in \AppData\Roaming\Bforartists\Bforartists\VERSIONNUMBER\scripts\addons VERSIONNUMBER stands for the Blender version number here. Note that the custom directory needs still to be in the \AppData\Roaming\Bforartists\Bforartists\VERSIONNUMBER\ path.`

#### Directory

The custom directory that you want to use.

##### Browse

Browse for the directoriy that you want to use



#### Source

![Source](/docs2/images/editors/preferences/source.png)

Select if the repository is a system directory, or a user directory. Normally this updates automatically when you use a system or a user directory in the list above. But here you can customize it.

##### Authentification

For addons that requires an authentification.

###### Requires Access Token

Enable Requires Access Token.

###### Secret

The secret password for the authentification.

##### Module

The unique module identifier. It identifies the repositories.



### Extensions Settings

![Extensions Settings](/docs2/images/editors/preferences/extensions-settings.png)

#### Visit extensions website

Opens the Blender extension page in a web browser.

##### Install Available Updates

Install all available updates. Note that this feature requires to allow online access.

##### Refresh Remote

Check if updates for extensions are available for the online extensions. Note that this feature requires to allow online access. Also note that this feature works on ALL repositories.

#### Install from Disk

You can optionally also install addons and extensions from a disk location using the install from disk operators.

##### Refresh Local

Refresh local extensions to apply changes. Note that this feature works on ALL repositories.

#### Legacy Add-ons / Pre-downloaded Extensions

Install or remove the add-ons that ship with Bforartists, as classic add-ons or as extensions. See *Working offline* below.



### Allow Online Access

Allow internet access to download extensions. Bforartists may access configured online extension repositories to download and update. And installed third party extensions may access the internet for their own functionality.

### Online Extensions

![Online Extensions](/docs2/images/editors/preferences/online-extensions.png)

An explicit dialog suggests that to access Extensions, you must allow internet access. This is so you can download and work with the online Blender extensions repository.

To install extensions from the internet, internet access is required. You can adjust this later from the “System” preferences in the Network panel. Once you have allowed online access, you will access the default Blender extensions website with free addons and themes.

#### Working offline: Legacy Add-ons or Pre-downloaded Extensions

Bforartists ships with a big set of add-ons, so you can use them without ever going online. You get them in one of two forms, and you choose with the two buttons under **Continue Offline / Allow Online Access**.

##### Install Legacy Add-ons

Gives you the classic built-in add-ons. They show up in the Add-ons tab, just like before.

##### Install Pre-downloaded Extensions

Gives you the same tools as Extensions, copied from your Bforartists folder. Pick this one if you plan to go online later: they then update like any other extension.

##### Remove Legacy Add-ons / Remove Pre-downloaded Extensions

Once installed, the button turns into **Remove**, so you can undo your choice. Removing the Pre-downloaded Extensions only removes the ones that came with Bforartists. Extensions you installed yourself from the internet stay.

> **Tip:** Use one or the other, not both. Install Legacy Add-ons is greyed out while the Pre-downloaded Extensions are installed. If you switch, disable a Legacy Add-on before you enable its Extension.

You find the same buttons in the **Missing Built-in Add-ons** panel and in the Extension Settings menu, so you can change your mind any time.

#### Continue Offline

Closes the dialog. Note that you can always (re) enable the online access from the Extension settings menu.

#### Allow Online Access

![Allow Online Access](/docs2/images/editors/preferences/allow-online-access.jpg)

Allow Bforartists to access the internet to load and display and also install available online add-ons and themes. You will see a list of all available online extensions then.

![Allow Online Access](/docs2/images/editors/preferences/allow-online-access.png)

> **Note:** y*ou can change your choice afterwards in the System preferences.*

Also that you can also install extensions from disk or drag and drop extensions to install from disk when you are offline.

### Repository Acccess Errors

![Repository Acccess Errors](/docs2/images/editors/preferences/repository-acccess-errors.png)

In case you have added an invalid online repository you might be faced with a warning. You might want to fix the invalid extension repository then.

> **Note:** Bforartists doesn't host extensions. This URL was just added for demonstration purposes.


## Add-ons

![Add-ons](/docs2/images/editors/preferences/add-ons.png)

Manage the available addons. Note that for online addons you head over to the Extensions tab, and install it from there. The not installed but available online addons will not show here.

### Drag and Drop

One of the methods to install an addon is to drag an extension zip file from the internet or from the computer into Bforartists from the operating system expolorer. This will automatically install and activate the addon or theme extension.

### Search field

Search for specific addons.

#### Enabled only

Just display the enabled addons.

#### Install from Disk

You can install addons and extensions from a disk location. It will open a file browser where you can locate and load your add-on.

![Install from Disk](/docs2/images/editors/preferences/install-from-disk.png)

##### Extension Tags

Filter the content by tags.

##### Refresh Local

Refresh the local add-ons. Any probems will be reported.



### List of Addons

![List of Addons](/docs2/images/editors/preferences/list-of-addons.jpg)

The actual list with the addons.

The addons with the warning sign is no error. It marks the bforartists legacy addons that are built in. But may have a conflict with the online version then.

## Asset Libraries

![Asset Libraries](/docs2/images/editors/preferences/asset-libraries.png)

The asset libraries that the Asset Browser and the asset shelves use. In Bforartists 5.3 this section sits in the Extensions group, after Add-ons, because extensions can also provide asset libraries. Before, it was part of File Paths.

To change the path simply type in a path, or use the path picker at the end.

To add a new path to an asset library click at the + button below the list.

To remove a path click at the X button at the end.

### Asset List

The list of available asset libraries. You can deactivate and activate single libraries.

#### Add

Add a new asset library to the asset list. You choose the kind of library first:

- **Add Remote Asset Library**: A library that comes from an online repository. Bforartists lists its assets and keeps them up to date from the URL.
- **Add Local Asset Library**: A folder on your computer or network. You manage its files yourself.

#### Remove

Remove the selected library from the asset list.

#### Move Up/Down

Move the selected library up or down the list. This is available for remote libraries. The order of the list sets the order in which the libraries appear in the Asset Browser.

#### Path

The path to the current selected asset library. Only local libraries have a path.

### Remote Libraries

A remote library shows its online settings below the list instead of a path.

![Remote asset library with the Authentication settings](/docs2/images/editors/preferences/asset-libraries-remote.png)

#### Repository URL

The web address of the online repository the library comes from. The field turns red while it is empty. Libraries that come from an extension show the URL of the extension and you can't edit it here.

#### Advanced

A collapsed subpanel for online libraries that need you to sign in. The **Authentication** settings sit indented below its label, in line with the other settings.

##### Requires Access Token

Turn this on when the online library asks for a personal access token before you can download from it.

##### Secret

Your personal access token. The lock icon shows closed once a token is stored, and the field turns red while the token is still missing.

### Include Online Essentials

Shows when the Essentials library is selected. Adds the online assets to the Essentials library. Downloading them needs **Allow Online Access** in the System section, under Network.

### Import Method

![Import Method](/docs2/images/editors/preferences/import-method.png)

How to import the assets from the asset library into the scene.

#### Append (Reuse Data)

Imports the assets as a copied data. The data is fully imported, and not linked to the asset library. This method reuses existing materials or meshes.

#### Append

Imports the assets as a copied data. The data is fully imported, and not linked to the asset library. This method also imports every material and mesh from scratch, and can create duplicated redundant data.

#### Link

Links the assets to the assets in the asset library. The data is linked to the asset library. When you remove the asset library then the linked data is also removed.

#### Pack

Links the asset and packs it into your current file. Your file keeps the asset unchanged, even when the library changes or is no longer available.


### Relative Path

Use relative paths when linking from this library.

### Libraries from extensions

Extensions can bring their own asset libraries, often online ones. They are listed under the extension repository they come from. Their name and URL show **Defined by the extension repository** and can't be edited here, and they use the access token of that repository, so you sign in only once.

You can install an extension that has asset libraries by dropping its ZIP file into Bforartists, like any other extension.


## Themes

![Themes](/docs2/images/editors/preferences/themes.png)

The **Themes** tab allows you to customize interface appearance and colors. There are various elements that can be themed.

Any change here will appear in real-time on your screen in the corresponding editor.

![Themes](/docs2/images/editors/preferences/themes-2.png)

To change a color for a UI element, simply click at one of the color fields. A color dialog will open up to choose a new color.

### Presets

![Presets](/docs2/images/editors/preferences/presets.png)

Bforartists comes with several theme presets. You can choose between them in the drop down box. Don't forget to save the user settings to make the change to the new preset permanent.

#### Create new Theme

![Create new Theme](/docs2/images/editors/preferences/create-new-theme.png)

To create a new theme, click the *+* button next to the preset selection drop-down and enter a name. This will save the theme to an XML file in the *./scripts/presets/interface_theme/* sub directory of one of the configuration directories.

![Create new Theme](/docs2/images/editors/preferences/create-new-theme-2.png)

![Create new Theme](/docs2/images/editors/preferences/create-new-theme-3.png)

To share the new created theme you have to copy it from that folder. This XML file can then be loaded as a theme at another computer with Bforartists installed.

#### Remove Theme

![Remove Theme](/docs2/images/editors/preferences/create-new-theme.png)

To remove a custom theme, click the *-* button next

#### Save Theme

To save changes to a custom theme, click on the save icon.

### Install

![Install](/docs2/images/editors/preferences/install.png)

Install an external theme. This button will open a file browser.

### Reset

Resets all made changes, and resets the current theme to its initial state.

### List of Editors

The list of the editors that you can theme. Every editor can have its own theming.

![List of Editors](/docs2/images/editors/preferences/list-of-editors.png)

#### User Interface

Controls the global look of Blender’s UI—buttons, panels, headers, and background colors across all editors.

> **Note:** The font sizes and weights are no longer part of the theme. You find them in the **Font Style** subpanel of the Interface tab, under Text Rendering.

##### Editor & Widgets subpanel

![Editor & Widgets subpanel](/docs2/images/editors/preferences/editor-and-widgets-subpanel.png)

The borders and outlines of the editors, the shadow of panels and menus, and the look of the widgets: emboss, text cursor, links and the shadow under the interface text.

###### Text Shadow

A shadow under **all interface text**, to make it easier to read on busy or light backgrounds. One setting covers every kind of text: labels, buttons, menus and panel titles.

- **None:** text without a shadow. This is the Bforartists theme default.
- **Small:** a soft shadow with a small blur. The Blender Dark preset uses this.
- **Large:** a soft shadow with a large blur.
- **Outline:** a thin outline around the characters.

The two settings below only show when Text Shadow is not None.

###### Shadow Color

The color of the text shadow. The alpha value sets how strong it is: at 0 the shadow is invisible, and the Offset field is greyed out.

###### Offset

How far the shadow is moved from the text, in pixels: **X** to the right, **Y** up. The range is -10 to 10 on each axis. Negative values move it left or down.

> **Note:** This one Text Shadow setting replaces the shadow settings that each text style had before.

#### Color Sets

Groups the color lists you pick from by name in other editors. It has three subpanels:

- **Bone Color Sets:** the colors you can give to bones, useful for rigging and animation clarity.
- **Collection Colors:** the color tags for collections in the Outliner, to organize the scene at a glance.
- **Sequencer Strip Color Tags:** the color tags for strips in the Video Sequencer.

#### Regions

Handles the common region areas like the Asset Shelf, channels, scrubbing and marker settings, toolbars and sidebars.

#### Common

Handles shared UI elements like animation and curve settings.

#### 3D Viewport

Controls mesh display, overlays, selection highlights, and shading in the main modeling and animation workspace.

#### Dope Sheet / Timeline

Defines keyframe colors, channel backgrounds, and marker styles for animation timelines.

#### File / Asset Browser

Sets visual styles for file lists, asset previews, and tag indicators in the browser interface.

#### Graph Editor / Drivers

Colors for animation curves, handles, and driver indicators—essential for fine-tuning motion.

#### Image / UV Editor

Controls UV line colors, grid backgrounds, selection highlights, and image overlays.

#### Info

Styles the header and system log messages, including warnings, errors, and notifications.

#### Movie Clip Editor

Customizes tracking marker colors, clip overlays, and annotation visuals for motion tracking workflows.

#### Node Editor

Defines node socket colors, wire colors, backdrop shading, and node selection highlights. How curved the wires are is set with **Noodle Curving** in the Editing tab, Node Editor panel.

#### Nonlinear Animation

Sets strip colors, selection highlights, and timeline overlays in the NLA editor for layered animation.

#### Outliner

Controls tree view colors, selection highlights, and hierarchy lines for scene organization.

#### Preferences

Applies theme settings to the Preferences window itself, including tabs and panels.

#### Properties

Styles the Properties editor, which includes modifiers, materials, constraints, and more.

#### Spreadsheet

Controls cell background, grid lines, and selection colors for data views and attribute inspection.

#### Text Editor

Defines syntax highlighting, background, cursor, and line number colors for scripting and notes.

#### Top Bar

Customizes the global top menu bar and tool headers for consistent branding or visibility.

#### Video Sequencer

Sets strip colors, waveform display, and timeline elements for video editing workflows.



## Input

![Input](/docs2/images/editors/preferences/input.png)

This tab contains some input related settings.

### Keyboard

#### Emulate Numpad

Laptops usually doesn't have Numpad keys. Choose to use the number keys above the letters as Numpad keys.

#### Default to advanced numeric input

When entering numbers while transforming default to advanced mode for full math expression evaluation.



### Mouse

![Mouse](/docs2/images/editors/preferences/mouse.png)

#### Emulate 3 Button Mouse

In the Windows world 3 button mouses are common. But Apple for example has a single mouse button. Bforartists can emulate a 3 button mouse. The third mouse button will then be emulated by a key combination.


|  |  |  |
| ----- | --------- | -------------------------------------------- |
| *LMB* | *LMB* | *LMB* (mouse button) |
| *MMB* | *Alt-LMB* | *Alt-LMB* (Option/Alt key + mouse button) |
| *RMB* | *RMB* | *Cmd-LMB* (Command/Apple key + mouse button) |


Mouse/Keyboard combinations referenced in this manual can be expressed with the combinations shown in the table. For example, *MMB* drag becomes *Alt-LMB* drag. *Shift-Alt-RMB* becomes *Shift-Alt-Cmd-LMB* on a single-button mouse.

### Tablet

![Tablet](/docs2/images/editors/preferences/tablet.png)

This panel contains some tablet related settings.

#### Tablet API

![Tablet API](/docs2/images/editors/preferences/tablet-api.png)

Choose which API Bforartists should choose for the pressure sensitivity of your tablet.

##### Max Threshold

The raw input pressure value which is interpreted as 100 % by Bforartists.

##### Softness

Adjust the pressure softness of the low pressure response onset using a gamma curve.



### Touchpad

![Touchpad](/docs2/images/editors/preferences/touchpad.png)

#### Multi Touch Gestures

Use multi touch gestures for navigation with touchpad instead of scroll wheel emulation.

### NDOF

![NDOF](/docs2/images/editors/preferences/ndof.png)

You can use a 3D mouse in Bforartists. Here you find some 3D mouse related settings.

#### Pan Sensitivity

Adjust the pan sensitivity.

#### Orbit Sensitivity

Adjust the orbit sensitivity

#### Deadzone

The initial movement that is needed before the movement gets recognized.

#### Navigation

Choose the navigation style between Free and Orbit.

#### Rotation

Adjust in what style you rotate the 3D View. Turntable and Trackball navigation reacts a bit different. Turntable navigation tries to hold the horizon line while rotation. Turntable rotation rotates also the horizon line.

#### Show Navigation Guide

Display the axis and center during rotation.

#### Invert Zoom

Zoom using opposite direction.

#### Lock Camera Pan/Zoom

Pan / Zoom the camera view instead of leaving the camera view when orbitting.

#### Pan Swap Y and X Axes

Pan uses up - down instead of forward - backward

#### Invert Axis Pan

The invert axis for panning. Inactive axis are not inverted.

#### Orbit

The axis to orbit around when panning.

#### Fly / Walk

##### Lock Horizon

Keep horizon level while flying with 3D mouse.

##### Helicopter Mode

Using up/down directly controls the Z position in the 3D viewport.



## Navigation

![Navigation](/docs2/images/editors/preferences/navigation.png)

The navigation section contains the settings for navigating in the 3D view.

### Orbit & Pan

#### Orbit Method

Adjust in what style you rotate the 3D View. Turntable and Trackball navigation reacts a bit different. Turntable navigation tries to hold the horizon line while rotation. Turntable rotation rotates also the horizon line.

#### Orbit around selection

The selected object becomes the rotation center of the viewport. When there is no selection the point of the last selection will be used.

##### Auto Perspective

With Auto perspective off when you switch to one of the side views, then the chosen orthographic or perspectivic view is kept. Means when you have the distorted perspectivic view, and switch to top view, then your mesh will be perspectivic distorted here too. With Auto Perspective the view in the side views will be orthographic, and not perspectivic, no matter what View Persp/Ortho is chosen.

##### Auto Depth

Use the depth under the mouse to improve view pan, rotate, zoom functionality.

##### Smooth View

The switch to change to another view is animated. Adjust the length of time the animation takes when changing the view with the Numpad (Top/Side/Front/Camera...). A value of zero will remove the animation, and immediately switch to the chosen view.

##### Rotation Angle

Rotation step size in degrees, when **Numpad4**, **Numpad6**, **Numpad8**, or **Numpad2** are used to rotate the 3D View.



### Zoom

![Zoom](/docs2/images/editors/preferences/zoom.png)

#### Zoom Method

![Zoom Method](/docs2/images/editors/preferences/zoom-method.png)

Adjust the zoom style.

##### Continue

The *Continue* zooming option allows you to control the speed (and not the value) of zooming by moving away from the initial click point. Moving up from the initial click-point or to the right will zoom out, moving down or to the left will zoom in. The further away you move, the faster the zoom movement will be.

##### Dolly

*Dolly* zooming works similarly to *Continue* zooming except that zoom speed is constant.

##### Scale

*Scale* zooming depends on where you first click in the view.



#### Zoom Axis

![Zoom Axis](/docs2/images/editors/preferences/zoom-axis.png)

With Vertical moving up zooms out and moving down zooms in. With Horizontal moving left zooms in and moving right zooms out.

##### Invert Mouse Zoom Direction

Inverts the Zoom direction for **Dolly** and **Continue** zooming.

##### Invert Wheel Zoom Direction

Inverts the direction of the mouse wheel zoom.

##### Zoom to Mouse Position

When enabled, the mouse pointer position becomes the focus point of zooming instead of the 2D window center.



### Fly & Walk

![Fly & Walk](/docs2/images/editors/preferences/fly-and-walk.png)

Fly and walk are special navigation modes. They can be found in the Navi menu. The Fly & walk section also contains some settings from the View navigation style, since this style uses elements from walk and fly navigation too.

#### View Navigation

![View Navigation](/docs2/images/editors/preferences/view-navigation.png)

Adjust how the View navigation in the 3D view behaves. You can choose between walk and fly.

#### Walk

![Walk](/docs2/images/editors/preferences/walk.png)

##### Reverse Mouse

Reverse the mouse movement when you move upwards or downwards

##### Horizontal Lock

Locks horizontal movement in Walk Mode, keeping the viewpoint level and aligned with the ground. This ensures stable navigation within scenes, preventing any vertical shifts and maintaining a consistent horizontal plane. This is a Bforartists exclusive feature.

##### Mouse Sensitivity

Adjust how strong the viewport movement reacts to the mouse movement

##### Teleport Duration

Adjust the teleport duration when teleporting in navigation mode.

##### Walk Speed

Adjust the walk speed

##### Speed Factor

Adjust the run speed.



#### Gravity

Choose if the virtual character, your point of view, uses gravity.

##### View Height

Adjust the height of the point of view for your virtual character. This setting requires to have Gravity on.

##### Jump Height

Adjust the maximal jump height for your virtual character. This setting requires to have Gravity on.



#### Fly

![Fly](/docs2/images/editors/preferences/fly.png)

Fly has no further settings.

## Keymap

![Keymap](/docs2/images/editors/preferences/keymap.png)

The key map allows you to customize how Bforartists reacts to mouse and keyboard, and change key map entries. All Input behavior is defined in the key map.

### Header

![Header](/docs2/images/editors/preferences/header.png)

The top of the Keymap tab has two rows. The first row holds the key config, Undo and Redo, Import and Export. The second row holds the search and the filters.

#### Key Configs

![Key Configs](/docs2/images/editors/preferences/key-configs.png)

![Key Configs](/docs2/images/editors/preferences/key-configs-2.png)

A drop down menu to choose existing key maps. The + button at the right adds a new key map. The current configuration will then be saved as a new key map.

##### Import

Import an external key map. This opens up a file selector to choose the python file.

##### Export

Export a key configuration python file from Bforartists.

#### Undo and Redo

![Undo and Redo](/docs2/images/editors/preferences/keymap-undo-redo.png)

Take back a change in the Keymap tab, or do it again. The two buttons sit beside the key config. They are greyed out when there is nothing to undo or redo.

Undo and Redo cover changed keys and settings, shortcuts that you switch off, add, remove or restore, and restored key maps. This includes shortcuts of add-ons. A change that touches many shortcuts at once, like Set Key in the Quick Shortcuts, is one step.

The history lasts for the session only and keeps the last 50 steps. It is cleared when add-ons or key map settings rebuild the shortcuts: when you enable or disable an add-on, choose another key config, or change an option like Emulate 3 Button Mouse.

> **Tip:** **Ctrl+Z** and **Ctrl+Shift+Z** do the same while the mouse is over the shortcut list or the tab list of the Preferences. With nothing left to undo, you get a message and the scene stays as it is.

#### Search

![Search row](/docs2/images/editors/preferences/keymap-search-row.png)

The second row finds shortcuts. It has the Name and Key-Binding buttons, the back arrow, the search field and the filters.

##### Filter Type

Define if you want to search for a tool name or for a hotkey. The Name button searches by the name of the tool or operator. The Key-Binding button, with the keyboard icon, searches by the key: press the key combination you look for, and the list shows the shortcuts that use it.

##### Search Field

Enter a search string. The search works together with the filters.

##### Back Arrow

The arrow stands in front of the search field. It goes one level up in the list you are in: from one conflict to the list of conflicts, from the key list of a Quick Shortcut to the list you came from (with your search text), and from a filtered list to all shortcuts. It is greyed out when all shortcuts are shown.

#### Filters

![Filter dropdown with the switch on](/docs2/images/editors/preferences/keymap-filter-popover.png)

A search lists the shortcuts of every editor. The filters narrow the list down, in the same way as the filters of the File Browser. The funnel at the end of the search row is the switch. The arrow beside it opens the dropdown with the filters.

![Filter dropdown with the switch off](/docs2/images/editors/preferences/keymap-filter-popover-off.png)

With the switch off, the rows of the dropdown are greyed out but keep their ticks. Ticking a row does not turn the switch on. With the switch on, the ticked filters decide what is listed. The filter settings last for the session only.

##### Add-ons

Lists only the shortcuts that add-ons have added, grouped by key map. This is the quick way to see what an add-on has taken. In the normal tree, the rows of add-on shortcuts show the name of the add-on too.

![Shortcuts of add-ons](/docs2/images/editors/preferences/keymap-addons-filter.png)

A shortcut that you add yourself is not listed, even when it uses an operator of an add-on.

##### Conflicts

Lists only the shortcuts that use the same key as another shortcut, so one of them may never run. It is ticked from the start, so the first click on the funnel lists the conflicts. The line above the list reads Conflicts and the number. See [Shortcut Conflicts](#shortcut-conflicts) for what the markers mean.

##### Sections

![Filter by section](/docs2/images/editors/preferences/keymap-section-filter.png)

Below Add-ons and Conflicts, under the Sections label, the dropdown lists 15 sections, each with an icon and a checkbox. They are all ticked by default: Window & Interface, 3D View, Animation, Image & UV, Node Editor, Video Sequencer, Movie Clip, Grease Pencil, Outliner, Properties, File Browser, Text & Console, Spreadsheet, Modal & Tools and Other. Only the ticked sections are listed. The tree, the search results, the Add-ons and Conflicts lists and Set Key for All Shown use the ticked sections only.

The All and None buttons tick or untick every section. This is the quick way to look at one editor without scrolling past all the others: click None, tick the section, and search. A key map that belongs to two editors, for example Image Paint, is listed when either section is ticked.

#### Breadcrumb

![Breadcrumb](/docs2/images/editors/preferences/keymap-breadcrumb.png)

When a filter is on, the line below the search row shows where you are, in the style of the path in the Node Editor. For example All Shortcuts, Conflicts, One conflict. The earlier entries are buttons. All Shortcuts goes to the top level and turns the switch off if a filter would still narrow the list. The plain tree and a plain search show no breadcrumb.

Clicking a [conflict marker](#conflict-marker) opens a temporary view of that one conflict across all sections. It changes no tick and not the switch.

#### Set Key for All Shown

When a search or a filtered list shows two or more shortcuts, the button Set Key for All N Shown stands at the right of the line below the search row. N is the number of listed shortcuts that can take a key. The button opens the same [Set Key](#set-key) dialog as the Quick Shortcuts, so you can give one key to many shortcuts in one step.

Not every listed shortcut starts ticked in the dialog. A search by name ticks only the shortcuts whose name holds the searched words as whole words. Shortcuts of the mouse and shortcuts that are turned off are listed, but start unticked. The dialog says how many are unticked and why.

The button is not shown for the Conflicts filter without a search, and not in the view of one conflict. One key for all the shortcuts of a conflict would not resolve it.

### Quick Shortcuts

![Quick Shortcuts](/docs2/images/editors/preferences/keymap-quick-shortcuts.png)

Common actions like Move, Select All or Delete have one shortcut for each editor and mode. The Quick Shortcuts panel below the search row lists 22 of these actions with their key, in the groups Selection, Transform, Edit, Visibility, View and General. Change a key here to change it in every editor and mode that uses the action, in one step, instead of editing a dozen or more rows. The panel is closed by default. A search or a filter hides it.

A key button shows Mixed when the editors do not agree on one key. A button with the list icon then stands beside it and lists the shortcuts of the action. A greyed out button shows None when the key map has no shortcut for the action. The keys stand in the same columns in every group: three in a wide editor, two or one in a narrow one.

> **Note:** Orbit, Pan and Zoom of the views are not in the panel. They have several shortcuts per editor (a drag, a press, the trackpad), so one row per action would not show the one in use. Change them in the key map of the editor.

#### Set Key

![Set Key dialog](/docs2/images/editors/preferences/keymap-set-key-dialog.png)

Click a key in the panel to open the Set Key dialog. Click the New Key field and press the new key or key combination. The dialog then reads what will happen: how many shortcuts change, and whether another shortcut already uses the key. Click Set Key to confirm, or Cancel to leave everything as it was. One confirm is one step for Undo.

![Set Key dialog with a conflict](/docs2/images/editors/preferences/keymap-set-key-dialog-conflict.png)

When the key is in use, the dialog lists the shortcuts that already have it, so you see what you would clash with before you confirm.

##### Show the Shortcuts

![Set Key dialog with the list](/docs2/images/editors/preferences/keymap-set-key-dialog-list.png)

Opens the list of the shortcuts that get the new key, with the editor or mode, the action and the current key. Untick a shortcut to let it keep its key. A long list has pages: the page field is at the right, with the page label in front of it.

##### Shortcuts that keep their key

Two kinds of shortcuts are left alone, so nothing is lost by accident. Shortcuts that Bforartists would remove as a duplicate of another shortcut keep their key. Shortcuts that would end up on the same key as another shortcut of the list in one editor keep their key too, unless you tick the checkbox that offers to change them as well. The report after you confirm names every such case.

### Key Map Tree

![Key map tree](/docs2/images/editors/preferences/keymap.png)

Below the Quick Shortcuts, the key maps are listed as a tree, one entry for each editor, mode or tool. Every group shows an icon, in the tree and in the search results: its own, else the one of its editor, else the one of its parent group. So the editor or mode you look for is found at a glance. A few groups keep a dot because no icon fits yet, for example Gesture Polyline and Standard Modal Map.

Asset Shelf stands after User Interface. It holds the shortcuts of the pose library on the asset shelf.

#### Other

![Other at the end of the tree](/docs2/images/editors/preferences/keymap-tree-end.png)

The entry Other at the end of the tree lists every key map that is in no other entry, so no key map is ever hidden, also one that a later version adds. It can be collapsed, and it is not drawn when it would be empty. Today it holds five key maps that no tool uses, for example the mask tools of the Image Editor. They show a greyed Not used by any tool after the name, and changing their shortcuts has no effect. The note goes away by itself once a tool uses the key map.

In the [Sections](#sections) filter, the section Other shows this entry. A key map under Other also shows with the section of its own editor, for example 3D View or Image & UV.

### Key map Editor

The Key map editor is the list where the single inputs are defined. Every input can have several specific operator settings in the lower area. The upper area defines the general things like the key combos. The lower area those operator specific settings.

![Key map Editor](/docs2/images/editors/preferences/key-map-editor.png)

Normally you don't edit those key entries manually. Most of the usual tools have an entry in the right click menu to create or to change the hotkey. But sometimes you have to do this task manually.

#### Map Type

![Map Type](/docs2/images/editors/preferences/map-type.png)

Here you define what input will control the function.

#### Type of Event

![Type of Event](/docs2/images/editors/preferences/type-of-event.png)

Here you define your main hotkey. In our case the right mouse.

#### Operator

![Operator](/docs2/images/editors/preferences/operator.png)

The Python operator name for the tool.

#### Type of Event

![Type of Event](/docs2/images/editors/preferences/type-of-event-2.png)

The main hotkey again. For special events like mouse events you have a drop down box here.

#### Value

![Value](/docs2/images/editors/preferences/value.png)

What key action is required. On click, on double click, etc. ...

#### Secondary hotkeys

![Secondary hotkeys](/docs2/images/editors/preferences/secondary-hotkeys.png)

Many hotkeys uses a key combination, for example Shift D for select. Define those secondary hotkeys.

#### Specific settings

![Specific settings](/docs2/images/editors/preferences/specific-settings.png)

Every operator can have several settings. And some tools even just defines itself by those different settings. Here you can see two different zoom view operators. They just differ in the Delta value.

What is equal in the key map in all cases is the RNA entry. That's the name of the operator again. But this time not the Python code operator name. But the C code operator name.

#### Restore

![Restore](/docs2/images/editors/preferences/restore.png)

When you modify a key map item, then you will see a Restore button appear at the right side. This indicates that this key map item got modified. A click at the Restore button will restore the original hotkey.

### Shortcut Conflicts

![Rows in conflict](/docs2/images/editors/preferences/keymap-conflicts-list.png)

Two shortcuts on the same key in the same editor are the most common reason why a shortcut does not work. The Keymap tab shows these conflicts and helps to resolve them. Only shortcuts that you, an add-on or a changed preset setting moved onto a key are reported. Pairs that share a key in the default key map on purpose are left alone, so a fresh install shows no conflicts. To list all conflicts, use the [Conflicts](#conflicts) filter.

#### Conflict Marker

A shortcut that shares its key with another one shows a marker at the end of its row. The yellow warning icon means the other shortcut is in the same key map. The blue info icon means the other one is in another key map that is active at the same time. Click the marker to list the shortcuts of that conflict. See the [Breadcrumb](#breadcrumb).

#### Which Shortcut Runs

An expanded row says in one line which shortcut runs. The line reads one of three things.

- Same key as another shortcut, which runs instead: the other one wins.
- Same key as another shortcut, which is listed first and runs instead: the other one wins because it comes first in the list.
- Same key as another shortcut, which only runs when this one can't: this one wins.

The row that wins shows an info icon in the line. The row that loses shows a warning icon.

#### Disable

The shortcut that loses gets a button that turns the other shortcut off. The label names it, for example Disable "Delete: Confirm Off". When several shortcuts win over it, the button reads Disable and their number. The conflict is gone after you press it. Undo brings it back, see [Undo and Redo](#undo-and-redo).

## System

![System](/docs2/images/editors/preferences/system.png)

The system tab contains system relevant settings. Such as Cuda for Cycles renderer or OpenCL or Memory related settings.

### Cycles Render Devices

The Options here will set the compute device used by the Cycles render engine.

#### None

When set to *None* or the only option is *None*: your CPU will be used as a computing device for Cycles Render Engine.

#### CUDA

If the system has a compatible Nvidia CUDA enabled graphics card you will be able to use it to render with the Cycles render engine.

#### OptiX

Optix is a raytracing framework from Nvidia that runs on the GPU.

#### HIP

If the system has a compatible HIP device, it will show up has an option for rendering cycles.

#### OneAPI

If the system has a compatible oneAPI device, it will show up has an option for rendering cycles.



#### Metal (Mac-OS only)

![Metal (Mac-OS only)](/docs2/images/editors/preferences/metal-mac-os-only.png)

If the system has a M1/M2 chip, users can use the Metal back-end for rendering in cycles.

### Display Graphics

![Display Graphics](/docs2/images/editors/preferences/display-graphics.png)

#### Backend

This setting is which display graphics will be used in the viewport.

> **Note:** Changing this will require restarting Bforartists.

##### OpenGL

Use the OpenGL backend.

##### Vulkan (Experimental)

Use the Vulkan backend. Bare in mind this is experimental.



### Operating System Settings

Windows only.

![Operating System Settings](/docs2/images/editors/preferences/operating-system-settings.png)

Register or unregister to connect the blend file with this Bforartists version.

#### For all Users

Register the file association for all users, or just for the current user.

#### Make default

Associates the .blend file with this installation of Bforartists. This means that double clicking at a .blend file will now open this file with the currently open Bforartists installation. This is useful when you work with different versions of Bforartists, and want to open the files with an older or newer version.



### Network

![Network](/docs2/images/editors/preferences/network.png)

Allow or disallow Online Access.

Online access is required to install extensions from external online repositories, and to update them.

#### Allow Online Access

Allow internet access. Bforartists may access configured online extension repositories. Installed third party add-ons may access the internet for their own functionality.

#### Time Out

The time in seconds to wait for online operattions before a connection may fail with a time-out error. Zero uses the system defaults.

#### Connection Limit

Limit the number of simultaneous internet connections online operations may make at once. Zero disables the limit.



### Memory and Limits

![Memory and Limits](/docs2/images/editors/preferences/memory-and-limits.png)

#### Undo Steps

Number of Undo steps available.

#### Undo Memory Limit

Maximum memory usage in Mb (0 is unlimited).

#### Global Undo

Bforartists Undo system is split in several subpart. Global undo stores the undo step outside of Edit mode. For example for duplicating Objects, changing panel settings or switching between modes.

#### Console Scrollback Lines

Maximum number of lines to store for the console buffer.

#### Texture Time Out

Time since last access of a GL texture in seconds, after which it is freed. Set to 0 to keep textures allocated. Minimum: *0*, Maximum: *3600*.

#### Garbage Collection Rate

Number of seconds between each run of the GL texture garbage collector. Minimum: *0*, Maximum: *3600*.

#### VBO Time Out

Time since last access of a GL Vertex buffer object, in short VBO, in seconds after which it is freed. Set to 0 to keep VBO allocated.

#### Garbage Collection Rate

Number of seconds between each run of the GL vertex buffer garbage collector. Minimum: *0*, Maximum: *3600*.



### Video Sequencer

![Video Sequencer](/docs2/images/editors/preferences/video-sequencer-2.png)

#### Memory Cache Limit

Upper limit of the sequence's memory cache (megabytes). For optimum clip editor and sequencer performance, high values are recommended.

#### Use Disk Cache

Store cached images to disk.

##### Directory

The disk cache directory.

##### Cache Limit

The disk cache limit in gigabytes.



##### Compression

![Compression](/docs2/images/editors/preferences/compression.png)

What compression method to use. Note that compression saves space, but costs performance.

#### Proxy Setup

![Proxy Setup](/docs2/images/editors/preferences/proxy-setup.png)

Proxies are preview objects, reduced in size to make a smooth working possible. Images for example.

##### Automatic

Automatically create proxies for each image material.

##### Manual

You have to create the proxies by hand.



### Sound

![Sound](/docs2/images/editors/preferences/sound.png)

#### Audio Device

![Audio Device](/docs2/images/editors/preferences/audio-device.png)

Set the audio device.

##### OpenAL

Provides buffered sound rendering with 3D/spatial support.

##### OpenAL - OpenAL Soft

Provides buffered sound rendering with 3D/spatial support.

##### SDL

Uses Simple Direct Media Layer API from libsdl.org to render sounds directly to the sound device output.

##### Null

No Audio support. No audio output, but audio strips can be loaded normally.



#### Channels

![Channels](/docs2/images/editors/preferences/channels.png)

Set the audio channel count. Available options are: Mono, **Stereo**, **4 Channels** , **5.1 Surround** , **7.1 Surround**

#### Mixing Buffer

![Mixing Buffer](/docs2/images/editors/preferences/mixing-buffer.png)

Set the number of samples used by the audio mixing buffer. Available options are: *512* , *1024* , *2048*, *4096* , *8192*, *16384*, and *32768*

#### Sample Rate

![Sample Rate](/docs2/images/editors/preferences/sample-rate.png)

Set the audio sample rate. Available options are: *44.1 Khz*, *48 Khs*, *96 Khz* and *192Khz*

#### Sample Format

![Sample Format](/docs2/images/editors/preferences/sample-format.png)

Set the audio sample format. Available options are: *32 bit float*, *8 bit Unsigned*, *16 Bits Signed*, *24 Bits Signed*, *32 Bits Signed*, *32 Bits Float*, and *64 Bits Float*.

## Save & Load

### Blend Files

![Blend Files](/docs2/images/editors/preferences/blend-files.png)

Blend file related settings. What happens at load, what happens at save …

#### Save Prompt

Ask for confirmation when quitting with unsaved changes.

#### Relative Paths

By default, external files use a relative path.

#### Compress File

Compress blend-file when saving. The option to Compress files will compact your files whenever Blender is saving them. Dense meshes, large packed textures or lots of elements in your scene will result in a large blend being created. This option may slow down Blender when you quit, or under normal operation when Blender is saving your backup files. Using this option traces processor time for file-size.

#### Load UI

In Bforartists you can load the scene in the screen layout in which you have saved it. Default is off. This can also be changed individually when loading a file from the *Open blend-file* panel of the File Browser.

#### Tabs as Spaces

For text files, automatically convert tabs into spaces when loading a blend file that contains a text file. Correct indentation is relevant for python scripts.



#### Remember Last Project

When Bforartists starts, it opens the project that was open when you closed it. See [Project Settings](project-settings.md).

#### Save Versions

Number of versions created for the same file (for backup).

This option tells Bforartists to keep the indicated number of saved versions of your file in your current working directory when you manually save a file. These files will have the extension: *.blend1*, *.blend2*, etc., with the number increasing to the number of versions you specify. Older files will be named with a higher number. e.g. With the default setting of 2, you will have three versions of your file: `*.blend` (your last save), `*.blend1` (your second last save) and `*.blend2` (your third last save).

##### Recent Files

The number of recent files to display in the Recent panel.

##### Save Modified Images

###### Ask Every Time

Show dialog to save modified images when saving the .blend file.

###### Always Save

Always save modified images when saving the .blend file.

###### Never Save

Never save modified images when saving the .blend file.



#### File Preview

##### None

When this option is off, previews of images and materials in the File Browser are created on demand.

##### Auto

Automatically create previews of images and materials in the File Browser. The best preview type is chosen automatically.

##### Screenshot

Capture the entire window to create previews of images and materials in the File Browser.

##### Camera Preview

Use a workbench render to create the previews of images and materials in the File Browser.



##### Auto Save

###### Auto Save Temporary File

Enable Auto Save. Auto save creates a temporary file. Checking this box tells Bforartists to **automatically** save a backup copy of your work-in-progress to the Temp directory (refer to the **File** tab in the **Preferences** for its location). The Auto Saved files are named using a random number and have a blend extension.

###### Timer

Adjust the number of minutes between each Auto Save. The minimum is 1, and the Maximum is 60 (Save at every one hour).



##### Auto Run Python Scripts

Run the python scripts at loading a blend file that includes these scripts.

###### Excluded paths

Define file paths where loaded blend files should not run the included scripts even when auto run python scripts is ticked. The funnel toggle behind each path enables wildcard matching for that path. It is crossed out in red while wildcards are off.

### File Browser

![File Browser](/docs2/images/editors/preferences/file-browser-2.png)

File browser related settings.

#### Filter Files

By activating this, the file dialog in the File Browser will only show appropriate files in the Load dialog. Blend files for example.

![Filter Files](/docs2/images/editors/preferences/filter-files.png)

The selection of file types can also be changed in the header of the file dialog, with the funnel button and its dropdown. The funnel is crossed out in red while the filter is off.

#### Show Hidden File/Data

On non Windows systems like Linux and Mac OS X files are hidden by a dot in front of the file name. Here you can make them visible in the file browser if you want. Note that this feature does not work with Windows.

#### Show Recent Locations

![Show Recent Locations](/docs2/images/editors/preferences/show-recent-locations.png)

Hides the *Recent* panel of the File Browser which displays recently accessed folders.

#### Show System Bookmarks

Hides the System Bookmarks panel of the File Browser which displays the system bookmarks.

## File Paths

![File Paths](/docs2/images/editors/preferences/file-paths.png)

Contains everything file path related.

### Data

#### Fonts

Default location when searching for font files.

#### Textures

Default location when searching for image textures.

#### Sounds

Default location when searching for sound files.

#### Temporary Files

The location where temporary files are stored.



### Script Directories

![Script Directories](/docs2/images/editors/preferences/script-directories.png)

An additional location to search for Python scripts.

![Script Directories](/docs2/images/editors/preferences/script-directories-2.png)

By default Bforartists looks in several directories (OS dependent) for scripts. Here you can add another directory to check for scripts. This can be used to store certain scripts/templates/presets independently of the currently used Blender Version.

Inside the specified folder specific folders have to be created to tell Bforartists what to look for where. This folder structure has to mirror the structure of the scripts folder found in the installation directory of :

- scripts
- add-ons
- modules
- presets
- camera
- cloth
- interface_theme
- operator
- render
- ...
- startup
- templates

Not all of the folders have to be present.

Python scripts (including driver expressions) are not executed by default for security reasons.

### Render

![Render](/docs2/images/editors/preferences/render.png)

#### Render Output

Where rendered images/videos are saved.

#### Render Cache

The location where cached render images are stored.



### Applications

![Applications](/docs2/images/editors/preferences/applications.png)

#### Image Editor

The path to an external image editing software to use for image editing. Photoshop, Gimp, etc.

#### Animation Player

By default Bforartists uses the internal player to play back animations. Choose an external program to use for playback of rendered animations. There are also some presets available.



#### Text Editor

![Text Editor](/docs2/images/editors/preferences/text-editor.png)

Here you can define an external text editor. Which allows you to edit text files externally. Which then can be done from the File menu in the text editor.

##### Program

Enter the path to the external text editor.

##### Arguments

![Arguments](/docs2/images/editors/preferences/arguments.png)

Enter at least a filepath argument so that the code can be opened by the external editor. More arguments can be found in the tooltip.

### Development

![Development](/docs2/images/editors/preferences/development.png)

#### I18n Branches

The path to the */branches* directory in your local repository translation copy. This allows translating the UI. See interface tab, the translation panel.

## Developer Tools

![Developer Tools](/docs2/images/editors/preferences/developer-tools.png)

This section contains special debug features, which you can turn on or off here.

This panel just shows when you turn on the Developer Extras in the Interface tab.

## Experimental

![Experimental](/docs2/images/editors/preferences/experimental.png)

Here you may find some experimental settings from the Blender development. We will not cover them here. They change very quick. Use at own risk!

Each setting has a button that opens its Blender task or project page. A few of them change the interface in a way that is worth knowing:

#### Use New Data-Block ID Selector

Replaces the row of quick buttons next to a data-block selector (single user, fake user, new copy and unlink) with one drop-down menu at the end of the selector. See [Data-Block Selector](../interface/properties.md#data-block-selector) in the Interface chapter.

#### New Animfilter

Turns on the new animation channel filtering. The Dope Sheet, Graph Editor and NLA headers get a **Minimal Grouping** button then. See the [Dope Sheet header](dope-sheet/header/index.md).

#### Dynamic Overrides

Turns on a new override system by Blender. A **Scene Dynamic Overrides** panel shows up in the Scene properties. It is in an early state.

