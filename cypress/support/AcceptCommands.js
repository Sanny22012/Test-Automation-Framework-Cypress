

Cypress.Commands.add('gotoAcceptPremetered', () => {
    cy.get('div.flyout-menu-container edl-icon[icon="ship"]').click().then(() => {
        cy.get('edl-flyout-menu-item').contains('Accept Pre-Metered').click({ force: true })
    })
})



Cypress.Commands.add('gotoSettings', () => {
    cy.get('button').contains('Settings').click().then(() => {
        cy.get('edl-flyout-menu-item').contains('System Details').click({ force: true })
    })
})

Cypress.Commands.add('gotoDashboard', () => {
    cy.get('edl-side-nav-item.ng-star-inserted').eq(0).click()
})

Cypress.Commands.add('invalid_Trackinginput', () => {
    cy.get('a.EnterTrackingLink').click()
    var invalidinput = ['abcd', 'abcd123', '123124', '$%^&&', 'b4736110041640662d']
    //for checking invalid tracking numbers
    for (var i = 0; i < invalidinput.length; i++) {
        cy.get('input[placeholder="Enter tracking number or barcode"]').clear({ force: true }).type(invalidinput[i], { force: true })
        cy.get('button').contains('ADD').click()
        cy.get('.help-block.errorlabel.ng-star-inserted').invoke('text').then((error) => {
            expect(error).to.equal(' Invalid barcode or tracking number. ')
        })
    }
    cy.get('button').contains(' CANCEL ').click()
})


Cypress.Commands.add('wrong_Trackinginput', () => {
    var invalidbarcode = ['100189055348000380170079498585051895']
    cy.get('a.EnterTrackingLink').click()
    for (var i = 0; i < invalidbarcode.length; i++) {
        cy.get('input[placeholder="Enter tracking number or barcode"]').clear({ force: true }).type(invalidbarcode[i], { force: true })
        cy.get('button').contains('ADD').click()
        cy.get('.message-content > span').eq(0).invoke('text').then((ErrorTitle) => {
            expect(ErrorTitle).to.equal('Please try scanning the package again, or enter the tracking number manually.')
            cy.get('.message-actions edl-icon[icon="close"]').click({ force: true })
        })
    }
    cy.get('button').contains(' CANCEL ').click()
})

Cypress.Commands.add('verify_packedby_diffloc', () => {
    //validate for office location all options are listing
    cy.gotoDashboard()
    // cy.changeLocationID('DNEK')
    cy.createAPIShipment('DOM_GND_ASR.xml')
    cy.gotoAcceptPremetered()
    cy.addTrackingno()
    //validate in table row dropdown
    var packedby = ["Customer packed/ Prepacked ", "Packed by FedEx ", "Packed by FedEx, Damage known ", "Inspected by FedEx ", "Inspected by FedEx, Damage known ", "Refused Inspection ", "Refused Inspection, Damage known "]
    cy.get('.column-inspection div.ngxp__inner.ng-star-inserted').find('edl-dropdown-item').each((options, index, $list) => {
        expect(options.text()).to.equal(packedby[index])
    })
    cy.get('div.visual-checkbox edl-icon.ng-star-inserted').eq(0).click()
    //validate options in action dropdown
    cy.get('.btn-action').click().then(function () {
        cy.get('.style-menu > :nth-child(1)').click()
        cy.get('div.dropdown-container').find('edl-dropdown-item').each((options, index, $list) => {
            expect(options.text()).to.equal(packedby[index])

        })
        cy.get('.paa-modal-equal-sizing > [tertiary=""]').click()
    })
    cy.remove_1pckg()

    //validate for express location all options are not lsiting
    cy.gotoDashboard()
    cy.changeLocationID('PRIA')
    cy.gotoAcceptPremetered()
    cy.addTrackingno()



    var packedbyexp = ["Customer packed/ Prepacked ", "Inspected by FedEx, Damage known ", "Refused Inspection ", "Refused Inspection, Damage known "]
    cy.get('.column-inspection div.ngxp__inner.ng-star-inserted').find('edl-dropdown-item').each((options, index, $list) => {
        expect(options.text()).to.equal(packedbyexp[index])
    })

    //validate options in action dropdown
    cy.get('div.visual-checkbox edl-icon.ng-star-inserted').eq(0).click()
    cy.get('.btn-action').click().then(function () {
        cy.get('.style-menu > :nth-child(1)').click()
        cy.get('div.dropdown-container').find('edl-dropdown-item').each((options, index, $list) => {
            expect(options.text()).to.equal(packedbyexp[index])

        })
        cy.get('.paa-modal-equal-sizing > [tertiary=""]').click()
    })
    cy.remove_1pckg()
})
Cypress.Commands.add('verify_expgndcombinelabeltoprint', () => {
    cy.createMutlipleShipment('DOM_EXP_ASR.xml', 2).then(function () {

        cy.fixture('rtship/jsons/mutliple.json').then(function (barcodes) {
            for (var i = 0; i < 2; i++) {
                cy.get('a.EnterTrackingLink').click()
                cy.get('input[placeholder="Enter tracking number or barcode"]').clear({ force: true }).type(barcodes.one_barcode[i], { force: true })
                cy.get('button').contains('ADD').click()
                cy.get('a.EnterTrackingLink').should('be.visible')
            }
        })
    })

    cy.createAPIShipment('DOM_GND_ASR.xml').then(function () {
        cy.addTrackingno()
    })
    cy.get('div.visual-checkbox edl-icon.ng-star-inserted').eq(0).click()
    cy.get('body').then($body => {
        if ($body.find('div.help-block').length > 0) {
            cy.get('.btn-action').click().then(function () {
                cy.get('.style-menu > :nth-child(2)').click()
            })
            cy.get('div.warn-display').invoke('text').then((msg) => {
                expect(msg).to.equal('3 of the 3 shipments selected have labels which can not be changed or are required to print.')
            })
            cy.get('#custom-dropdown-0').click().then(function () {
                cy.get('div.num-label-dropdown edl-dropdown-item#custom-dropdown-0-1').click()
            })

        } else {
            cy.get('.btn-action').click().then(function () {
                cy.get('.style-menu > :nth-child(2)').click()
            })

        }
    })

    cy.get('div.warn-display').invoke('text').then((msg) => {
        expect(msg).to.equal('1 of the 3 shipments selected have labels which can not be changed or are required to print.')
        cy.get('.num-label-equal-sizing > [tertiary=""]').click()
    })


    cy.remove_allpckg()
})
Cypress.Commands.add('remove_allpckg', () => {
    cy.get('body').then($body => {
        if ($body.find('button.btn-accept').length > 0) {
            cy.get('edl-checkbox[name="masterCheckBox"] input').click({ force: true })
        }
    })
    cy.get('div.menu-container button').click({ force: true })
    cy.get('edl-menu-item').contains('Remove Packages ').click({ force: true })
    cy.get('.remove-button').contains(' YES, REMOVE ').click()
    cy.get('div.package-content.ng-star-inserted').should('not.exist')
})
Cypress.Commands.add('verify_grdlabeltoprint', () => {
    cy.createAPIShipment('DOM_GND_ASR.xml')
    cy.gotoAcceptPremetered()
    cy.addTrackingno()
    // cy.wait(10000)
    cy.get('div.reprint-astra-Cl edl-dropdown.disabled').should('be.visible')
    cy.get('#custom-checkbox-0').click({ force: true })
    cy.get('.btn-action').click().then(function () {
        cy.get('.style-menu > :nth-child(2).disabled').should('be.visible')
        cy.remove_1pckg()
    })

})

Cypress.Commands.add('verify_explabeltoprint', () => {
    cy.createAPIShipment('DOM_EXP_ASR.xml').then(function () {
        cy.gotoAcceptPremetered()
        cy.addTrackingno()
    })

    // cy.wait(10000)
    cy.get('div.reprint-astra-Cl edl-dropdown.ng-valid ').should('not.be.disabled')
    cy.get('body').then($body => {
        if ($body.find('div.help-block').length > 0) {
            cy.log('Commit label need to print')
            cy.get('div.help-block').invoke('text').then((msg) => {
                expect(msg).to.equal(' Commit date changed, a replacement label will print. ')
            });
            cy.get('div.reprint-astra-Cl edl-dropdown-item.disabled div').invoke('text').then((val) => {
                expect(val).to.equal(' 0 ')
            });
            cy.get('div.reprint-astra-Cl div.item-container').eq(1).invoke('text').then((res) => {
                expect(res).to.equal(' 1 ')
            })
            cy.get('div.reprint-astra-Cl div.item-container').eq(2).invoke('text').then((res) => {
                expect(res).to.equal(' 2 ')
            })
        } else {
            cy.log('Commit label no need to print')
            cy.get('div.reprint-astra-Cl div.item-container').eq(0).invoke('text').then((res) => {
                expect(res).to.equal(' 0 ')
            })
            cy.get('div.reprint-astra-Cl div.item-container').eq(1).invoke('text').then((res) => {
                expect(res).to.equal(' 1 ')
            })
            cy.get('div.reprint-astra-Cl div.item-container').eq(2).invoke('text').then((res) => {
                expect(res).to.equal(' 2 ')
                cy.remove_1pckg()
            })
        }
    })


})

Cypress.Commands.add('remove_1pckg', () => {
    cy.get('.action-menu-icon').eq(0).click().then(function () {
        cy.get('.menuMinWidth > a').click().then(function () {
        })
    })
})


Cypress.Commands.add('addTrackingno', () => {
    cy.get('a.EnterTrackingLink').click()
    //cy.fixture('/rtship/jsons/barcodes.json').then(function (barcodes) {
    cy.fixture('/rtship/barcodes.json').then(function (barcodes) {

        cy.get('edl-input#scanAirbill input').eq(1).type(barcodes.one_barcode)
        cy.get('edl-input#scanAirbill input').eq(1).type('{enter}')

    })
    cy.wait(2000)
    cy.get('body').then($body => {
        if ($body.find("button.confirm-btn:visible").length > 0) {
            cy.get('button[class=confirm-btn]').then($header => {
                if ($header.is(':visible')) {
                    cy.get('div.container-layout').find('h3 div').then((el) => {
                        const text = el.text()
                        cy.log(text)
                        cy.get('button.confirm-btn:visible').click({ force: true })
                        cy.get('button.record-btn').click({ force: true })
                    })
                }
            })

            if ($body.find("button.confirm-btn:visible").length > 0) {
                cy.get('button[class=confirm-btn]').then($header => {
                    if ($header.is(':visible')) {
                        cy.get('div.container-layout').find('h3 div').then((el) => {
                            const text = el.text()
                            cy.log(text)
                            cy.get('button.confirm-btn:visible').click({ force: true })
                            cy.get('button.record-btn').click({ force: true })
                        })
                    }
                })
                cy.get('edl-icon[icon="close"]:visible').eq(1).click()

            }
            cy.get('edl-icon[icon="close"]:visible').eq(0).click()
        }

    })
})

Cypress.Commands.add('validate_Premetered_UItext', () => {
    cy.get('h2.header__title ').should('have.text', 'Pre-Metered');
    cy.get('span.package-count.ng-star-inserted').should('have.text', ' 0 Total Packages');
    cy.get('edl-table-column.column-package').should('have.text', 'PACKAGE')
    cy.get('edl-table-column.column-inspection').should('have.text', 'PACKED BY / INSPECTION')
    cy.get('edl-table-column.column-label').should('have.text', ' LABELS TO PRINT  This column shows the ASTRA labels that   will print for each shipment upon acceptance. Some shipments require a minimum number of labels to print. ')
    cy.get('edl-table-column.column-label edl-tooltip').should('be.visible', 'have.focus')
    cy.get('edl-table-column.column-label edl-tooltip div.message').invoke('text').then((tooltip) => {
        expect(tooltip).to.equal(' This column shows the ASTRA labels that   will print for each shipment upon acceptance. Some shipments require a minimum number of labels to print. ')
    });
    cy.get('edl-table-column.column-action.display-column').should('have.text', 'ACTIONS')
    cy.get('a.EnterTrackingLink edl-icon').should('be.visible')
    cy.get('a.EnterTrackingLink').should('be.visible')
    cy.get('div.empty-table-message-heading').should('have.text', 'SCAN TO ADD SHIPMENTS')
    cy.get('div > p.sub-title').should('have.text', ' Scan a shipment to add it to the Pre-Metered table. ')

    cy.get('a.EnterTrackingLink').click()
    cy.get('edl-tooltip.tool-tip-alignment div.message').should('have.text', ' A valid tracking number is either 12 or 15 digits in length.   A valid barcode is 22 or 34 digits in length.   Only Ground shipments will have a barcode number on the label. ')
    cy.get('button.BtnSize').eq(0).click()
})

Cypress.Commands.add('validate_actionsdropdownUItext', () => {

    // cy.createAPIShipment('DOM_GND_ASR.xml')
    cy.addTrackingno()
    cy.get('div.columns edl-checkbox ').click()
    cy.get('.btn-action').click().then(function () {
        cy.get('.style-menu > :nth-child(1)').should('be.visible')
        cy.get('.style-menu > :nth-child(2)').should('be.visible')
        cy.get('.style-menu > :nth-child(3)').should('be.visible')
        cy.get('.style-menu > :nth-child(1)').click().then(function () {
            cy.get('.visible > .modal > .modal-content > .center-content > .title').should('be.visible')
            cy.get('#custom-dropdown-1').should('be.visible')
            cy.get('.paa-modal-equal-sizing > [tertiary=""]').should('be.visible')
            cy.get('.paa-modal-equal-sizing > [primary=""]').should('be.visible')
            cy.get('.visible > .modal > .header > .close-container > edl-icon').should('be.visible')
            cy.get('.visible > .modal > .header > .close-container > edl-icon').click()
        })
    })
   /* cy.get('.btn-action').click().then(function () {
        cy.get('.style-menu > :nth-child(2)').click()
        cy.get('.visible > .modal > .modal-content > .center-content > .title').should('be.visible')
        cy.get('#custom-dropdown-0').should('be.visible')
        cy.get('.num-label-equal-sizing > [tertiary=""]').should('be.visible')
        cy.get('.num-label-equal-sizing > [primary=""]').should('be.visible')
        cy.get('.visible > .modal > .header > .close-container').should('be.visible')
        cy.get('.visible > .modal > .header > .close-container').click()
    })*/

    cy.get('.action-menu-icon').should('be.visible')
    cy.get('.btn-action').click().then(function () {
        cy.get('.style-menu > :nth-child(3)').click();
        cy.get('.center-content > h3 > :nth-child(2)').should('be.visible')
        cy.get('h3 > :nth-child(4)').should('be.visible')
        cy.get('b').should('be.visible')
        cy.get('.remove-modal-equal-sizing > [tertiary=""]').should('be.visible')
        cy.get('[negative=""]').should('be.visible')
        cy.get('.visible > .modal > .header > .close-container > edl-icon').should('be.visible')
        cy.get('[negative=""]').click()
        cy.get('div.message-content span').should('have.text', '1 package was successfully removed.')
    })
})

Cypress.Commands.add('verify_removeundo', () => {
    cy.addTrackingno();
    cy.get('div.package-content.ng-star-inserted').find('edl-table-row').should('have.length', 1)
    cy.remove_1pckg().then(function () {
        cy.get('button').contains('UNDO').click()
    })
    cy.get('div.package-content.ng-star-inserted').find('edl-table-row').should('have.length', 1)
    cy.remove_1pckg()
    cy.get('div.package-content.ng-star-inserted').should('not.exist')
})



Cypress.Commands.add('validate_PckgAccepted_Already', () => {
    // cy,createAPIShipment('DOM_GND_ASR.xml')
    cy.addTrackingno()
    cy.addTrackingno().then(function () {
        cy.get('.message-content > span').should('have.text', 'Shipment already added.')
        cy.get('.message-actions > button > edl-icon').click()
    })
    cy.get('button').contains(' CANCEL ').click()
    cy.get('.btn-accept > .btn-show').click().then(function () {
        cy.get('.message-content > span').should('be.visible')
    })
    cy.addTrackingno()
    cy.get('div.help-block.errorlabel.ng-star-inserted').invoke('text').then((val) => {
        expect(val.trim()).equal('Package already accepted.')
    })

    cy.get('.message-content > span').should('have.text', 'Unable to add, package has already been accepted.')
    cy.get('.message-actions > button > edl-icon').click()
})

Cypress.Commands.add('validate_GroundUI', () => {

    //validate changes after adding barcode
    cy.addTrackingno();
    cy.get('edl-tooltip.tool-tip-alignment div.message').should('have.text', ' A valid tracking number is either 12 or 15 digits in length.   A valid barcode is 22 or 34 digits in length.   Only Ground shipments will have a barcode number on the label. ')
    var packedby = ["Customer packed/ Prepacked ", "Packed by FedEx ", "Packed by FedEx, Damage known ", "Inspected by FedEx ", "Inspected by FedEx, Damage known ", "Refused Inspection ", "Refused Inspection, Damage known "]
    var labels = " 0  1  2 "
    cy.get('.type-style').should('have.text', ' Express ')
    cy.fixture('/rtship/jsons/barcodes.json').then(function (barcodes) {
        cy.get('.column-style').should('have.text', " " + barcodes.tracking + " ")
    })
    cy.get('edl-checkbox .visual-checkbox').eq(0).should('be.visible')
    cy.get('.column-inspection div.ngxp__inner.ng-star-inserted').find('edl-dropdown-item').each((options, index, $list) => {
        expect(options.text()).to.equal(packedby[index])
    })
    //  cy.xpath('//span[text()="LABELS TO PRINT"]/..//edl-dropdown//edl-dropdown-item["'+1+'"]').should('have.text',labels)

    //check after removing that barcode
    cy.get('.action-menu-icon').click().then(function () {
        cy.get('.menuMinWidth > a').should('be.visible')
        cy.get('.menuMinWidth > a').click().then(function () {
            cy.get('div.message-content span').should('have.text', '1 package was successfully removed.')
            cy.get('message-actions > button > edl-icon').click()
        })
    })
    cy.get('.action-menu-icon').should('not.exist')

    //check undo fn after removing barcode
    cy.addTrackingno();
    cy.get('.action-menu-icon').click().then(function () {
        cy.get('.menuMinWidth > a').should('be.visible')
        cy.get('.menuMinWidth > a').click().then(function () {
            cy.get('div.message-content span').should('have.text', '1 package was successfully removed.')
            cy.get('button').contains(obj.undobtn).click()
        })
    })
    cy.get('.action-menu-icon').should('be.visible')
    cy.get('edl-checkbox .visual-checkbox').eq(0).click()
    cy.get('.btn-action').click().then(function () {
        cy.get('.style-menu > :nth-child(1)').should('be.visible')
        cy.get('.style-menu > :nth-child(2)').should('be.visible')
        cy.get('.style-menu > :nth-child(3)').should('be.visible')
        cy.get('.style-menu > :nth-child(1)').click().then(function () {
            cy.get('.visible > .modal > .modal-content > .center-content > .title').should('be.visible')
            cy.get('#custom-dropdown-1').should('be.visible')
            cy.get('.paa-modal-equal-sizing > [tertiary=""]').should('be.visible')
            cy.get('.paa-modal-equal-sizing > [primary=""]').should('be.visible')
            cy.get('.visible > .modal > .header > .close-container > edl-icon').should('be.visible')
            cy.get('.visible > .modal > .header > .close-container > edl-icon').click()
        })
    })
    cy.get('.btn-action').click().then(function () {
        cy.get('.style-menu > :nth-child(2)').click()
        cy.get('.visible > .modal > .modal-content > .center-content > .title').should('be.visible')
        cy.get('#custom-dropdown-0').should('be.visible')
        cy.get('.num-label-equal-sizing > [tertiary=""]').should('be.visible')
        cy.get('.num-label-equal-sizing > [primary=""]').should('be.visible')
        cy.get('.visible > .modal > .header > .close-container').should('be.visible')
        cy.get('.visible > .modal > .header > .close-container').click()
    })
    cy.get('.btn-action').click().then(function () {
        cy.get('.style-menu > :nth-child(3)').click();
        cy.get('.center-content > h3 > :nth-child(2)').should('be.visible')
        cy.get('h3 > :nth-child(4)').should('be.visible')
        cy.get('b').should('be.visible')
        cy.get('.remove-modal-equal-sizing > [tertiary=""]').should('be.visible')
        cy.get('[negative=""]').should('be.visible')
        cy.get('.visible > .modal > .header > .close-container > edl-icon').should('be.visible')
        cy.get('[negative=""]').click()
        cy.get('div.message-content span').should('be.visible')
    })
})

Cypress.Commands.add('logout', () => {
    //cy.wait(1000)
    cy.get('.logout').click()
   
})

Cypress.Commands.add('addMultiple_Tracking', (count) => {
    cy.fixture('rtship/jsons/multiplebarcode.json').then(function (barcodes) {
        for (var i = 0; i < count; i++) {
            cy.get('a.EnterTrackingLink').click()
            cy.get('input[placeholder="Enter tracking number or barcode"]').clear({ force: true }).type(barcodes.one_barcode[i], { force: true })
            cy.get('button').contains('ADD').click()
        }
    })
})




//sailaja code
Cypress.Commands.add('validate_AcceptPackage_Scenarios', (data) => {
    //Checking is any packages are added or not
    cy.get('edl-table-element.table-element-container').then($body => {
        if ($body.find('.column-package>div div.column-style').length > 0) {
            cy.get('input[type="checkbox"]').eq(0).click({ force: true })
            cy.get('div.menu-container button').click({ force: true })
            cy.get('edl-menu-item').contains('Remove Packages ').click({ force: true })
            cy.get('.remove-button').contains(' YES, REMOVE ').click()
            cy.get('div.package-content.ng-star-inserted').should('not.exist')
        }

        //Adding packages
        cy.addMultiple_Tracking(data.count)
        //after added 3 packges checking 'Accept All' button behavior
        cy.get('button.btn-accept>span.btn-show').should('be.visible')

        //Navigate back to any tab and checking all packages are displaying or not in Premetered
        cy.get('edl-icon[icon="dashboard"]').click()
        cy.gotoAcceptPremetered()
        cy.fixture('/rtship/jsons/multiplebarcode.json').then(function (t) {
            for (let i = 0, j = 2; i < data.count; i++ , j--) {
                cy.get('.column-package>div div.column-style').eq(i).invoke('text').then((tno) => {
                    expect(tno.trim()).to.equal(t.trackingno[j])
                })
            }
        });


        //after selected one package checking buttons behavior
        cy.get('edl-checkbox .visual-checkbox').eq(1).click({ force: true })
        cy.get('.btn-accept>span.btn-show').should('not.exist')
        cy.get('.btn-receipt>span.btn-show').should('not.exist');
        cy.get('button').contains('CANCEL').click()

        //accepting all packages
        cy.accept_All_Packages()
        cy.get('.message-content > span').invoke('text').then((alert) => {
            expect(alert).to.equal(data.count + ' packages successfully accepted.')
        });
    });
})
Cypress.Commands.add('verify_Duplicate_AcceptPkg', () => {
    cy.addMultiple_Tracking(1)
    cy.get('div.help-block.errorlabel.ng-star-inserted').invoke('text').then((error) => {
        expect(error).to.equal(' Package already accepted. ')
    })
    cy.get('div.message-content').invoke('text').then((alert) => {
        expect(alert).to.equal('Unable to add, package has already been accepted.')
        cy.get('button').contains(' CANCEL ').click()
    })
})

Cypress.Commands.add('verify_US_Domestic_HAL', function (data) {
    //cy.createAPIShipment("DOMGND_HAL.xml")
    cy.gotoAcceptPremetered()

    //cy.addTrackingno()
    cy.get('a.EnterTrackingLink').click()
    cy.get('input[placeholder="Enter tracking number or barcode"]').clear({ force: true }).type("1001890530911538406300794979746458", { force: true })
    cy.get('button').contains('ADD').click()

    //verify Country field,enter postal code and check City,State behavior
    cy.get('input[aria-label*="COUNTRY / TERRITORY"]').should('be.disabled').and('have.value', 'United states')
    cy.HAL_PostalCode('75024')
    cy.get('edl-input-hint-overlay.city-hint-wrap').should('not.be.enabled').and('have.text', 'Plano, TX')

    //enter postal code and check City,State behavior
    cy.HAL_PostalCode('10001')
    cy.HAL_CityState('E')
    cy.Select_HAL_Residence()
    cy.get('button').contains('Add Package').click({ force: true })
    cy.log("HAL Domestic functionality completed")
})

Cypress.Commands.add('verify_International_HAL', function () {
    //cy.createAPIShipment("xml name")
    cy.gotoAcceptPremetered()

    //cy.addTrackingno()
    cy.get('a.EnterTrackingLink').click()
    cy.get('input[placeholder="Enter tracking number or barcode"]').clear({ force: true }).type("1009976973441535917900794929320923", { force: true })
    cy.get('button').contains('ADD').click()

    cy.HAL_CountryName('India')
    cy.HAL_PostalCode('431136')
    cy.HAL_CityState('A')
    cy.Select_HAL_Residence()
    cy.get('button').contains('Add Package').click({ force: true })
    cy.log("International HAL Postal code aware functionality completed")

})

Cypress.Commands.add('verify_International_Half_Astra', function () {
    //cy.createAPIShipment("xml name")
    cy.gotoAcceptPremetered()

    //cy.addTrackingno()
    cy.get('a.EnterTrackingLink').click()
    cy.get('input[placeholder="Enter tracking number or barcode"]').clear({ force: true }).type("1010040034040011101800794886059930", { force: true })
    cy.get('button').contains('ADD').click()

    cy.HAL_CountryName('Algeria')
    cy.get('input[aria-label*="ZIP / POSTAL CODE"]').should('be.disabled')
    cy.get('input[aria-label*="CITY, STATE"]').should('be.enabled')
    //cy.HAL_CityState('A')
    cy.get('input[aria-label*="CITY, STATE"]').clear({ force: true }).type('A')
    cy.get('edl-menu-item.ng-star-inserted:visible').eq(3).click({ force: true })
    cy.Select_HAL_Residence()
    cy.get('button').contains('Add Package').click({ force: true })
    cy.log("HAL International Half Astra functionality completed")

})


//Verify HAL popup International scenarios
Cypress.Commands.add('verify_HAL_Popup_Errormsgs', () => {
    // cy.createAPIShipment("xml name")
    cy.gotoAcceptPremetered()

    //cy.addTrackingno()
    cy.get('a.EnterTrackingLink').click()
    cy.get('input[placeholder="Enter tracking number or barcode"]').clear({ force: true }).type("1009976973441535917900794929320923", { force: true })
    cy.get('button').contains('ADD').click()


    //Verify HAL Popup Title and Heading
    cy.get('div.header-layout>h2 span').invoke('text').then((title) => {
        expect(title).to.be.equal('Destination Information Needed')
    })
    cy.get('div.header-layout>div span').invoke('text').then((title) => {
        expect(title).to.be.equal('More information is needed to continue with package acceptance.')
    })

    //Verify HAL Null Country Error Message
    cy.get('input[aria-label*="COUNTRY / TERRITORY"]').type(' ')
    cy.get('div.header-layout>h2').click() //focus out
    cy.get('edl-input-subtext.has-error.ng-star-inserted').find('div.subtext>span').invoke('text').then((error) => {
        expect(error).to.be.equal('Please enter a country or territory.')
    })

    //Verify HAL Invalid Country Error Message
    cy.get('input[aria-label*="COUNTRY / TERRITORY"]').type('aqes')
    cy.get('div.header-layout>h2').click()
    cy.get('edl-input-subtext.has-error.ng-star-inserted').find('div.subtext>span').invoke('text').then((error) => {
        expect(error).to.be.equal('Please enter a valid country or territory.')
    })

    //Verify HAL Null Postal Code Error Message
    cy.HAL_PostalCode(' ')
    cy.get('edl-input[formcontrolname="postalCode"]').find('div.subtext>span').invoke('text').then((error) => {
        expect(error).to.be.equal(' Please enter a zip or postal code.')
    })

    //Verify HAL Invalid Postal Code Error Message
    cy.HAL_PostalCode('111')
    cy.get('edl-input.zip-field*').find('div.subtext>span').invoke('text').then((error) => {
        expect(error).to.be.equal('Unable to validate zip or postal code.')
    })

    //Verify HAL Invalid Postal Code Error Message for Canada
    cy.HAL_CountryName('Canada')
    cy.HAL_PostalCode('N1R')
    cy.get('edl-input.zip-field*').find('div.subtext>span').invoke('text').then((error) => {
        expect(error).to.be.equal('Zip or postal code must be 6 characters for Canada.')
    })

    //Verify HAL Postal Code disabled for Non-postal aware countries
    cy.HAL_CountryName('Algeria')
    cy.get('input[aria-label*="ZIP / POSTAL CODE"]').should('be.disabled')

    //Verify HAL Null City/state Error Message
    cy.HAL_CountryName('India')
    cy.HAL_PostalCode('431136')
    cy.get('input[aria-label*="CITY, STATE"]').clear({ force: true }).type(' ')
    cy.get('div.header-layout>h2').click()
    cy.get('edl-input-subtext.has-error.ng-star-inserted').find('div.subtext>span').invoke('text').then((error) => {
        expect(error).to.be.equal(' Please enter a city.')
    })

    //Verify HAL Invalid City/state Error Message
    cy.get('input[aria-label*="CITY, STATE"]').clear({ force: true }).type('Q')
    cy.get('div.header-layout>h2').click()
    cy.get('edl-input-subtext.has-error.ng-star-inserted').find('div.subtext>span').invoke('text').then((error) => {
        expect(error).to.be.equal('Please enter a valid city.')
    })
    cy.log("HAL popup error message validations completed")

})

Cypress.Commands.add('HAL_CountryName', (country) => {
    cy.get('input[aria-label*="COUNTRY / TERRITORY"]').clear({ force: true }).type(country)
    cy.get('edl-menu-item.ng-star-inserted').click()
})


Cypress.Commands.add('HAL_PostalCode', (postal) => {
    cy.get('input[aria-label*="ZIP / POSTAL CODE"]').clear({ force: true }).type(postal)
    cy.get('div.header-layout>h2').click()
    cy.wait(8000)
})

Cypress.Commands.add('HAL_CityState', (city) => {
    cy.get('body').then(($body) => {
        if ($body.find('.spinner.check-active.ng-star-inserted:visible').length > 0) {
            if ($body.find('input city-input-wrap.single-city').length > 0) {
                cy.log('city is default selected')
            }
            else {
                cy.get('input[aria-label*="CITY, STATE"]').clear({ force: true }).type(city)
                cy.get('edl-menu-item.ng-star-inserted:visible').click()
            }
        }
    })
})
Cypress.Commands.add('Select_HAL_Residence', () => {
    cy.get('div.residence-field edl-icon').click({ force: true })
    cy.get('edl-checkbox[formcontrolname]>label>div').eq(0).should('have.class', 'visual-checkbox checked')
})


//Receipt Options
Cypress.Commands.add('receipt_Options_Validations', () => {

    //checking is there any packages displayed or not
    cy.get('edl-table-element.table-element-container').then($table => {
        cy.log("no of rows: " + $table.find('.column-package>div div.column-style').length)
        if ($table.find('.column-package>div div.column-style').length > 0) {
            cy.get('input[type="checkbox"]').eq(0).click({ force: true })
            cy.get('div.menu-container button').click({ force: true })
            cy.get('edl-menu-item').contains('Remove Packages ').click({ force: true })
            cy.get('.remove-button').contains(' YES, REMOVE ').click()
            cy.get('div.package-content.ng-star-inserted').should('not.exist')
        }
        //Add tracking no
        cy.addTrackingno()
        cy.get('button>.btn-show.ng-star-inserted').contains('Receipt Options').should('be.visible').click()

        //validate all UI elements
        cy.get('.visible > .modal > .modal-content > .center-content > form.ng-untouched > h2').invoke('text').then((val) => {
            expect(val).equal('Select Receipt Option')
        })
        cy.get('.visible > .modal > .modal-content > .center-content > form.ng-untouched > p').invoke('text').then((val) => {
            expect(val).equal('How would the customer like to get their receipt?')
        })
        cy.get('.visible > .modal edl-icon[icon="close"]').should('be.visible')

        // retry until loading spinner no longer exists
        //cy.get('#loading').should('not.exist')
        cy.get('.visible > .modal > .modal-content .print-email-block .print-checkbox').should('not.be.checked')
        cy.get('.visible > .modal > .modal-content .print-receipt-block .print-checkbox').should('not.be.checked')

        //Checking the buttons
        cy.get('form.ng-untouched> .button-group > [primary=""]').should('be.disabled')
        cy.get('form.ng-untouched> .button-group > [secondary=""]').should('be.visible')

        //validate invalid input for receipt
        var invalidreceiptinput = ['abcd', 'abcd.', 'abcd.df', 'abcd.fg@']
        for (var i = 0; i < invalidreceiptinput.length; i++) {
            cy.get('input[placeholder="Email Address"]').clear({ force: true }).type(invalidreceiptinput[i], { force: true })
            cy.get('form.ng-untouched> .button-group > [primary=""]').click()
            cy.get('edl-input-subtext.has-error').invoke('text').then((msg) => {
                expect(msg).to.be.equal('Please enter a valid Email Address ');
            })
        }
        cy.get('input[placeholder="Email Address"]').clear({ force: true }).type('abcd.ef@gh.com', { force: true })
        cy.get('form.ng-untouched> .button-group > [primary=""]').click()
        cy.get('edl-input-subtext.has-error').should('be.not.be.visible')

        //validate edit options
        cy.get('button>.btn-show.ng-star-inserted').contains(' EDIT OPTIONS ').click()
        cy.get('input[placeholder="Email Address"]').clear({ force: true }).type('sailaja.kuriti.osv@fedex.com', { force: true })
        cy.get('input#print-receipt-option').check({ force: true }).should('be.checked')
        cy.get('form.ng-untouched> .button-group > [primary=""]').click({ force: true })
        cy.log("Receipt Options validations completed")
    })
})

//Clicking on Accept All Packages button
Cypress.Commands.add('accept_All_Packages', () => {
    cy.get('button.btn-accept>span.btn-show').should('be.visible').click({ force: true })

})

Cypress.Commands.add('check_PrintReceipt', () => {
    //cy.get('button').contains(' Receipt Options ').click()
    cy.get('button>.btn-show.ng-star-inserted').contains('Receipt Options').should('be.visible').click()
    //.print-receipt-block > .print-checkbox > edl-checkbox > label > .visual-checkbox > .ng-star-inserted
    //cy.get('.print-receipt-block .print-checkbox').should('be.visible').click({ force: true })
    cy.get('input#print-receipt-option').check({ force: true }).should('be.checked')
    cy.get('form.ng-untouched> .button-group > [primary=""]').click()


    /*cy.get('button.btn-accept').click().then(function () {
         cy.wait(2000)
         cy.go('back')
         // cy.url().then(url => {
         //     cy.log("current url"+url)   
         //   cy.visit(url);        
         //   });  
     })*/
    cy.get('button.btn-accept').should('be.visible').click({ force: true })
        .then(() => {
            //cy.wait(2000)
            //cy.go('back')
            cy.url().then(url => {
                cy.log("current url " + url)
                cy.visit(url);
                cy.wait(4000)
                cy.get('edl-icon[icon="dashboard"]').click()
            });
        })
})


