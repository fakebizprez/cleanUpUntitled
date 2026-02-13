# Design: Nightly "Untitled" Cleanup

## Overview
This script is designed to automatically clean up empty or near-empty "Untitled" files (Google Docs and Sheets) that often accumulate in the root directory of a Google Drive. It runs as a nightly background process to move these files to the Trash.

## Success Criteria
- Files matching naming and size constraints are successfully moved to the Trash.
- The script runs automatically every night without manual intervention.
- The script only affects files in the root "My Drive" folder.
- Non-matching files (different name or > 1KB) remain untouched.

## Core Logic
### 1. Search Strategy
The script uses `DriveApp.searchFiles()` with a targeted query to minimize resource usage:
- **Query:** `'root' in parents and trashed = false and (name = 'Untitled Document' or name = 'Untitled Spreadsheet')`
- This ensures we only fetch files that are in the root directory and match the specific target names.

### 2. Verification & Filtering
For each file returned by the search:
- **Size Check:** The script verifies `file.getSize() <= 1024` (1KB).
- This acts as a proxy for "empty" files, as Google Docs/Sheets with no user-entered content typically fall well under this threshold.

### 3. Action
- **Soft Deletion:** Matching files are moved to the Trash using `file.setTrashed(true)`.
- This allows for easy recovery if a user accidentally creates a file they intended to keep.

## Automation
- **Trigger:** A daily `ClockTrigger` will be configured to run the cleanup function during off-peak hours (e.g., between 1 AM and 2 AM).
- **Setup Function:** A one-time `setup()` function will be provided to authorize the script and create the trigger.

## Error Handling & Logging
- **Individual Failures:** File operations are wrapped in `try-catch` blocks. If one file fails (e.g., due to permissions), the script logs the error and continues to the next file.
- **Audit Log:** The script logs the name and ID of every trashed file to the Google Apps Script execution logs.
- **Summary:** A final log entry summarizes the total number of files processed.

## File Structure
- `Code.js`: Contains the search logic, filtering, trashing actions, and trigger management.
- `appsscript.json`: Project manifest.
