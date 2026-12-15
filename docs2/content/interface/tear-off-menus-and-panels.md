---
id: interface.tear-off-menus-and-panels
title: "Tear-Off Menus and Panels"
section: interface
path:
  - "Interface"
  - "Tear-Off Menus and Panels"
version: "5.4"
status: needs-review
icon: pinned
summary: "Tear a menu, dropdown or panel off and keep it floating over the editor, one click away."
---
A **tear-off** is a menu, dropdown or panel that you pull out of its place so it stays open, floating over the editor. Normal menus close as soon as you pick an item. A tear-off stays, so the tools you use again and again are always one click away, without a hotkey, a deep menu or a full Quick Favorites menu.

You can tear off almost anything: header menus and their submenus, popovers, dropdowns and the panels of the sidebars, the tool shelf and the Properties editor. Tear-offs are a Bforartists feature.

> **Tip:** You can turn tear-offs off completely in the Preferences. See **Turn tear-offs off** at the end of this page.

## Tear off a menu

![The grip bar at the top of the Object menu](/docs2/images/ui/interface/tear-off/tear-off-menu-row.png)

Every menu starts with a thin **Tear Off** row above its first entry. It holds a short, dim **grip bar**, like the handle on the edge of a region that you can resize. It takes little room, so the real entries of the menu stay at the top.

![The grip bar under the mouse: it fills the row and gets brighter](/docs2/images/ui/interface/tear-off/tear-off-row-hover.png "small")

When the mouse moves over the row, the bar grows to the full width of the menu and gets brighter. That shows you where to grab. With **Reduce Motion** on in the Preferences, the bar changes at once, without the short animation.

- **Click** the row: the menu turns into a tear-off right where it is.
- **Drag** the row: you carry the new tear-off away with the mouse, and it lands where you let go.

![The Snap menu as a tear-off over the 3D View](/docs2/images/ui/interface/tear-off/tear-off-snap.png)

A torn-off menu works like the menu it came from: click an entry to run it. It just doesn't close afterwards. Its title bar holds a collapse arrow, the name of the menu, the mode button and an **X** to close it. Drag the title bar to move the tear-off.

### Submenus

![The Snap submenu of a torn-off Object menu, with its own grip bar](/docs2/images/ui/interface/tear-off/tear-off-submenu.png)

Submenus open from a tear-off as usual, and they have their own grip bar too. So you can tear off a whole menu, or only the one submenu that you need.

### Dropdowns and popovers

![The Transform Pivot Point dropdown as a tear-off, following the header](/docs2/images/ui/interface/tear-off/tear-off-enum.png)

Dropdowns of a setting, such as the Transform Pivot Point in the 3D View header, also start with the grip bar. A torn-off dropdown stays live: it always shows the current value, and when you pick a value in it, the header shows the new one too. In the picture, 3D Cursor was picked in the tear-off, and the header button changed with it.

Popovers, such as the Viewport Gizmos and Viewport Overlays popovers of the 3D View header, start with the same grip bar. It works the same way: click it, or drag it away.

### Specials menus of lists

![The Material Specials menu, with the grip bar at the top](/docs2/images/ui/interface/tear-off/tear-off-specials.png)

The small dropdown menus next to a list, such as **Material Specials**, **Vertex Group Specials** or **Shape Key Specials**, also start with the grip bar. Tear one off to keep the list tools at hand while you work in the list. A torn-off specials menu is saved with the file like any other tear-off.

The context menus that open with a right-click have no grip bar. They can't be torn off.

## Tear off a panel

![Tear Off Panel in the context menu of a sidebar panel](/docs2/images/ui/interface/tear-off/tear-off-panel-entry.png)

Panels have no grip bar. Tear them off in one of two ways:

- **Shift+drag** the panel header out of its place.
- **Right-click** the panel header and choose **Tear Off Panel**.

Shift+click on the header still pins the panel, as before. See **Pinning panels** on the [Tabs & Panels](tabs-and-panels.md) page.

![The Options panel of the 3D View sidebar as a tear-off](/docs2/images/ui/interface/tear-off/tear-off-panel.png)

A torn-off panel shows the same settings as the original panel, and both stay in sync. Panels of the tool shelf keep their width and their number of columns when you tear them off.

The contents work as in the original panel: click buttons, drag sliders, and use its lists. Click an entry to select it, drag an entry to reorder it, and scroll a long list with the mouse wheel.

A data selector in a torn-off panel works as in the editor. The **Open** and **New** buttons of a selector, for example the folder button of an Image Texture node in a torn-off Surface panel, assign the picked or new data to the field of the torn-off panel.

### Tear off a stack

![Tear Off Stack in the context menu of a modifier header](/docs2/images/ui/interface/tear-off/tear-off-stack-entry.png)

A stack is a list of entries that you add one by one: modifiers, constraints (object and bone), Grease Pencil effects, strip modifiers, compositor effects and the F-Curve modifiers of the Graph Editor sidebar. You can tear off the whole stack, not a single entry. Do one of these on the header of any entry:

- **Right-click** the header and choose **Tear Off Stack**.
- **Shift+drag** the header out of its place.

![The Modifiers stack as a tear-off](/docs2/images/ui/interface/tear-off/tear-off-stack.png)

The floating panel shows the whole stack: the Add row and every entry, with its header buttons, its body and its subpanels. It follows the active object. Like any torn-off panel, it can be collapsed, pinned to a mode and saved with the file.

- **Reorder:** drag the header of an entry. The entry you hold follows the mouse and the others slide out of the way. Hold it at the top or the bottom edge of a long stack to scroll. A plain click on the header still opens and closes the entry. The order changes in the editor too, as one undo step.
- **Open and close:** press the arrow of an entry to open or close it at once. Keep the mouse button down and drag over the other entries to set them all to the same state, as in the editor.
- **Own state:** the floating panel keeps its own open and closed state for every entry and subpanel. It starts with the state of the editor when you tear it off.

> **Tip:** Press **Esc** while you drag an entry to cancel the move.

> **Note:** The hover shortcuts of the editor, such as apply, delete and duplicate over an entry, don't work in the floating stack.

## Work with tear-offs

### Move

Drag the title bar to move a tear-off. It drags from anywhere except the arrow and the buttons. Tear-offs always stay inside the window, also when the window gets smaller.

### Collapse

![A collapsed tear-off: just the title bar](/docs2/images/ui/interface/tear-off/tear-off-collapsed.png)

Click the **arrow** left of the title, or double-click the title, to collapse a tear-off to its title bar. The arrow is the same as on every panel: green and pointing down when the tear-off is open, white and pointing right when it is collapsed. Click it again to open the tear-off. Only the bottom edge moves, so the arrow, the mode button and the X stay under the mouse.

A collapsed tear-off fades to 60% when you don't use it, and comes back fully when the mouse moves over it. That way it stays out of the way of your work.

### Close

Click the **X** in the title bar.

### Size

Tear-offs fit their content when they appear:

- **Menus** are as wide as their widest row.
- **Panels** can be made wider or narrower: drag their **right edge**. Double-click the edge to go back to the original width.

![A torn-off Object menu cropped from its bottom edge, with a scroll bar](/docs2/images/ui/interface/tear-off/tear-off-cropped.png)

Both menus and panels can be **cropped from the bottom edge**: drag the bottom edge up, and the tear-off shows only its top part, with a scroll bar for the rest. So a long menu can show just the entries you use.

### Stack them like windows

When tear-offs overlap, the one you clicked last is on top, as with windows. Any mouse button on any part of it brings it forward. It doesn't jump to the front: it fades in through the one that covered it in a short moment, and only the part that was covered changes.

## Where tear-offs show

A tear-off belongs to the **workspace** and the **editor** where you made it. Switch to another workspace or change the editor, and it hides. Come back, and it shows again where you left it. So a tear-off of the 3D View doesn't float over the Shader Editor.

Some tear-offs also belong to a **mode**. Bforartists picks this for you when you tear them off:

- **Pinned to the mode:** the menus and dropdowns of the 3D View, and the 3D View panels that belong to a mode, such as the tool settings and the Options panel. They also count as pinned when you tear them off the Tool tab of the Properties editor. A tear-off from Edit Mode doesn't get in your way in Object Mode.
- **Shown in all modes:** everything else. These are the tear-offs of other editors (Properties, Outliner, the node editors, the top bar), and the 3D View panels that don't belong to a mode, such as Item > Transform, View, the tool shelf and most add-on tabs.

### Pin to Mode

![The Pin to Mode button and its tooltip in the title bar of a tear-off](/docs2/images/ui/interface/tear-off/tear-off-pin-to-mode.png)

The mode button in the title bar, left of the **X**, shows and changes this choice. Click it to switch between the two:

![A tear-off pinned to Object Mode](/docs2/images/ui/interface/tear-off/tear-off-mode-object.png)

- **The icon of a mode:** the tear-off is pinned to that mode and shows only there.

![A tear-off that shows in all modes: the pin icon](/docs2/images/ui/interface/tear-off/tear-off-mode-all.png)

- **A pin:** the tear-off is pinned to all modes and shows in all of them. Click the pin to pin the tear-off to the mode you are in now.

A collapsed tear-off shows the same icon. In a narrow tool shelf there is no room for the button, so the tear-off keeps its title instead. The choice is saved with the file and the startup file.

> **Note:** Tear-offs from files saved with an older build stay pinned to their mode until you click the button. Other kinds of modes, such as UV or Paint in the Image Editor, don't count here.

### Panels of the Properties editor

A panel that you tear off the **Properties editor** stays when the editor switches to another tab. Tear off the Light panel from the Object Data tab, switch the editor to the Modifiers tab, and the floating Light panel still shows and works. So you can keep the settings of one tab at hand while you work in another.

- The tear-off still belongs to its workspace, and it needs a Properties editor on the screen.
- It shows as **unavailable** when its data isn't there, for example the Light panel while a mesh is active. Make a light active again, and the panel comes back.

> **Note:** A button that first opens its own window, such as a confirmation or a File Browser, runs with the tab that the Properties editor shows. If that tool needs the data of the panel's own tab, it may not run. Switch the editor to that tab first.

## Saved with the file

Tear-offs are saved with their workspace, in the .blend file and in the startup file, with their position, size and collapsed state.

- With **Load UI** on (the default), opening a file gives you the tear-offs of that file.
- With **Load UI** off, you keep the tear-offs of your current workspaces.
- Auto Save and **Recover Last Session** keep the tear-offs too.

The tear-offs are stored in a way that Blender doesn't read, so a file with tear-offs still opens in Blender.

> **Tip:** Set up the tear-offs that you always want, then save the startup file with **Edit > Save Startup File**. Every new file then starts with them.

## Turn tear-offs off

![The Tear-Off Menus and Panels option in the Display panel of the Interface preferences](/docs2/images/ui/interface/tear-off/tear-off-preference.png)

**Preferences > Interface > Display > Tear-Off Menus and Panels** switches the feature on and off. It is on by default.

When it is off, menus have no grip bar and panels no Tear Off Panel entry, and menus behave as in Blender. Open tear-offs close, and come back when you turn the option on again.
