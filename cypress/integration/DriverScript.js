import RTShipDriver from "../support/drivers/RTShipDriver";
import CheckoutDriver from "../support/Drivers/CheckoutDriver";
//import FuseDriver from '../support/Drivers/FuseDriver';
import OrderMgmtDriver from "../support/Drivers/OrderMgmtDriver";
import OrderEntryDriver from "../support/drivers/OrderEntryDriver";

/*
Starting of the execution
Read runtime arguments environment level and application need to be executed
It will call application drivers*/

describe("FUSE application Framework", () => {
  var app = Cypress.env("application");
  var testing_Type = Cypress.env("testingtype");
  var pckg = Cypress.env("testdata")
  const todaysDate = Cypress.moment().format("MMM_DD_YYYY_HH_mm");

  before(function () {
    cy.clearCookies();
    if (app == "RTShip" && pckg == "sps") {
      cy.writeFile(
        "cypress/output/ShipmentResults_" + todaysDate + ".csv",
        "TestCase_Id" +
          "," +
          "Tracking No." +
          "," +
          "Transaction Id" +
          "," +
          "1D Barcode" +
          "," +
          "Return" +
          "," +
          "Status" +
          "\r\n",
        { flag: "a+" }
      );
    }
    if (app == "RTShip" && pckg == "mps") {
      cy.writeFile(
        "cypress/output/MPS/ShipmentResults_" + todaysDate + ".csv",
        "TestCase_Id" +
          "," +
          "Tracking No." +
          "," +
          "Child Tracking Numbers" +
          "," +
          "1D Barcode" +
          "," +
          "Master Barcode" +
          "," +
          "Child Barcodes" +
          "," +
          "Status" +
          "\r\n",
        { flag: "a+" }
      );
    }
    if (app == "OrderEntry") {
      cy.writeFile(
        "cypress/output/OEResults_" + todaysDate + ".csv",
        "TestCase_Id" + "," + "Order Number" + "\r\n",
        { flag: "a+" }
      );
    }
    if (app == "Checkout") {
      cy.writeFile(
        "cypress/output/OEResults_" + todaysDate + ".csv",
        "TestCase_Id" + "," + "Order Number" + "\r\n",
        { flag: "a+" }
      );
    }

    //   cy.viewport(768,768)
  });

  
  Cypress.on("uncaught:exception", (err, runnable) => {
    //     // returning false here prevents Cypress from
    //     // failing the test
    return false;
  });

  switch (app) {
    case "RTShip": {
      let rtShipDriver = new RTShipDriver();
      rtShipDriver.rtShipAppDriver(testing_Type, todaysDate);
      break;
    }
    case "Checkout": {
      let checkoutDriver = new CheckoutDriver();
      checkoutDriver.checkoutAppDriver(testing_Type, todaysDate);
      break;
    }
    case "OrderEntry": {
      let orderEntryDriver = new OrderEntryDriver();
      orderEntryDriver.orderEntryAppDriver(testing_Type, todaysDate);
      break;
    }
    case "OrderManagement": {
      let orderMgmtDriver = new OrderMgmtDriver();
      orderMgmtDriver.OrderMgmtAppDriver();
      break;
    }

    case "OrderManagement": {
      let orderMgmtDriver = new OrderMgmtDriver();
      orderMgmtDriver.OrderMgmtAppDriver();
      break;
    }
  }
});
