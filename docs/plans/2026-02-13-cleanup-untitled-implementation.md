# Implementation Plan: Nightly "Untitled" Cleanup

## Tasks

- [x] **1. Project Structure Setup**
    - [x] Verify `appsscript.json` exists and is correct.
    - [x] Create `src/Code.js` with a placeholder.
    - [x] Create `src/appsscript.json` (move from root if necessary, or ensure clasp setting is correct - standard GAS projects usually have source in `src/` or root). *Self-correction: Clasp default is usually root unless configured otherwise. I will assume root for now or check `.clasp.json`.*

- [x] **2. Implement Core Logic**
    - [x] Write `cleanUpUntitledFiles()` function in `Code.js`.
    - [x] Implement `DriveApp.searchFiles` with the query: `'root' in parents and trashed = false and (name = 'Untitled Document' or name = 'Untitled Spreadsheet')`.
    - [x] Implement iteration and size check (`<= 1024` bytes).
    - [x] Implement `setTrashed(true)` action with error handling (try-catch).
    - [x] Add logging for each action and a final summary.

- [x] **3. Implement Automation (Triggers)**
    - [x] Write `createNightlyTrigger()` function in `Code.js`.
    - [x] Check if a trigger already exists to avoid duplicates.
    - [x] Create a trigger for `cleanUpUntitledFiles` to run every day between 1 AM and 2 AM.

- [x] **4. Final Review & Push**
    - [x] Review code against safety guidelines (no hardcoded credentials, safe logic).
    - [x] Push to Apps Script using `clasp push`.
    - [x] Instructions for user to run `createNightlyTrigger`.
