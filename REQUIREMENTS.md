# Just Code Block: Requirements

## Purpose
A Joplin plugin that adds a toolbar button to the Markdown editor. It wraps the selected text, which can be a single word or several lines, in a fenced code block.

## Functional Requirements

| ID | Requirement |
|----|-------------|
| F1 | Register a command `justCodeBlock.toggle` labelled "Toggle code block". |
| F2 | Add a toolbar button for the command in the editor toolbar (`ToolbarButtonLocation.EditorToolbar`), using the Font Awesome icon `fas fa-laptop-code`. |
| F3 | Always wrap the selection in a fenced block, including a single word. The opening and closing ``` fences each go on their own line. |
| F4 | If the selection is already a fenced block, remove the fence (toggle). |
| F5 | With no selection, insert an empty fenced block. |
| F6 | Add an Edit menu item with the shortcut `CmdOrCtrl+Shift+K`. |

## Non-Functional Requirements
- Works in the Joplin desktop Markdown editor. The Rich Text editor is out of scope.
- No network access and no stored data.
- TypeScript, built with the Joplin plugin generator (webpack). Minimum Joplin version 3.7, set in `src/manifest.json`.

## Implementation Notes
- Read the selection with `selectedText` and write the result with `replaceSelection`.
- A newline is added before the opening fence and after the closing one. When the selection starts at the beginning of a line, this leaves an extra blank line above and below the block.
- The toolbar icon must be a Font Awesome 5 name in the form `fas fa-<name>`. Plugins cannot set a custom image or text label.

## Acceptance Criteria
- Selecting `example` and clicking the button gives:
  ````
  ```
  example
  ```
  ````
- Selecting two lines and clicking the button wraps both in one fenced block.
- Clicking the button on an already fenced selection restores the original text.
- The fences stay on their own lines when the selection is in the middle of a sentence.
