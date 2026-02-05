// ***********************************************************
// This example support/index.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************
 
// Import commands.js using ES2015 syntax:
 
 
//import 'cypress-wait-until';
import './LoginCommands.js';
import './OktaAuthentication.js';
import './AcceptCommands.js'
import './ShipmentAPICommands.js'
import './ShipmentLog.js'
import './CheckoutCommands.js'
import './DashboardCommands.js'
import './StartShipmentCommands.js'
import './OrderEntryCommands.js'
import './ConfiguratorCommands.js'
import './SearchPageCommands.js'
import './DetailpageCommand.js'
import './OrderManagementAPI.js'
import './prodDrilldown.js'
import './Accept_and_HalRelease.js'
import './Print_Mobile_Label.js'
//import './ModifyCommands.js'
import './Parcel.js'
import '@shelex/cypress-allure-plugin'
 
require('cypress-xpath')
import addContext from 'mochawesome/addContext';
Cypress.on("test:after:run", (test, runnable) => {
    if (test.state === "failed") {
        const screenshot = `../cypress/screenshots/${Cypress.spec.name}/${runnable.parent.title} -- ${test.title} (failed).png`;
        addContext({ test }, screenshot);
    }
});
 

 
// Cypress.Commands.add("addContext", (context) => {
//     cy.once("test:after:run", (test) => {
//         addContext({ test }, context);
//     });
// });
 
// Cypress.Commands.add("addScreenshotContext", (screenshotName)=>{
//     cy.addContext({test}, 'screenshots/${screenshotName}.png');
// });
 
/*let isSoftAssertion = false;
let errors = [];
chai.softExpect = function ( ...args ) {
    isSoftAssertion = true;
    return chai.expect(...args);
},
chai.softAssert = function ( ...args ) {
    isSoftAssertion = true;
    return chai.assert(...args);
}
const origAssert = chai.Assertion.prototype.assert;
chai.Assertion.prototype.assert = function (...args) {
    if ( isSoftAssertion ) {
        try {
            origAssert.call(this, ...args)
        } catch ( error ) {
            errors.push(error);
        }
        isSoftAssertion = false;
    } else {
        origAssert.call(this, ...args)
    }
};
// monkey-patch `Cypress.log` so that the last `cy.then()` isn't logged to command log
const origLog = Cypress.log;
Cypress.log = function ( data ) {
    if ( data && data.error && /soft assertions/i.test(data.error.message) ) {
        data.error.message = '\n\n\t' + data.error.message + '\n\n';
        throw data.error;
    }
    return origLog.call(Cypress, ...arguments);
};
// monkey-patch `it` callback so we insert `cy.then()` as a last command 
// to each test case where we'll assert if there are any soft assertion errors
function itCallback ( func ) {
    func();
    cy.then(() => {
        if ( errors.length ) {
            const _ = Cypress._;
            let msg = '';
            if ( Cypress.browser.isHeaded ) {
                msg = 'Failed soft assertions... check log above ↑';
            } else {
                _.each( errors, error => {
                    msg += '\n' + error;
                });
                msg = msg.replace(/^/gm, '\t');
            }
            throw new Error(msg);
        }
    });
}
const origIt = window.it;
window.it = (title, func) => {
    origIt(title, func && (() => itCallback(func)));
};
window.it.only = (title, func) => {
    origIt.only(title, func && (() => itCallback(func)));
};
window.it.skip = (title, func) => {
    origIt.skip(title, func);
};
beforeEach(() => {
    errors = [];
});
afterEach(() => {
    errors = [];
    isSoftAssertion = false;
});
 
*/
 