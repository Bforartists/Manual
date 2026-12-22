---
id: editors.file-browser
title: File browser
icon: filebrowser
summary: "Open, save, link and append files."
section: editors
path:
  - Editors
  - File browser
version: "5.3"
status: needs-review
screenshots: "5.1"
source:
  - 27 Editors - File browser.odt
---
## File Browser

![File Browser](/docs2/images/editors/file-browser/file-browser.png)

The file browser is an explorer dialog that allows you to browse for locations and files, and allows you to load and save them.

The file browser has multiple uses. While its often used for save/load, it can be kept open for other uses too.

In the file browser you can:

- Opening and Saving Blend files.
- ![File Browser](/docs2/images/editors/file-browser/file-browser-2.png)
    Import/Export other file formats.
- Picking new locations for existing file-paths (images, video’s, fonts... etc).
- Browsing inside other *.blend* files, when using *Append and Link*.

You can also keep the file selector open, as with any other window type. In this case the buttons to load files is removed. This is for example done in the Shader editor workspace. This allows you to drag files directly into the editor where you need it.

## File Browser Header

There are several tools in the header to find. The range goes from navigation elements across filters up to display options.

![File Browser Header](/docs2/images/editors/file-browser/file-browser-header.png)

![File Browser Header](/docs2/images/editors/file-browser/file-browser-header-2.png)

There are two header areas. The header area that contains the navigation and filter elements. And the editor header like in a traditional editor. This header is hidden when you use the file browser as a file selector. But it is still available. It resides at the bottom, and can be revealed by clicking at the small triangle button down right.

For this content see Footer Header chapter below.

### Navigation

Navigate in the folder hierarchy.

#### Previous Folder

Navigate to the previous folder.

#### Next Folder

Navigate to the next folder.

#### Parent File

Go upwards in the hierarchy.

#### Refresh

Refresh the file list.

### ![](/docs2/images/editors/file-browser/new-folder-icon.png) New Folder

Creates a new folder.



### File path

![File path](/docs2/images/editors/file-browser/file-path.png)

The current directory.

### Search

![Search](/docs2/images/editors/file-browser/search.png)

Name Filter. Allows you to search for specific files and folders.

### Display As

![Display As](/docs2/images/editors/file-browser/display-as.png)

#### Vertical List

![Vertical List](/docs2/images/editors/file-browser/vertical-list.png)

Displays the content of the file browser as a vertical list.

#### Horizontal List

![Horizontal List](/docs2/images/editors/file-browser/horizontal-list.png)

Displays the content of the file browser as a horizontal list.

#### Thumbnails

![Thumbnails](/docs2/images/editors/file-browser/thumbnails.png)

Displays the content of the file browser as thumbnails. This is especially of use for images or blend files with thumbnail preview.

![Thumbnails](/docs2/images/editors/file-browser/thumbnails-2.png)

When you link or append from a blend file then the thumbnails also shows folders with icons for the different content of the library blend file.

### Display Options

![Display Options](/docs2/images/editors/file-browser/display-options.png)

#### Columns

First shot is from when in columns and horizontal list view. Second is from Thumbnails View.

##### Size

Display the size of the files. Or the size of the thumbnails.

##### Date

![Date](/docs2/images/editors/file-browser/date.png)

Display the creation date of the files.

##### Thumbnail Presets

Thumbnail Presets – Quick sizes for the thumbnails

#### Recursion

![Recursion](/docs2/images/editors/file-browser/recursion.png)

Adjust how deep the explorer should dig. Normally it just lists the content of the currently selected directory. But it is also possible to list the content of the folders three levels lower.

The recursion direction is always downwards. Default is None.

#### Sort by

![Sort by](/docs2/images/editors/file-browser/sort-by.png)

Sort the files by chosen method. The methods are self explaining.

#### Reverse Sorting

Reverts the sorting direction.

### Filter

![Filter](/docs2/images/editors/file-browser/filter.png)

#### Filter

![Filter toggle](/docs2/images/editors/file-browser/filter-toggle.png)

The funnel button turns the filtering on or off. While the filter is on the funnel is plain, while it is off the funnel is crossed out in red. The picture shows both states. The dropdown arrow next to it opens the file types below.

#### Folders, etc.

The different file types that should be filtered. What is ticked here and what file types shows depends of what file browser you call. If you want to load a blend file. Or a FBX file from the File menu in the header. Or an image in the UV Editor for example.

#### Show Hidden

Shows hidden Dot files. This is a Unix feature. Unix systems like Linux or Mac hides files from file browsers and explorers by having a dot before the file. A good example is the .htaccess file at servers. Show hidden Dot Files makes such files visible to the file browser.



### Toggle Region

![Toggle Region](/docs2/images/editors/file-browser/toggle-region.png)

Toggles the sidebar at the right. The sidebar contains various im- and export settings for the single file types.

## Tool Shelf

The Tool Shelf at the left provides you with some panels for quick access to files and bookmarks.

### Volumes

![Volumes panel](/docs2/images/editors/file-browser/system-panel.png)

Lists your drives and mounted volumes. Click one to jump to its top folder.

### System

![System panel](/docs2/images/editors/file-browser/system-bookmarks.png)

Lists the common folders of your operating system, such as Home, Documents, Downloads and Desktop. Click one to jump there.

#### Current File

The first entry in the System panel. It takes you to the folder that holds the blend file you have open. Use it to reach textures, renders or other files that sit next to your project without browsing for them.

> **Note:** Current File only appears once the blend file is saved. A new, unsaved file has no folder yet.

### Bookmarks

![Bookmarks](/docs2/images/editors/file-browser/bookmarks.png)

Add your own bookmarks. A direct bookmark towards the Downloads folder for example.

![Bookmarks](/docs2/images/editors/file-browser/bookmarks-2.png)

#### Bookmarks Specials

![Bookmarks Specials](/docs2/images/editors/file-browser/bookmarks-specials-menu.png)

The arrow below the plus and minus buttons opens the Bookmarks Specials menu.

##### Move to Top

Moves the selected bookmark to the top of the list.

##### Move to Bottom

Moves the selected bookmark to the bottom of the list.

##### Delete Invalid Bookmarks

Removes all bookmarks that point to folders which no longer exist.

### Recent

![Recent](/docs2/images/editors/file-browser/recent.png)

A list of the recent accessed folders.

Greyed out folders are not longer existing directories. There is unfortunately no way to remove them from within Bforartists. You would need to do this manually in the History text files in the settings folder.

![Recent](/docs2/images/editors/file-browser/recent-2.png)

Under Windows this is the bookmarks.txt file in the Appdata folder.

#### Clear recent

![Clear recent](/docs2/images/editors/file-browser/clear-recent.png)

Removes the selected item from the recent panel.

## Sidebar

![Sidebar](/docs2/images/editors/file-browser/sidebar.png)

![Sidebar](/docs2/images/editors/file-browser/sidebar-2.png)

The sidebar is usually closed in most cases. Sometimes you need to open it. This can be done with a click at the Toggle Region button up right.

In the sidebar you will for example find the special Import or Export settings for the current file format. And here you will also find further settings. loading a Blend file you will just see two entries. When you append from a file then it's a bit more settings. And for file formats like FBX you will find all the settings for the current file format.

At the right you see the import dialog for FBX.

The import and export options use the same panel look as the rest of the interface: the group headers (General, Geometry and so on) stand out from the panel background. Checkboxes sit on the left. Number fields, dropdowns and text fields show their label in front of the field, not inside it. Widen the sidebar to see a long label such as **Clamp Bounding Box** in full. The same options appear in Properties > Collection > Exporters.

![Sidebar](/docs2/images/editors/file-browser/sidebar-3.png)

As an example, and to explain the two settings for loading a blend file:

### Load UI

Bforartists comes with the feature `*Load` `UI*` unticked. This means the Bforartists UI will not change when you load a scene. Here you can temporary enable to load the scene with the layout and UI arrangement in which the scene was saved.

### Trusted Source

With Load UI you can also load script files, which can execute. This is a potential security risk when the file comes from an unknown source.



### Advanced panel

![Advanced panel](/docs2/images/editors/file-browser/advanced-panel.png)

When you append from a blend file, then you will find an Advanced panel with further filter settings in the sidebar. This filter allows you to filter the content for exact object types.

## File dialog

![File dialog](/docs2/images/editors/file-browser/file-dialog.png)

The file dialog is the actual place where your files and directories gets listed.

### Click navigation.

Double clicking at a folder enters the folder. To go upwards in the hierarchy see Parent File button in the header.

### Double Click to load

Double clicking at a file loads the chosen file when you are in a load dialog. The file dialog will then close.

### Double click to save

Double clicking at a file overwrites the chosen file when you are in a save dialog. The file dialog will then close.

### Select and load more than one file

You can select and load more than one file at once. A click selects a file or a folder, in the list views and in the Thumbnails view. You can still drag a thumbnail, for example an image into the 3D Viewport.

> **Tip:** **Ctrl+click** adds a file to the selection, or removes it from the selection. **Shift+click** selects all files from the last selected one to the clicked one.



### Box select

![Box select](/docs2/images/editors/file-browser/box-select.png)

You can drag a box around the files by simply left clicking and moving the mouse.

### Renaming

You can rename files and folders from within this list. Holding down ctrl and clicking at a file enters the edit file name mode.

### File Name

![File Name](/docs2/images/editors/file-browser/file-name.png)

The file that you want to load or to save.

#### Open / Save

Open or save the current file(s).

#### Cancel

Cancel the loading or save process and close the file browser.



## Footer / Header

![Footer / Header](/docs2/images/editors/file-browser/footer-header.png)

The footer is hidden by default when you call the file browser to load and save scenes and files. But contains some more functionality. And when you integrate the file browser into a workspace then the header shows at the top. In the Shading workspace for example.

You can reveal the footer by clicking at the triangle button at the right.

![Footer / Header](/docs2/images/editors/file-browser/footer-header-2.png)

And then you will see the footer bar. Which will reveal three menus. View, Navigation and Select.

### View Menu

![View Menu](/docs2/images/editors/file-browser/view-menu.png)

#### Source List

Shows or hides the tool shelf at the left side.

#### File Path

Shows the header region with the file path and the navigation and filter elements.

#### Frame selected

Centers the selected elements.



#### Area Menu

![Area Menu](/docs2/images/editors/file-browser/area-menu.png)

Area is a menu with window related settings.

##### Horizontal Split

Splits the editor horizontally into two editors.

##### Vertical Split

Splits the editor vertically into two editors.

##### Duplicate Area into new Window

Creates a floating window out of the current editor.

##### Toggle Maximize Area

Displays the editor maximized with menus. To return to split view press hotkey Ctrl Up Arrow, or reuse the menu item in the View menu.



#### Close Area

Closes the area window.

### Pie Menus

Every editor usually has also a few pie menus that can be called by hotkeys. Here you can manage the hotkeys. And see which pie menus even exists.

#### View

Reveals the View pie menu.

#### Region Toggle

Press `T` to open a pie menu that shows or hides the regions of the editor, such as the tool shelf and the sidebar. It works the same in the Asset Browser.

### Navigation Menu

![Navigation Menu](/docs2/images/editors/file-browser/navigation-menu.png)

The Navigation menu has the commands to move between folders and through the file list. The hotkeys are shown at the right of the entries.

#### Back

Goes back to the previous folder. Hotkey: Alt + Left Arrow.

#### Forward

Goes forward to the next folder. Hotkey: Alt + Right Arrow.

#### Parent Directory

Goes up to the folder that contains this folder. Hotkey: Alt + Up Arrow.

#### Refresh

Reads the content of the folder again.

#### To Top

Selects the first file in the list. Hotkey: Home.

#### To Bottom

Selects the last file in the list. Hotkey: Ctrl + Home.

To Top and To Bottom are handy in long folders. You don't need to scroll down to the last file any more.

### Select menu

![Select menu](/docs2/images/editors/file-browser/select-menu.png)


#### All

Select all files.

#### None

Deselect all files.

#### Invert

Invert the selection.

#### Box Select

Drag a box to select files. You can also just drag in the file list, no hotkey needed.

#### Up / Down

Move the selection to the file above or below, like the **Up / Down Arrow** keys.

#### Left / Right

Move the selection to the file on the left or right, like the **Left / Right Arrow** keys. Only in the thumbnail and horizontal list views, where files sit side by side.



## Files context menu

![Files context menu](/docs2/images/editors/file-browser/files-context-menu.png)

When you right click into the view at one of the browser items, then a files context menu opens. This menu comes from the File browser, and contains a few menu items that are not vaild for the asset browser. Like create a folder. And the importer does not have the possibility to incresase Number for example.

### Back

Go to previous folder.

### Forward

Go to next folder.

### Go to Parent

Go upwards the hierarchy by one.

### Refresh

Refresh the file list.



### External submenu

![External submenu](/docs2/images/editors/file-browser/external-submenu.png)

The menu content differs, dependant from which editor you call the file browser, and which menu item is chosen.

#### Open

![Open](/docs2/images/editors/file-browser/open.png)

Opens the file in Bforartists.

#### Open Folder

![Open Folder](/docs2/images/editors/file-browser/open-folder.png)

Opens the folder that contains the file in the explorer.

#### Command Prompt Here

Opens the command prompt at the location of the file.

#### Properties

![Properties](/docs2/images/editors/file-browser/properties.png)

Shows the file properties.

##### Edit

Opens the file in the corresponding software that is defined as the software to open the file with. A bitmap with Windows Paint for example.

##### Print

Prints the file.

##### Play

Plays the selected file. A movie in the Windows Media Player for example.

##### Find

Search for files of this type.

##### Show

Show this file in the explorer

##### Browse

Browse this file.

##### Preview

Preview this file.

##### Install

Install this file.

##### Runas

Run this file as a specific user.

##### Find in Folder

Search for items in this folder.

##### Increase Number

Increases the number at the selected data file in the file name edit box.

##### Decrease Number

Decreases the number at the selected data file in the file name edit box.

##### Rename

Rename the selected item.

##### Delete

Delete the selected item.

##### New Folder

Add a new folder.

##### Add Bookmark

Adds a bookmark in the file browser tool shelf in the Bookmark panel.

If the folder is already in the list, no second bookmark is made. Bforartists shows the message **Already bookmarked** with the folder path instead.



### Display Mode

![Display Mode](/docs2/images/editors/file-browser/display-mode.png)

Display the content as a list or as icons.

### Display Size

![Display Size](/docs2/images/editors/file-browser/display-size.png)

Set the display size of the file browser to four predefined sizes.

### Recursion

![Recursion](/docs2/images/editors/file-browser/recursion-2.png)

Recursion is a menu where you can adjust how deep the explorer should dig. Normally it just lists the content of the currently selected directory. But it is also possible to list the content of the folders three levels lower.

The recursion direction is always downwards. Default is None.

### Sort

![Sort](/docs2/images/editors/file-browser/sort.png)

Sort the content by the chosen method.

