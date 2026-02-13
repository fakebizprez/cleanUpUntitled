
// Design: Nightly "Untitled" Cleanup

/**
 * Main function to clean up empty "Untitled" files from the root of Google Drive.
 * Criteria:
 * 1. Name is "Untitled Document" or "Untitled Spreadsheet"
 * 2. File size <= 1024 bytes (1KB)
 * 3. File is in the root "My Drive" folder (not in subfolders)
 * 4. File is not already trashed
 */
function cleanUpUntitledFiles() {
  Logger.log('Starting cleanup of untitled files...');
  
  // Search for files in root folder matching name criteria
  // Note: 'root' in parents ensures we only look at top-level files.
  // DriveApp uses Drive API v2 syntax, so we use 'title' instead of 'name'.
  var query = "'root' in parents and trashed = false and (title = 'Untitled Document' or title = 'Untitled Spreadsheet')";
  var files = DriveApp.searchFiles(query);
  
  var processCount = 0;
  var trashCount = 0;
  var errorCount = 0;
  
  while (files.hasNext()) {
    var file = files.next();
    processCount++;
    
    try {
      // Check file size (<= 1KB)
      if (file.getSize() <= 1024) {
        Logger.log('Trashing file: ' + file.getName() + ' (ID: ' + file.getId() + ', Size: ' + file.getSize() + ' bytes)');
        file.setTrashed(true);
        trashCount++;
      } else {
        Logger.log('Skipping file (too large): ' + file.getName() + ' (ID: ' + file.getId() + ', Size: ' + file.getSize() + ' bytes)');
      }
    } catch (e) {
      Logger.log('Error processing file ' + file.getName() + ' (ID: ' + file.getId() + '): ' + e.toString());
      errorCount++;
    }
  }
  
  Logger.log('Cleanup complete.');
  Logger.log('Total files scanned: ' + processCount);
  Logger.log('Files trashed: ' + trashCount);
  Logger.log('Errors encountered: ' + errorCount);
}

/**
 * Creates a time-driven trigger to run the cleanup function every night between 1 AM and 2 AM.
 * Run this function once manually to set up the automation.
 */
function createNightlyTrigger() {
  // Check if trigger already exists to prevent duplicates
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'cleanUpUntitledFiles') {
      Logger.log('Trigger for cleanUpUntitledFiles already exists.');
      return;
    }
  }
  
  // Create a new trigger
  ScriptApp.newTrigger('cleanUpUntitledFiles')
      .timeBased()
      .everyDays(1)
      .atHour(1)
      .create();
      
  Logger.log('Nightly trigger created for cleanUpUntitledFiles (1 AM - 2 AM).');
}
