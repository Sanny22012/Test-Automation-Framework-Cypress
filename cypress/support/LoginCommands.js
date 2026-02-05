const fs = require("fs");

Cypress.Commands.add('launchUrl', () => {
    var level = Cypress.env('level');
    cy.fixture('./properties/properties.json').then((data) => {
        console.log(data.fuse)
        //cy.log(data.fuse);
        for (let item of data.fuse) {
            if (level == item.level) {
                cy.visit(item.URL);
                //cy.wait(2000)
            }
        }
    });
})

Cypress.Commands.add('login', () => {
    //cy.fixture('/properties/Env_Credentials.json').then(function (credentials) {
      //  cy.loginOktaApi();
    cy.loginOktaApiFuse();
    //cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/login')
    //cy.log("Username is " + credentials.username)
    cy.wait(4000)
    // cy.get('#okta-signin-username').type(credentials.username)
    // cy.get('#okta-signin-password').type(credentials.password)
    // cy.get('#okta-signin-submit').click()
    cy.get('body').find('#custom-input-0', { timeout: 150000 }).should('be.visible')
    //})
})
Cypress.Commands.add('Okta_Login', () => {
    const username = Cypress.env("USERNAME");
    const password = Cypress.env("PASSWORD");
    cy.get("input[id='input28']",{timeout:7000}).type(username)
    cy.log("Entering password: ********");
    cy.get("input[id='input36").type(password)
    cy.get("input[class='button button-primary']").click({force:true})
})
Cypress.Commands.add('addLocation1', () => {
    cy.log("Location going to add is " + "DNEK")

cy.get('#custom-input-0').type("DNEK")
cy.get('button > .ng-star-inserted').click
})

Cypress.Commands.add('addLocation', (loc) => {
    cy.log("Location going to add is " + loc)
 
    //loc = "DNEK"
    //cy.get('body').find('#custom-input-0',{timeout:150000}).should('be.visible')
 
    cy.get('body').then($body => {
        if ($body.find('#custom-input-0').length > 0) {
            cy.log("len: " + $body.find('#custom-input-0').length)
            cy.get('#custom-input-0').then($header => {
                if ($header.is(':visible')) {
                    cy.get('#custom-input-0').type(loc, { force: true })
                    cy.log("Location going to add is " + loc);
                    cy.get('button').contains('Continue').click({ force: true })
                }
 
                else {
                    // cy.get('span.dashboard-locID-link')
                    cy.get("span[class='navigation-link ng-star-inserted']")
                    //cy.get('span.dashboard-locID')
                        .invoke('text').then((currentloc) => {
                            cy.log("Current location: " + currentloc + ", Expected location is: " + loc)
                            if (currentloc !== loc) {
                                cy.changeLocationID(loc)
                            }
 
                        })
                }
 
 
            })
        } else {
            //cy.get('span.dashboard-locID-link')
            cy.get("span[class='navigation-link ng-star-inserted']")
                .invoke('text').then((currentloc) => {
                    cy.log("Current location: " + currentloc + ", Expected location is: " + loc)
                    if (currentloc !== loc) {
                        cy.changeLocationID(loc)
                    }
 
                })
        }
 
    })
    cy.wait(1000)
 
})






