var date = new Date()
var day = date.getDay()
var month = date.getMonth()
var Dt = date.getDate()
Cypress.Commands.add('Validate_Dashboard', (jsonname, data) => {
    cy.checkLocation_Express_Office(jsonname).then(() => {
        cy.log("Location type: " + data.locationtype)
        if (data.locationtype == 'Office') {
            cy.VerifyDashboard_GreetMsg()
            cy.Verifies_Date_Time(data)
            cy.Verify_Final_Shipment_Pickup_block()
            //cy.Verify_Final_Shipment_Pickup_Model_popup()
            //cy.Verify_Final_Shipment_Pickup_Express_Ground_Toggle_YES()
            // cy.PickupConfirm_AlertMsg()
            //cy.Verify_PickupStatus_Office("pickupActive")
            //cy.Verify_Final_Shipment_Pickup_Express_Ground_Toggle_No()
            //cy.PickupUndone_AlertMsg()
            //cy.Verify_PickupStatus_Office("pickupInactive")
            cy.VerifyAccpetPreMeter_Tab()
            cy.VerifyPrintOrder_Tab()
        }
        else {
            cy.VerifyDashboard_GreetMsg()
            cy.Verifies_Date_Time(data)
            cy.Verify_Pickup_Settings_Dashboard(data)
            // cy.Verify_Pickup_Settings_Express_Ground_Toggle_YES()
            // cy.Verify_PickupStatus_Express_Loc("edl-switch checked")
            // cy.Verify_Pickup_Settings_Express_Ground_Toggle_No()
            // cy.Verify_PickupStatus_Express_Loc("edl-switch")
            cy.VerifyAccpetPreMeter_Tab()
            //cy.VerifyPrintOrder_Tab()     
        }

    })

})
Cypress.Commands.add('changeLocationID', (loc) => {
    //cy.get('#custom-input-0')
    //var loc ='DNEK'
    cy.get('p.location-text span')
        .click({ force: true })
        cy.log('location going to add :' +loc)
    //cy.get('edl-input[label="Fedex Location ID"]').find('div.input-wrapper>input').eq(1).clear({ force: true }).type(loc, { force: true })
    //cy.get('.visible > .modal > .modal-content > app-update-location > .center-content > .button-group > [primary=""]').click({ force: true })
    cy.get('input[aria-label="Fedex Location ID"]').eq(1).clear({force:true}).type(loc,{force:true})
    //cy.get('.visible > .modal > .modal-content > app-update-location > .center-content > .button-group > [primary=""]').click({ force: true })
    cy.get('button span.ng-star-inserted').eq(1).click({ force: true })

    //UPDATE: .visible .modal .modal-content .center-content> .button-group > [primary=""]
    //CANCEL: .visible .modal .modal-content .center-content> .button-group > [secondary=""]
    //cy.get('.center-content > .button-group > [secondary=""]').click({ force: true })
    cy.wait(5000)
    // cy.get('p.location-text span')
    //     //cy.get('#custom-input-0')
    //     .invoke('text').then((locationId) => {
    //         expect(locationId).to.be.equal(loc)
    //     })
})


//Dashboard functionality  
Cypress.Commands.add('VerifyDashboard_GreetMsg', () => {
    cy.fixture('/rtship/jsons/RTShip_29.json').then(function (credentials) {
        var user = credentials.name
        var Time = new Date().getHours()
        cy.log(Time)
        if (Time >= 0 && Time < 12) {
            cy.get('.dashboard-greeting.ng-star-inserted').invoke('text').then((msg) => {
                expect(msg).to.equal('Good Morning, ' + user + '!')
            })
        } if (Time >= 12 && Time < 18) {
            cy.get('.dashboard-greeting.ng-star-inserted').invoke('text').then((msg) => {
                expect(msg).to.equal('Good Afternoon, ' + user + '!')
            })
        } if (Time >= 18 && Time < 24) {
            cy.get('.dashboard-greeting.ng-star-inserted').invoke('text').then((msg) => {
                expect(msg).to.equal('Good Evening, ' + user + '!')
            })
        }
    })
})

Cypress.Commands.add('Verifies_Date_Time', function (data) {
    var date = new Date()
    var day = date.getDay()
    var month = date.getMonth()
    var Dt = date.getDate()
    cy.get('.eyebrow.dashboard-date').invoke('text').then((txt) => {
        cy.log(txt)
        var Time = new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true })
        var DayDate = data.weekdays[day] + "," + " " + data.months[month] + " " + Dt
        cy.get('.row.dashboard-heading>div').eq(1).invoke('text').then((msg) => {
            expect(msg).to.equal(txt + DayDate + Time)
        })
    })
})

Cypress.Commands.add('Verify_Final_Shipment_Pickup_block', function () {
    //Block title
    cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').invoke('text').then((msg) => {
        expect(msg).to.equal('Final Shipment Pickup')
    })

    //Checking Ground and Express labels
//    if(day == 0 || day ==2){
//     cy.get('div.description').contains('No Ground or Express pickup today')
//    }
//    if{
    cy.get('.dashboard-card__pickupIcon.ng-star-inserted>span').its('length').then((size) => {
        cy.log(size)
        if (size == 2) {
           
            cy.get('.dashboard-card__pickupIcon.ng-star-inserted>span').eq(0).invoke('text').then((txt) => {
                expect(txt).to.equal('Ground')
            })
            cy.get('.dashboard-card__pickupIcon.ng-star-inserted>span').eq(1).invoke('text').then((txt) => {
                expect(txt).to.equal('Express')
            })
        } else {
            cy.get('.dashboard-card__pickupIcon.ng-star-inserted>span').invoke('text').then((txt) => {
                expect(txt).to.equal('Express')

            })
        }
    })


    //Checking Ground and Express pickup state is active or inactive
    cy.get('.dashboard-card__pickupIcon.ng-star-inserted>edl-icon').eq(0).invoke('attr', 'class').then((state) => {
        if (state == 'pickupInactive') {
            cy.log('Ground pickup is set to: ' + state)
        }
        else {
            cy.log('Ground pickup is set to: ' + state)
        }
    })
    cy.get('.dashboard-card__pickupIcon.ng-star-inserted>edl-icon').eq(1).invoke('attr', 'class').then((state) => {
        if (state == 'pickupInactive') {
            cy.log('Express pickup is set to: ' + state)
        }
        else {
            cy.log('Express pickup is set to: ' + state)
        }
    })


})






/*it('Verify "Final Shipment Pickup" popup window exist', function () {
    cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
    cy.get('div.modal-content').should('be.visible')
})*/

Cypress.Commands.add('Verify_Final_Shipment_Pickup_Model_popup', function () {
    var date = new Date()
    var day = date.getDay()
    //Verify Popup title and help message
    cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
    cy.get('div.center-content>h2:visible').invoke('text').then((txt) => {
        expect(txt).to.equal('Final Shipment Pickup')
    })
    cy.get('div.center-content>p:visible').invoke('text').then((txt) => {
        expect(txt).to.equal('Has the final pickup occurred?')
    })

    //Verify "Final Shipment Pickup" Default Express toggle state
    cy.get('edl-switch[name="expressPickupItem"] span').invoke('text').then((txt) => {
        cy.log('Toggle name is : ' + txt)
        expect(txt).to.equal('Express ')
    })
    cy.get('edl-switch[name="expressPickupItem"] div>div').invoke('text').then((state) => {
        cy.log('Default Toggle state is : ' + state)
        expect(state).to.equal('NO')
    })

    //Verify "Final Shipment Pickup" Default Ground toggle state
    if (day == 0 || day == 6) {
        cy.get('input[name="groundPickupItem"]').should('be.disabled')
        cy.get('edl-switch[name="groundPickupItem"] span').invoke('text').then((txt) => {
            cy.log('Toggle name is : ' + txt)
            expect(txt).to.equal('Ground ')
        })
        cy.get('edl-switch[name="groundPickupItem"] div>div').invoke('text').then((state) => {
            cy.log('Default Toggle state is : ' + state)
            expect(state).to.equal('NO')
        })

    } else {
        cy.get('input[name="groundPickupItem"]').should('not.be.disabled')
        cy.get('edl-switch[name="groundPickupItem"] span').invoke('text').then((txt) => {
            cy.log('Toggle name is : ' + txt)
            expect(txt).to.equal('Ground ')
        })
        cy.get('edl-switch[name="groundPickupItem"] div>div').invoke('text').then((state) => {
            cy.log('Default Toggle state is : ' + state)
            expect(state).to.equal('NO')
        })

    }

    //Verify "Final Shipment Pickup" CANCEL & CONFIRM buttons
    cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.enabled')
    cy.get('button').contains(' Cancel ').should('be.visible').click()
    cy.get('div.modal-content').should('not.be.visible')

})
/*Cypress.Commands.add('final_Shipment_Pickup_Toggle', function (loctype) {
    var date = new Date()
    var day = date.getDay()
    var ground_state, express_state
    
    if (loctype == 'OFFICE') {
        //Checking Ground and Express labels
        cy.get('.dashboard-card__pickupIcon.ng-star-inserted>span').its('length').then((size) => {
            cy.log(size)
            if (size == 2) {
                //Checking Ground and Express pickup state is active or inactive
                cy.get('.dashboard-card__pickupIcon.ng-star-inserted>edl-icon').eq(0).invoke('attr', 'class').then((state) => {
                    ground_state = state
                    cy.get('.dashboard-card__pickupIcon.ng-star-inserted>edl-icon').eq(1).invoke('attr', 'class').then((state1) => {
                        express_state = state1
                        cy.log("states are: " + ground_state + ", " + express_state)
                        if (ground_state == 'pickupInactive' && express_state == 'pickupInactive') {
                            cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                            cy.SetGroundToggle_Office('YES')
                            cy.SetExpressToggle_Office('YES')
                            cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()

                        }
                        else if (ground_state == 'pickupActive' && express_state == 'pickupInactive') {
                            cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                            cy.SetExpressToggle_Office('YES')
                            cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
                        }
                        else if (ground_state == 'pickupInactive' && express_state == 'pickupActive') {
                            cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                            cy.SetGroundToggle_Office('YES')
                            cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
                        }
                    })
                })

            }

        })
    }
    else if (loctype == 'EXPRESS') {
        //Checking Ground and Express labels
        cy.get('.afterpickup-express__switch span').its('length').then((size) => {
            cy.log(size)
            if (size == 2) {
                //Verify Express Default toggle state
                cy.get('.afterpickup-express__switch edl-switch div div').eq(1).invoke('text').then((exp_state) => {
                    if (exp_state == 'NO') {
                        cy.SetExpressToggle_Express_Loc('YES')
                    }
                })
                //Verify Ground Default toggle state
                if (day == 1 || day == 2 || day == 3 || day == 4 || day == 5) {
                    cy.get('.afterpickup-express__switch edl-switch div input').eq(0).should('not.be.disabled')
                    cy.get('.afterpickup-express__switch edl-switch div div').eq(0).invoke('text').then((grd_state) => {
                        if (grd_state == 'NO') {
                            cy.SetGroundToggle_Express_Loc('YES')
                        }
                    })
                }

            }
        })
    }
    cy.wait(1000)
})*/

Cypress.Commands.add('final_Shipment_Pickup_Toggle', function (loctype, locationId) {
    //var locId
    var date = new Date()
    var day = date.getDay()
    var ground_state, express_state
    cy.log("This is location type " + loctype)
    

    // if (loctype == 'OFFICE' && locationId =='ERIK') {
    //     //Checking Ground and Express labels
    //     cy.get('.dashboard-card__card div.ng-star-inserted').should('have.text',' No Ground or Express pickup today. ')
            
    //         cy.log('No Ground or Express pickup today')
        
    // }

     if (loctype == 'OFFICE' ) {
        //Checking Ground and Express labels
        if(day !=1){ 
        cy.get('.dashboard-card__pickupIcon.ng-star-inserted>span').its('length').then((size) => {
            
            cy.log(size)
            if (size == 2) {
                //Checking Ground and Express pickup state is active or inactive
                if (day == 3 || day == 4 || day == 5 || day == 6 || day == 7 ) {
                    cy.wait(3000)
                    cy.get('.dashboard-card__pickupIcon.ng-star-inserted>edl-icon').eq(0).invoke('attr', 'class').then((state) => {
                        ground_state = state
                        cy.get('.dashboard-card__pickupIcon.ng-star-inserted>edl-icon').eq(1).invoke('attr', 'class').then((state1) => {
                            express_state = state1
                            cy.log("states are: " + ground_state + ", " + express_state)
                            if (ground_state == 'pickupInactive' && express_state == 'pickupInactive') {
                                cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                                cy.SetGroundToggle_Office('YES')
                                cy.SetExpressToggle_Office('YES')
                                cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()

                            }
                            else if (ground_state == 'pickupActive' && express_state == 'pickupInactive') {
                                cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                                cy.SetExpressToggle_Office('YES')
                                cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
                            }
                            else if (ground_state == 'pickupInactive' && express_state == 'pickupActive') {
                                cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                                cy.SetGroundToggle_Office('YES')
                                cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
                            }
                        })
                    })
                }

            }

        })
    }
    }
    else if (loctype == 'EXPRESS') {
        //Checking Ground and Express labels
        cy.get('.afterpickup-express__switch span').its('length').then((size) => {
            cy.log(size)
            if (size == 2) {
                if (day == 3 || day == 4 || day == 5 || day ==6 ) {
                    //Verify Express Default toggle state
                    cy.get('.afterpickup-express__switch edl-switch div div').eq(1).invoke('text').then((exp_state) => {
                        if (exp_state == 'NO') {
                            cy.SetExpressToggle_Express_Loc('YES')
                        }
                    })
                    //Verify Ground Default toggle state
                }
                if(day == 3 || day == 4 || day == 5){
                    cy.get('.afterpickup-express__switch edl-switch div input').eq(0).should('not.be.disabled')
                    cy.get('.afterpickup-express__switch edl-switch div div').eq(0).invoke('text').then((grd_state) => {
                        if (grd_state == 'NO') {
                            cy.SetGroundToggle_Express_Loc('YES')
                        }
                    })
                }

            }
        })
    }
    cy.wait(1000)
})

Cypress.Commands.add('Verify_Final_Shipment_Pickup_Express_Ground_Toggle_YES', function () {
    cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
    cy.SetExpressToggle_Office('YES')
    if (day == 2 || day == 3 || day == 4 || day == 5) {
        cy.SetGroundToggle_Office('YES')
    }
    cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
    cy.wait(5000)
})

Cypress.Commands.add('Verify_Final_Shipment_Pickup_Express_Ground_Toggle_No', function () {
    cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
    cy.SetExpressToggle_Office('NO')
    if ( day == 2 || day == 3 || day == 4 || day == 5) {
        cy.SetGroundToggle_Office('NO')
    }
    cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
    cy.wait(5000)

})

Cypress.Commands.add('VerifyAccpetPreMeter_Tab', (data) => {
   
    cy.wait(3000)
    
    cy.get('a.dashboard-card__link[href="/oe/shipping"] div.description').should('have.text', ' Accept and process pre-metered packages. ')
    cy.get('a.dashboard-card__link[href="/oe/shipping"] h4').should('have.text', 'Accept Pre-Metered')
    
        cy.get('body').find('div.dashboard-card').eq(1).click()

    cy.get('h2.header__title').invoke('text').then((title) => {
        expect(title).to.be.equal('Pre-Metered')

    
    })
        
    
    

    
    //cy.wait(4000)
    cy.get('edl-icon[icon="dashboard"]', { timeout: 10000 }).click()
})

Cypress.Commands.add('VerifyPrintOrder_Tab', () => {
    cy.get('body').then(($body) => {
        if ($body.find('div.dashboard-card').length > 2) {
            cy.wait(4000)
            cy.get('a.dashboard-card__link[href="/oe/print-order-entry"] div.description').should('have.text', ' Browse products, upload a file, and configure a product. ')
            cy.get('a.dashboard-card__link[href="/oe/print-order-entry"] h4').should('have.text', 'Start a Print Order')
            cy.get('body').find('div.dashboard-card').eq(2).click()

            cy.get('h2.header__title').invoke('text').then((txt) => {
                expect(txt).to.equal(' Print Products ')
            })
        }
    })
    cy.get('edl-icon[icon="dashboard"]').click()
})
Cypress.Commands.add('Verify_PickupStatus_Office', (status) => {
    cy.get('.dashboard-card__pickupIcon.ng-star-inserted>span').its('length').then((size) => {
        if (size == 2) {
            cy.get('.dashboard-card__pickupIcon.ng-star-inserted>edl-icon').eq(0).invoke('attr', 'class').then((state) => {
                expect(state).to.equal(status)
                cy.log('Ground Pickup is set to : ' + state)
            })
            cy.get('.dashboard-card__pickupIcon.ng-star-inserted>edl-icon').eq(1).invoke('attr', 'class').then((state) => {
                expect(state).to.equal(status)
                cy.log('Express Pickup is set to : ' + state)
            })
        } else {
            cy.get('.dashboard-card__pickupIcon.ng-star-inserted>edl-icon').invoke('attr', 'class').then((state) => {
                expect(state).to.equal(status)
                cy.log('Express Pickup is set to : ' + state)
            })
        }
    })
})



Cypress.Commands.add('SetExpressToggle_Office', (option) => {
    cy.get('edl-switch[name="expressPickupItem"] span').invoke('text').then((txt) => {
        cy.log('Toggle name is : ' + txt)
        expect(txt).to.equal('Express ')
    })

    cy.get('edl-switch[name="expressPickupItem"] div>div').invoke('text').then((state) => {
        cy.log('Toggle is set to : ' + state)
        if (state !== option) {
            cy.get('edl-switch[name="expressPickupItem"] div>div').click()
        }
    })
})

Cypress.Commands.add('SetGroundToggle_Office', (option) => {
    cy.get('edl-switch[name="groundPickupItem"] span').invoke('text').then((txt) => {
        cy.log('Toggle name is : ' + txt)
        expect(txt).to.equal('Ground ')
    })

    cy.get('edl-switch[name="groundPickupItem"] div>div').invoke('text').then((state) => {
        cy.log('Toggle is set to : ' + state)
        if (state !== option) {
            cy.get('edl-switch[name="groundPickupItem"] div>div').click()
        }
    })
})


Cypress.Commands.add('checkLocation_Express_Office', (jsonname) => {
    var loctype
    cy.get('p.location-text>span').invoke('text').then((loc) => {
        cy.get('button').contains('Settings').click({ force: true }).then(() => {
            cy.get('edl-flyout-menu-item button').contains('System Details').click({ force: true })
            cy.get('span.container__store-value--store').invoke('text').then((value) => {
                //expect(value).to.contain('substring');
                if (value !== 'FedEx Office Print & Ship Center') {
                    cy.log(loc + " is " + value)
                    loctype = 'Express'
                }
                else {
                    cy.log(loc + " is " + value)
                    loctype = 'Office'
                }
                cy.fixture('/rtship/jsons/' + jsonname).then((data) => {
                    data.locationtype = loctype
                    cy.writeFile('cypress/fixtures/rtship/jsons/' + jsonname, data)
                })

            })
            cy.get('button>edl-icon[icon="close"]').eq(3).click()
        })

    })
})

Cypress.Commands.add('Verify_Pickup_Settings_Dashboard', (data) => {
    if (data.locationtype == 'Express') {

        //Checking content in Pickup settings
        cy.get('div.afterpickup-express__header h1').invoke('text').then((txt) => {
            expect(txt).to.equal('Pickup Settings')
        })
        cy.get('div.afterpickup-express__header span').invoke('text').then((txt) => {
            expect(txt).to.equal('Has the final pickup occurred?')
        })

        //Checking Ground and Express labels
        cy.get('.afterpickup-express__switch span').its('length').then((size) => {
            cy.log(size)
            if (size == 2) {
                cy.get('.afterpickup-express__switch span').eq(0).invoke('text').then((txt) => {
                    expect(txt).to.equal('Ground ')
                })
                cy.get('.afterpickup-express__switch span').eq(1).invoke('text').then((txt) => {
                    expect(txt).to.equal('Express ')
                })
            } else {
                cy.get('.afterpickup-express__switch span').invoke('text').then((txt) => {
                    expect(txt).to.equal('Express ')
                })
            }
        })


        //Verify Express Default toggle state
        if (day == 0 ) {
            cy.get('.afterpickup-express__switch edl-switch div input').eq(0).should('be.disabled')
        cy.get('.afterpickup-express__switch edl-switch div div').eq(1).invoke('text').then((txt) => {
            cy.log('Default Toggle state is : ' + txt)
            expect(txt).to.equal('NO')
        })
    }

        //Verify Ground Default toggle state
        if (day == 0 || day == 6) {
            cy.get('.afterpickup-express__switch edl-switch div input').eq(0).should('be.disabled')
            cy.get('.afterpickup-express__switch edl-switch div div').eq(0).invoke('text').then((txt) => {
                cy.log('Default Toggle state is : ' + txt)
                expect(txt).to.equal('NO')
            })

        } else {
            cy.get('.afterpickup-express__switch edl-switch div input').eq(0).should('not.be.disabled')
            cy.get('.afterpickup-express__switch edl-switch div div').eq(0).invoke('text').then((txt) => {
                cy.log('Default Toggle state is : ' + txt)
                expect(txt).to.equal('YES')
            })

        }

        //cy.Verify_PickupStatus_Express_Loc("edl-switch")
    }
})
Cypress.Commands.add('SetExpressToggle_Express_Loc', (option) => {
    cy.get('.afterpickup-express__switch span').eq(1).invoke('text').then((txt) => {
        cy.log('Toggle name is : ' + txt)
        expect(txt).to.equal('Express ')
    })
    cy.get('.afterpickup-express__switch edl-switch div div').eq(1).invoke('text').then((state) => {
        cy.log('Default Toggle state is : ' + state)
        if (state !== option) {
            cy.get('.afterpickup-express__switch edl-switch div div').eq(1).click()
        }

    })
})
Cypress.Commands.add('Verify_Pickup_Settings_Express_Ground_Toggle_YES', function () {
    cy.SetExpressToggle_Express_Loc('YES').then(() => {
        cy.PickupConfirm_AlertMsg_Express_Loc("Express")
    })

    if (day == 1  || day == 3 || day == 4 || day == 5) {
        cy.SetGroundToggle_Express_Loc('YES').then(() => {
            cy.PickupConfirm_AlertMsg_Express_Loc("Ground")
        })
    }

})
Cypress.Commands.add('Verify_Pickup_Settings_Express_Ground_Toggle_No', function () {
    cy.SetExpressToggle_Express_Loc('NO').then(() => {
        cy.PickupUndone_AlertMsg_Express_Loc("Express")
    })

    if (day == 1 ||  day == 3 || day == 4 || day == 5) {
        cy.SetGroundToggle_Express_Loc('NO').then(() => {
            cy.PickupUndone_AlertMsg_Express_Loc("Ground")
        })
    }

})

Cypress.Commands.add('SetGroundToggle_Express_Loc', (option) => {
    cy.get('.afterpickup-express__switch span').eq(0).invoke('text').then((txt) => {
        cy.log('Toggle name is : ' + txt)
        expect(txt).to.equal('Ground ')
    })
    cy.get('.afterpickup-express__switch edl-switch div div').eq(0).invoke('text').then((state) => {
        cy.log('Default Toggle state is : ' + state)
        if (state !== option) {
            cy.get('.afterpickup-express__switch edl-switch div div').eq(0).click()
        }

    })
})
//edl-switch checked
Cypress.Commands.add('Verify_PickupStatus_Express_Loc', (status) => {
    cy.get('.afterpickup-express__switch edl-switch div div').its('length').then((size) => {
        if (size == 2) {
            cy.get('.afterpickup-express__switch edl-switch div input').eq(0).invoke('attr', 'class').then((state) => {
                expect(state).to.equal(status)
                cy.log('Ground Pickup is set to : ' + state)
            })
            cy.get('.afterpickup-express__switch edl-switch div input').eq(1).invoke('attr', 'class').then((state) => {
                expect(state).to.equal(status)
                cy.log('Express Pickup is set to : ' + state)
            })
        } else {
            cy.get('.afterpickup-express__switch edl-switch div input').invoke('attr', 'class').then((state) => {
                expect(state).to.equal(status)
                cy.log('Express Pickup is set to : ' + state)
            })
        }
    })
})



Cypress.Commands.add('PickupConfirm_AlertMsg', () => {
    if (new Date().getDay() == 1 || new Date().getDay() == 2 || new Date().getDay() == 3 || new Date().getDay() == 4 || new Date().getDay() == 5) {

        cy.get('div.message-content').eq(0).invoke('text').then((msg) => {
            cy.log(msg)

            if (msg.includes('retry')) {
                cy.log('I am in Loop1')
                cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                cy.get('edl-switch[name="expressPickupItem"] div>div').click()
                cy.get('edl-switch[name="groundPickupItem"] div>div').click()
                cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
                cy.get('.alerts__description.ng-tns-c2-0').eq(0).invoke('text').then((alert) => {
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Final Ground pickup confirmed at ' + Time1)
                    cy.log('Ground Pickup avaialable, since today is ' + new Date().getDay())
                })
                cy.get('.alerts__description.ng-tns-c2-0').eq(1).invoke('text').then((alert) => {
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Final Express pickup confirmed at ' + Time1)
                })
                cy.get('edl-icon.ng-tns-c2-0').eq(0).click()
                cy.get('edl-icon.ng-tns-c2-0').eq(1).click()
            }
            else {
                cy.log('I am in Loop2')
                cy.get('.alerts__description.ng-tns-c2-0').eq(0).invoke('text').then((alert) => {
                    cy.log(alert.toString())
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Final Ground pickup confirmed at ' + Time1)

                    cy.log('Ground Pickup avaialable, since today is ' + new Date().getDay())
                })
                cy.get('.alerts__description.ng-tns-c2-0').eq(1).invoke('text').then((alert) => {
                    cy.log(alert.toString())
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Final Express pickup confirmed at ' + Time1)

                })
                cy.get('edl-icon.ng-tns-c2-0').eq(0).click()
                cy.get('edl-icon.ng-tns-c2-0').eq(1).click()
            }
        })
    } else {

        cy.get('div.message-content').eq(0).invoke('text').then((msg) => {
            cy.log(msg)

            if (msg.includes('retry')) {
                cy.log('I am in Loop3')
                cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                cy.get('edl-switch[name="expressPickupItem"] div>div').click()
                cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
                cy.get('.alerts__description.ng-tns-c2-0').invoke('text').then((alert) => {
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Final Express pickup confirmed at ' + Time1)
                    cy.get('edl-icon.ng-tns-c2-0').click()
                    cy.log('No Ground Pickup avaialable, since today is ' + new Date().getDay())
                })
            }
            else {
                cy.log('I am in Loop4')
                cy.log(new Date().getDay())
                cy.get('.alerts__description.ng-tns-c2-0').invoke('text').then((alert) => {
                    cy.log(alert.toString())
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Final Express pickup confirmed at ' + Time1)
                    cy.get('edl-icon.ng-tns-c2-0').click()
                    cy.log('No Ground Pickup avaialable, since today is ' + new Date().getDay())
                })
            }
        })
    }
})

Cypress.Commands.add('PickupUndone_AlertMsg', () => {
    if (new Date().getDay() == 1 || new Date().getDay() == 2 || new Date().getDay() == 3 || new Date().getDay() == 4 || new Date().getDay() == 5) {

        cy.get('div.message-content').eq(0).invoke('text').then((msg) => {
            cy.log(msg)

            if (msg.includes('retry')) {
                cy.log('I am in Undone Retry Loop')
                cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                cy.get('edl-switch[name="expressPickupItem"] div>div').click()
                cy.get('edl-switch[name="groundPickupItem"] div>div').click()
                cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
                cy.get('.alerts__description.ng-tns-c2-0').eq(0).invoke('text').then((alert) => {
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Ground pickup time undone successfully')
                })
                cy.get('.alerts__description.ng-tns-c2-0').eq(1).invoke('text').then((alert) => {
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Express pickup time undone successfully')
                })
                cy.get('edl-icon.ng-tns-c2-0').eq(0).click()
                cy.get('edl-icon.ng-tns-c2-0').eq(1).click()
            }
            else {
                cy.log('I am in Undone Retry Loop')
                cy.get('.alerts__description.ng-tns-c2-0').eq(0).invoke('text').then((alert) => {
                    cy.log(alert.toString())
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Ground pickup time undone successfully')
                })
                cy.get('.alerts__description.ng-tns-c2-0').eq(1).invoke('text').then((alert) => {
                    cy.log(alert.toString())
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Express pickup time undone successfully')
                })
                cy.get('edl-icon.ng-tns-c2-0').eq(0).click()
                cy.get('edl-icon.ng-tns-c2-0').eq(1).click()
            }
        })
    } else {

        cy.get('div.message-content').eq(0).invoke('text').then((msg) => {
            cy.log(msg)

            if (msg.includes('retry')) {
                cy.log('I am in Loop3')
                cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
                cy.get('edl-switch[name="expressPickupItem"] div>div').click()
                cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
                cy.get('.alerts__description.ng-tns-c2-0').invoke('text').then((alert) => {
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Express pickup time undone successfully')
                    cy.get('edl-icon.ng-tns-c2-0').click()
                })
            }
            else {
                cy.log('I am in Loop4')
                cy.log(new Date().getDay())
                cy.get('.alerts__description.ng-tns-c2-0').invoke('text').then((alert) => {
                    cy.log(alert.toString())
                    var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                    expect(alert).to.equal('Express pickup time undone successfully')
                    cy.get('edl-icon.ng-tns-c2-0').click()
                })
            }
        })
    }
})

Cypress.Commands.add('ExpressPickupUndone_AlertMsg', () => {
    cy.get('div.message-content').invoke('text').then((msg) => {
        cy.log(msg)

        if (msg.includes('retry')) {
            cy.get('.dashboard-card__link h4').contains('Final Shipment Pickup').click()
            cy.get('edl-switch[name="expressPickupItem"] div>div').click()
            cy.get('.final-shipment-pickup-equal-sizing span').should('not.be.disabled').click()
            cy.get('.alerts__description.ng-tns-c1-0').invoke('text').then((alert) => {
                var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                expect(alert).to.equal('Express pickup time undone successfully')
                cy.get('edl-icon.ng-tns-c1-0').click()

            })
        } else {
            cy.get('.alerts__description.ng-tns-c1-0').invoke('text').then((alert) => {
                cy.log(alert.toString())
                var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                expect(alert).to.equal('Express pickup time undone successfully')
                cy.get('edl-icon.ng-tns-c1-0').click()
            })
        }

    })
})

Cypress.Commands.add('PickupConfirm_AlertMsg_Express_Loc', (togglename) => {
    if (new Date().getDay() == 1 || new Date().getDay() == 2 || new Date().getDay() == 3 || new Date().getDay() == 4 || new Date().getDay() == 5) {

        cy.get('div.message-content').eq(0).invoke('text').then((msg) => {
            cy.log(msg)
            cy.log("I am validating on WeekDays")
            cy.get('.alerts__description.ng-tns-c2-0').eq(0).invoke('text').then((alert) => {
                cy.log(alert.toString())
                var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                expect(alert).to.equal('Final ' + togglename + ' pickup confirmed at ' + Time1 + '.')
                if (togglename == "Ground") {
                    cy.log('Ground Pickup avaialable, since today is ' + new Date().getDay())
                }
            })
            cy.get('edl-icon.ng-tns-c2-0').click()

        })

    } else {
        cy.get('div.message-content').eq(0).invoke('text').then((msg) => {
            cy.log(msg)
            cy.log("I am validating on Weekend")
            cy.log(new Date().getDay())
            cy.get('.alerts__description.ng-tns-c2-0').invoke('text').then((alert) => {
                cy.log(alert.toString())
                var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                expect(alert).to.equal('Final Express pickup confirmed at ' + Time1 + '.')
                cy.get('edl-icon.ng-tns-c2-0').click()
                cy.log('No Ground Pickup avaialable, since today is ' + new Date().getDay())
            })
        })
    }


})
Cypress.Commands.add('PickupUndone_AlertMsg_Express_Loc', (togglename) => {
    if (new Date().getDay() == 1 || new Date().getDay() == 2 || new Date().getDay() == 3 || new Date().getDay() == 4 || new Date().getDay() == 5) {
        cy.get('div.message-content').eq(0).invoke('text').then((msg) => {
            cy.log(msg)
            cy.log('I am validating on WeekDays')
            cy.get('.alerts__description.ng-tns-c2-0').eq(0).invoke('text').then((alert) => {
                cy.log(alert.toString())
                var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                expect(alert).to.equal(togglename + ' pickup time undone successfully.')
            })

            cy.get('edl-icon.ng-tns-c2-0').click()
        })
    } else {
        cy.get('div.message-content').eq(0).invoke('text').then((msg) => {
            cy.log(msg)
            cy.log('I am validating on Weekend')
            cy.log(new Date().getDay())
            cy.get('.alerts__description.ng-tns-c2-0').invoke('text').then((alert) => {
                cy.log(alert.toString())
                var Time1 = new Date().toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
                expect(alert).to.equal('Express pickup time undone successfully.')
                cy.get('edl-icon.ng-tns-c2-0').click()
            })

        })
    }
})
























