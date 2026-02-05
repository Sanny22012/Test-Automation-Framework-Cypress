/// <reference types="cypress" />
/// <reference types="@shelex/cypress-allure-plugin" />
// ***********************************************************
// This example plugins/index.js can be used to load plugins
//
// You can change the location of this file or turn off loading
// the plugins file with the 'pluginsFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/plugins-guide
// ***********************************************************
 
// This function is called when a project is opened or re-opened (e.g. due to
// the project's config changing)
 
/**
* @type {Cypress.PluginConfig}
*/
const allureWriter = require('@shelex/cypress-allure-plugin/writer');
// import allureWriter from "@shelex/cypress-allure-plugin/writer";
 
module.exports = (on, config) => {
    allureWriter(on, config);
    return config;
};
 
 
 
const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');
 
module.exports = (on, config) => {
  on('task', {
    writeToExcel(params) {
      const dirPath = path.join(config.fixturesFolder, 'rtship');
      const filePath = path.join(dirPath, 'StoringTrackingNo.xlsx');
 
      // Create directory if needed
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
 
      let workbook;
      let worksheet;
 
      try {
        // Try to read existing file
        workbook = xlsx.readFile(filePath);
        // Get the existing worksheet (don't create new one)
        worksheet = workbook.Sheets['TrackingData'];
        // If worksheet doesn't exist (unlikely if file exists)
        if (!worksheet) {
          worksheet = xlsx.utils.json_to_sheet([params.data]);
          xlsx.utils.book_append_sheet(workbook, worksheet, 'TrackingData');
        }
      } catch (error) {
        // Create new workbook if file doesn't exist
        workbook = xlsx.utils.book_new();
        worksheet = xlsx.utils.json_to_sheet([params.data]);
        xlsx.utils.book_append_sheet(workbook, worksheet, 'TrackingData');
      }
 
      // Convert existing data to JSON
      const existingData = xlsx.utils.sheet_to_json(worksheet);
      // Add new data
      existingData.push(params.data);
      // Replace the worksheet with updated data
      const newWorksheet = xlsx.utils.json_to_sheet(existingData);
      workbook.Sheets['TrackingData'] = newWorksheet;
      // Save the file
      xlsx.writeFile(workbook, filePath);
      return { success: true };
    }
  });
  return config;
};
 
 
/*const XLSX = require('xlsx');
const fs = require('fs');
 
module.exports = (on, config) => {
  on('task', {
    writeToExcel: ({ path, data }) => {
      try {
        let workbook;
        let worksheet;
        const sheetName = 'TrackingData';
        // Check if file exists
        if (fs.existsSync(path)) {
          workbook = XLSX.readFile(path);
          worksheet = workbook.Sheets[sheetName] || XLSX.utils.json_to_sheet([data]);
        } else {
          workbook = XLSX.utils.book_new();
          worksheet = XLSX.utils.json_to_sheet([data]);
        }
        // If sheet exists, append data
        if (workbook.Sheets[sheetName]) {
          const jsonData = XLSX.utils.sheet_to_json(worksheet);
          jsonData.push(data);
          worksheet = XLSX.utils.json_to_sheet(jsonData);
        }
        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        XLSX.writeFile(workbook, path);
        return { success: true };
      } catch (error) {
        return { error: error.message };
      }
    }
  });
} */
 
// module.exports = (on, config) => {
//   on('before:browser:launch', (browser ={}, launchOptions) =>{
//     if(browser.family === 'chromium'){
//       launchOptions.args.push('--disable-dev-shm-usage')
//     }
//    return launchOptions;
//   })
// // }