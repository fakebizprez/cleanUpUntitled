# Fix "Invalid argument: q" in DriveApp Search Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Fix the "Invalid argument: q" error in `cleanUpUntitledFiles` by correcting the Drive API query syntax.

**Architecture:** Update the `DriveApp.searchFiles` query string to use `title` instead of `name`, as `DriveApp` relies on Drive API v2 syntax where the file name field is `title`.

**Tech Stack:** Google Apps Script, JavaScript

---

### Task 1: Correct Drive API Query Syntax

**Files:**
- Modify: `src/Code.js`

**Step 1: Locate the failing query**
The error occurs at line 24 of `Code.gs` (which maps to `src/Code.js` locally):
```javascript
var query = "'root' in parents and trashed = false and (name = 'Untitled Document' or name = 'Untitled Spreadsheet')";
```
The use of `name` is invalid for `DriveApp` searches; `title` must be used.

**Step 2: Update the query string**
Change `name` to `title` in the query.

```javascript
// BEFORE
var query = "'root' in parents and trashed = false and (name = 'Untitled Document' or name = 'Untitled Spreadsheet')";

// AFTER
// Note: DriveApp uses Drive API v2 syntax, which uses 'title' instead of 'name'
var query = "'root' in parents and trashed = false and (title = 'Untitled Document' or title = 'Untitled Spreadsheet')";
```

**Step 3: Verify syntax (Manual/Mental Check)**
- `'root' in parents`: Valid.
- `trashed = false`: Valid.
- `(title = '...' or title = '...')`: Valid v2 syntax. `title` is the correct field name.

**Step 4: Commit**
```bash
git add src/Code.js
git commit -m "fix: use 'title' instead of 'name' in DriveApp search query"
```
