# Clean Up Untitled

A Google Apps Script utility to automatically clean up empty "Untitled" documents and spreadsheets from your Google Drive root.

## Overview

We've all been there: you accidentally create a new document or spreadsheet, then close it without adding content. Over time, these "Untitled Document" and "Untitled Spreadsheet" files clutter your root "My Drive" folder.

This script identifies and trashes these files based on specific safety criteria:
1. **Name Match:** Only files named exactly "Untitled Document" or "Untitled Spreadsheet".
2. **Size Limit:** Only files with a size ≤ 1KB (essentially empty).
3. **Location:** Only files in the root "My Drive" folder (not in subfolders).
4. **Active Files:** Only files that are not already in the trash.

## Setup Instructions

### 1. Project Setup
- Open [Google Apps Script](https://script.google.com/).
- Create a new project named "Clean Up Untitled".
- Copy the contents of `src/Code.js` into the script editor.
- (Optional) Use `clasp` to push this project to your Google account.

### 2. Authorization
- Click the "Run" button in the Apps Script editor for the `cleanUpUntitledFiles` function.
- Google will prompt you for authorization to access your Drive. Review and approve the permissions.

### 3. Automate
- Run the `createNightlyTrigger` function once from the editor.
- This creates a time-driven trigger that runs the cleanup every night between 1 AM and 2 AM.

## Development

This project is managed locally using `clasp`.

### Prerequisites
- [Bun](https://bun.sh/)
- [clasp](https://github.com/google/clasp) (Installed via `bun install`)

### Commands
- `bun run clasp -- pull`: Pull the latest code from Google.
- `bun run clasp -- push`: Push local changes to Google.

## Safety Notice
The script is designed to be conservative by only targeting files in the root directory that are under 1KB. However, it is always a good practice to review your trash periodically.
