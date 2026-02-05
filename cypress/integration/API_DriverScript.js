import RSCS_DriverScript from "../support/drivers/RSCS_DriverScript";
import RPPS_DriverScript from "../support/drivers/RPPS_DriverScript";

/*
Starting of the execution
Read runtime arguments environment level and application need to be executed
It will call application drivers*/

describe("RTShip_BackEnd automation", () => {

    var app = Cypress.env("application");
    var testing_Type = Cypress.env("testingtype");
    var pckg = Cypress.env("testdata")
    const todaysDate = Cypress.moment().format("YYYY-MM-DD");

    before(function () {
        cy.writeFile('cypress/output/'+app+'_'+todaysDate+'.csv', "TC No: "+ "TestCase_Name" + ","+ "Location" + ","+ "countryCode" + ","+"stateName" +","+ "Acc_type" + "," + "pkg_count" + "," + "Trk_No" + "," + "Barcode" + '\r\n', { flag: 'a+' })

    })
    Cypress.on("uncaught:exception", (err, runnable) => {
        
        return false;
      });

      switch (app) {
        case "RSCS": {
          let rscs_Driver = new RSCS_DriverScript();
          rscs_Driver.rscsDriver(app, todaysDate);
          break;
        }
        case "RPPS": {
          let rpps_Driver = new RPPS_DriverScript();
          rpps_Driver.rppsDriver(app, todaysDate);        
          break;
        }
        
      }


});
