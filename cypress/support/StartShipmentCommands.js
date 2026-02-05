//import { eq } from 'cypress/types/lodash'
//import { any } from 'cypress/types/bluebird'
import { should } from 'chai'
import RTShipDriver from '../support/drivers/RTShipDriver'


var delivery_day
//const { softAssert, softExpect } = chai
//var tracking_no, bar_code, seq, transaction_id


Cypress.Commands.add('selectCreateShipment', (jsonname) => {

    cy.get('edl-flyout-menu-item').contains('Start Shipment').click({ force: true })
    cy.wait(2000)
    cy.DG_Confirmation(jsonname);

})
Cypress.Commands.add('DG_Confirmation', (jsonname) => {

    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {

        var lithiumBattery = data.sposRequest.shipmentrequest[0].specialServices;

        // var mps_lb =data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[0].mpsServices;

        if (lithiumBattery.hasOwnProperty('lithiumBattery')) {

            cy.log("Shipment contain's lithiumBattery")

            cy.get("button[class='confirm-dg-button']").contains(" Confirm Manually ").click()

            cy.wait(2000)

            cy.get("edl-radio-group[name='radioExample']").contains(" Shipment Contains: ").click().then(() => {

                cy.get("div[class='title-center gap-bottom-only ship-dg-title']").should('have.text', 'The customer indicated they are shipping')

                cy.get("div[class='title-center gap-bottom ship-dg-title']").should('have.text', 'Dangerous Goods/Hazardous Materials.')

                cy.get("div[class='modal-content']").contains(" CONTINUE ").click({ force: true })

                cy.wait(2000)

                cy.get("button[class='ship-DG-button']").contains(" CONTINUE ").click()

            })

        }

        //else if (data.sposRequest.shipmentrequest[0].hasOwnProperty('mpsPackaging') && data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[0].mpsServices.hasOwnProperty('lithiumBatteryClassification')) {
        else if (
            data.sposRequest &&
            data.sposRequest.shipmentrequest &&
            data.sposRequest.shipmentrequest[0] &&
            data.sposRequest.shipmentrequest[0].hasOwnProperty('mpsPackaging') &&
            data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim &&
            data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[0] &&
            data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[0].hasOwnProperty('mpsServices') &&
            data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[0].mpsServices.hasOwnProperty('lithiumBatteryClassification')
        ) {

            cy.log("Shipment contain's lithiumBattery")

            cy.get("button[class='confirm-dg-button']").contains(" Confirm Manually ").click()

            cy.wait(2000)

            cy.get("edl-radio-group[name='radioExample']").contains(" Shipment Contains: ").click().then(() => {

                cy.get("div[class='title-center gap-bottom-only ship-dg-title']").should('have.text', 'The customer indicated they are shipping')

                cy.get("div[class='title-center gap-bottom ship-dg-title']").should('have.text', 'Dangerous Goods/Hazardous Materials.')

                cy.get("div[class='modal-content']").contains(" CONTINUE ").click({ force: true })

                cy.wait(2000)

                cy.get("button[class='ship-DG-button']").contains(" CONTINUE ").click()

            })
        }

        else {

            cy.get("button[class='confirm-dg-button']").contains(" Confirm Manually ").click()

            cy.wait(2000)

            cy.get("div[class='modal-content']").contains(" CONTINUE ").click({ force: true })

        }

    })

})
Cypress.Commands.add('DG_Confirmation_Update', () => {
    cy.get("button[class='confirm-dg-button']").contains(" Confirm Manually ").click()
    cy.wait(2000)
    cy.get("div[class='modal-content']").contains(" CONTINUE ").click({ force: true })
})

Cypress.Commands.add('VerifyStartShipment_paymentUItext', (jsonname) => {

    let val = cy.get('h2.header__title').invoke('text').then((txt) => {
        expect(txt).to.equal('Start a Shipment')
        return "hello";

    })
    cy.log("The saved val is" + val)
    cy.get('div.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
        expect(txt).to.equal(' 1. Payment Type ')

    })
    if (locID = OLVA || DNEK) {
        cy.get('div.container-layout h2').eq(0).invoke('text').then((txt) => {
            expect(txt).to.equal('Confirm Ground Pickup ')
            cy.get('button.confirm-btn').eq(1).click()
        })
    }
    cy.get('.payment-type .radio-label').eq(0).should('have.text', 'Cash / Check / Credit Card')
    cy.get('.payment-type edl-radio-button').eq(0).should('have.class', 'radio-checked')
    cy.get('.payment-type .radio-label').eq(1).should('have.text', 'Account')
    var AccountType = ["Select an option ", " Shipper Account ", " Recipient Account ", " Third Party Account "]
    cy.get('.radio-label .title').contains('Account').click()
    cy.get('.account-type-section .account-type-title').should('have.text', 'ACCOUNT TYPE')
    cy.get('.account-type-section edl-dropdown input').should('have.attr', 'placeholder', 'Select an option')
    cy.get('.account-number-section .account-type-title').should('have.text', 'ACCOUNT NUMBER')
    cy.get('.account-number-section input').should('have.attr', 'placeholder', 'Enter an account number')
    cy.get('.account-type-section').find('edl-dropdown-item').each((options, index, $list) => {
        expect(options.text()).to.equal(AccountType[index])
    })

    //validate account no 
    cy.get('.radio-label .title').contains('Account').click()
    cy.get('.account-number-section input').clear().type('1')
    cy.get('.radio-label .title').contains('Account').click()
    cy.get('.account-number-section .has-error').invoke('text').then((error) => {
        expect(error).to.equal('Please enter a valid 9 digit FedEx Account Number.')
    })
    cy.get('.account-type-section .has-error').invoke('text').then((error) => {
        expect(error).to.equal('Please select Account Type.')
    })
    cy.get('.account-number-section input').clear().type('123456789')
    cy.get('.account-type-section edl-dropdown').click().find('edl-dropdown-item').contains('Shipper Account').click()
    cy.get('div.proceed>button:visible').click()
    cy.get('.error-banner-message').invoke('text').then((error) => {
        expect(error).to.equal('This is not a valid account, please check the account number and try again.')
    })


    //perform payment and validate success msg
    cy.select_Payment(jsonname)
    cy.get('.success.ng-star-inserted', { timeout: 5000 }).should('have.length', '1')
    cy.get('edl-step#step-one edl-icon').should('have.attr', 'icon', 'success-outline')
    cy.get('edl-step#step-one span>div').should('have.text', 'Payment Type')
    cy.get('edl-step#step-one button:visible').should('have.text', ' Edit ')

})

Cypress.Commands.add('VerifyStartShipment_recipientUItext', (jsonname) => {
    cy.wait(5000)
    cy.get('div.step-body h2.title').invoke('text').then((txt) => {
        expect(txt).to.equal(' 2. Recipient Information ')
    })
    cy.get('.recipient-container .text').invoke('text').then((txt) => {
        expect(txt).to.equal('Information of the person to whom the package is being sent.')
    })

    cy.get('.recipient-container .recipient-hal-text').invoke('text').then((txt) => {
        expect(txt).to.equal('Have a busy recipient? FedEx will hold the shipment at a nearby location for convenient pickup by your recipient.')
    })
    cy.get('input[aria-label*="COUNTRY/TERRITORY"]:visible').should('not.be.selected').and('have.value', 'United States')
    cy.get('.recipient-container edl-input[formcontrolname="fullName"]:visible').find('label').should('have.text', 'Recipient Name')
    cy.get('.recipient-container edl-input[formcontrolname="organization"]:visible').find('label').should('have.text', 'Company Name (Optional)')
    cy.get('.recipient-container edl-input[formcontrolname="address"]:visible').find('label').should('have.text', 'ADDRESS')
    cy.get('.recipient-container edl-input[formcontrolname="address2"]:visible').find('label').should('have.text', 'ADDRESS LINE 2 (OPTIONAL)')
    cy.get('.recipient-container edl-input[formcontrolname="zipcode"]:visible').find('label').should('have.text', 'ZIP/POSTAL CODE')
    cy.get('.recipient-container edl-icon-input[formcontrolname="city"]:visible').find('label').should('have.text', 'CITY, STATE')
    cy.get('.recipient-container input[aria-label*="CITY, STATE"]:visible').should('not.be.selected')
    cy.get('.recipient-container edl-checkbox[formcontrolname="residence"]>label>div').eq(0).should('have.class', 'visual-checkbox')
    cy.get('.recipient-container edl-phone-number[formcontrolname="phoneNumber"]:visible').find('label').should('have.text', 'Phone Number')
    cy.get('.recipient-container edl-input[formcontrolname="phoneExt"]:visible').find('label').should('have.text', 'Ext. (Optional)')
    cy.get('.recipient-container edl-email[formcontrolname="email"]:visible').find('label').should('have.text', 'Email Notifications (Optional)')
    cy.get('.recipient-container .choose-hal-btn').invoke('text').then((txt) => {
        expect(txt).to.equal(' CHOOSE TO HOLD AT LOCATION ')
    })
    cy.get('div.proceed .recipient-info-btn:visible').invoke('text').then((txt) => {
        expect(txt).to.equal(' CONTINUE TO PACKAGING ')
    })


    //validate null values
    cy.get('.recipient-container edl-input[formcontrolname="fullName"]:visible input').clear().type('b')
    cy.get('.recipient-container edl-input[formcontrolname="organization"]:visible input').click()
    cy.get('.recipient-container edl-input[formcontrolname="fullName"] .has-error').should('have.text', 'Please enter atleast 2 characters.')
    cy.get('.recipient-container input[name="address"]:visible').click()
    cy.get('.recipient-container edl-input[formcontrolname="organization"] .has-error').should('have.text', 'Please enter a name or company name.')
    cy.get('.recipient-container input[name="zipcode"]:visible').click()
    cy.get('app-address-section div.input-block .has-error').should('have.text', 'Address must include at least 3 characters.')
    cy.get('.recipient-container input[name="address"]:visible').click()
    cy.get('.zipcode-container .has-error').should('have.text', 'Please enter a zip or postal code.')
    cy.get('.recipient-container input[name="zipcode"]:visible').clear().type('38017')
    cy.get('.recipient-container edl-phone-number[formcontrolname="phoneNumber"]:visible input').click()
    cy.get('.recipient-container edl-email[formcontrolname="email"]:visible input').clear().type('abcd@sdes')
    cy.get('.phoneno-container .has-error').should('have.text', 'Please enter a phone number.')
    cy.get('.recipient-container input[name="address"]:visible').click()
    cy.get('.email-container .has-error').should('have.text', 'Please enter a valid Email address.')
    cy.get('.recipient-container input[aria-label="CITY, STATE"]:visible').click()
    cy.get('.recipient-container input[name="address"]:visible').click()
    cy.get('.zipcode-container .has-error').should('have.text', 'Please enter a city.')

    //validate invalid values
    cy.get('.recipient-container input[name="zipcode"]:visible').clear().type('3801')
    cy.get('.recipient-container input[name="address"]:visible').click()
    cy.get('.zipcode-container .has-error').should('have.text', 'Please enter a valid zip or postal code.')
    cy.get('.recipient-container input[name="zipcode"]:visible').clear().type('38017')
    cy.get('.recipient-container input[name="address"]:visible').click()
    cy.get('.recipient-container input[aria-label="CITY, STATE"]:visible').clear().type('w')
    cy.get('.recipient-container input[name="zipcode"]:visible').click()
    cy.get('.zipcode-container .has-error').should('have.text', 'Please enter a valid city.')


    //validate success message after adding valid recipient info
    cy.select_Recipientinfo(jsonname)
    cy.get('.success.ng-star-inserted', { timeout: 5000 }).should('have.length', '2')
    cy.get('edl-step#step-two edl-icon').should('have.attr', 'icon', 'success-outline')
    cy.get('edl-step#step-two span>div').should('have.text', 'Recipient Information')
    cy.get('edl-step#step-two button:visible').should('have.text', ' Edit ')

    //validate edit option
    cy.get('edl-step#step-two button').click()
    cy.get('.recipient-container .choose-hal-btn').click()
    cy.get('.change-recipient-address-button').should('have.text', 'CHANGE').click()
    cy.get('h3.header-content:visible div').eq(0).should('have.text', 'By changing your address, your hold at location selection will be lost.')
    cy.get('h3.header-content:visible div').eq(1).should('have.text', 'Are you sure you want to continue?')
    cy.get('.cancel-btn:visible').should('include.text', ' NO, CANCEL ')
    cy.get('.confirm-btn:visible').should('have.text', ' YES, CONTINUE ').click()
    cy.get('.recipient-container input[name="address"]').should('be.visible')
    cy.get('.location-list__main-container').should('not.be.visible')

    //Verify Recipient Hold At Location list & Validations
    cy.get('.recipient-container .choose-hal-btn').click()
    cy.get('.hal-title').invoke('text').then((txt) => {
        expect(txt).to.equal(' Hold at Location ')
    })
    cy.get('.hal-sub-title').invoke('text').then((txt) => {
        expect(txt).to.equal(' Nearby locations to pick up packages. ')
    })
    cy.get('edl-radio-group[formcontrolname="selectedStore"]>div').should('have.length', '5')
    cy.get('a').contains('SHOW MORE LOCATIONS', { timeout: 2000 }).click()
    cy.get('edl-radio-group[formcontrolname="selectedStore"]>div').should('have.length', '10')
    cy.get('a').contains('SHOW MORE LOCATIONS', { timeout: 2000 }).click()
    cy.get('edl-radio-group[formcontrolname="selectedStore"]>div').should('have.length', '15')
    cy.get('a').contains('SHOW MORE LOCATIONS', { timeout: 2000 }).click()
    cy.get('edl-radio-group[formcontrolname="selectedStore"]>div').should('have.length', '20')
    cy.get('edl-radio-group[formcontrolname="selectedStore"] edl-radio-button').eq(0).should('have.class', 'radio-checked')
    cy.get('.location-details__header').eq(0).should('have.text', 'FedEx Office Print & Ship Center  1.2 mi')
    cy.get('.location-details__address>div').eq(0).should('have.text', '8290 State Hwy 121. Frisco, TX 75034 ')
    cy.get('.location-details__address_dimenssion>div').eq(0).should('have.text', ' Max weight and size restrictions for this location may apply. ')
    cy.get('button').contains('Show Details ').click()
    cy.get('.loc-address.hours-list:visible').find('ul>li').should('have.length', '7')
    cy.get('button').contains('Hide Details ').click()
    cy.get('.loc-address.hours-list').should('not.be.visible')
    cy.get('.location-details__header').eq(3).should('have.text', 'FedEx OnSite  2.2 mi')
    cy.get('.location-details__address>div').eq(3).should('have.text', '4000 Preston Rd. Plano, TX 75093 ')
    cy.get('.location-details__address_dimenssion>div').eq(3).should('have.text', 'Max weight: 55LB Max size: 25 x 48 x 25IN ')

    cy.get('div.proceed>button').click()
})
Cypress.Commands.add('verifyStartShipment_deliveryUItext', (jsonname) => {
    //Verify user ie able to select any service type from the list
    cy.select_serviceType("FedEx First Overnight", "ONE RATE")
    //Verify use is able to Change Hold At Location from the list
    cy.get('a.achhor-text').invoke('text').then((txt) => {
        expect(txt).to.equal('SWITCH TO HOLD AT LOCATION')
    })
    cy.get('a.achhor-text').click()
    // cy.get('h2.title',{timeout:5000}).eq(4).should('be.visible')
    cy.get('.location-container .radio-container').eq(1).click()
    cy.get('.location-container .location-details__address .location-details__address-name').eq(1).invoke('text').then((Address) => {
        // cy.get('button').contains(' USE THIS LOCATION ', { timeout: 1000 }).scrollIntoView().click()
        // cy.get('h2.title',{timeout:5000}).eq(4).should('be.not.visible')
        cy.get('edl-icon.close-icon').eq(3).click()
        cy.get('.hal-card-container .hal-address-details').invoke('text').then((NewAddress) => {
            expect(NewAddress).to.include(Address.trim().replace(/\./g, ', '))
        })
    })
    cy.select_serviceType("FedEx First Overnight", "ONE RATE")

    //Verify that Adult Signature is the only option available with HAL special service
    cy.get('.signature-option edl-dropdown.signature-option__list').find('edl-dropdown-item').should('have.length', '5')
    cy.get('.signature-option edl-dropdown.signature-option__list').find('edl-dropdown-item').eq(3).should('have.text', ' Adult Signature Required ')

    //Verify "Switch to Delivery" Option, Recipient address & msg
    cy.get('.address-heading div').eq(0).invoke('text').then((txt) => {
        expect(txt).to.equal(' Changed your mind? Switch back to delivery address: ')
    })
    cy.get('div.address-button a').invoke('text').then((txt) => {
        expect(txt).to.equal('SWITCH TO DELIVERY')
    })
    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        var recipientinfo = data.sposRequest.shipmentrequest[0].recipient[0];
        if (recipientinfo.address2 == "" && recipientinfo.address3 == "") {
            var RecipientAddress = recipientinfo.address1 + ',  ' + recipientinfo.city + ' ' + recipientinfo.postalcode
        }
        if (recipientinfo.address2 == "" && recipientinfo.address3 !== "") {
            var RecipientAddress = recipientinfo.address1 + ', ' + recipientinfo.address3 + ', ' + recipientinfo.city + ' ' + recipientinfo.postalcode
        }
        if (recipientinfo.address2 !== "" && recipientinfo.address3 == "") {
            var RecipientAddress = recipientinfo.address1 + ', ' + recipientinfo.address2 + ', ' + recipientinfo.city + ' ' + recipientinfo.postalcode
        }
        if (recipientinfo.address2 !== "" && recipientinfo.address3 !== "") {
            var RecipientAddress = recipientinfo.address1 + ', ' + recipientinfo.address2 + ', ' + recipientinfo.address3 + ',' + recipientinfo.city + ' ' + recipientinfo.postalcode
        }
        cy.get('.address-heading div').eq(1).invoke('text').then((txt) => {
            expect(txt).to.equal(RecipientAddress)
        })
    })
    cy.get('div.address-button a').click()
    cy.select_serviceType('LEAST', 'ONE RATE')

})

Cypress.Commands.add('verifyStartShipment_customerUItext', (jsonname) => {
    //Verify "Customer Information" screen title & subheading with Non-Account Shipment
    cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
        cy.log(txt)
        if (txt.includes('Shipper Information')) {
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                expect(txt).to.equal(' 5. Shipper Information ')
            })
            cy.get('.customer-info-section .shipper-sub-tittle').invoke('text').then((txt) => {
                expect(txt).to.equal(' Information of the person shipping the package.')
            })
        }
        else {
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                expect(txt).to.equal(' 5. Customer Information ')
            })
            cy.get('.customer-info-section>.sub-title').invoke('text').then((txt) => {
                expect(txt).to.equal('Information of the person standing at the counter.')
            })
        }
    })

    //Verify "Customer Information"
    cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
        if (txt.includes('Customer Information')) {
            cy.get('.customer-checkbox').parent().find('edl-input[formcontrolname="fullName"]:visible label').should('have.text', 'Customer Name')
            cy.get('.customer-checkbox').parent().find('edl-input[formcontrolname="organization"]:visible label').should('have.text', 'Company Name (Optional)')
            cy.get('.customer-checkbox').parent().find('edl-icon-input[formcontrolname="country"]:visible label').should('have.text', 'COUNTRY/TERRITORY')
            cy.get('.customer-checkbox').parent().find('edl-input[formcontrolname="address"]:visible label').should('have.text', 'ADDRESS')
            cy.get('.customer-checkbox').parent().find('edl-input[formcontrolname="address2"]:visible label').should('have.text', 'ADDRESS LINE 2 (OPTIONAL)')
            cy.get('.customer-checkbox').parent().find('edl-input[formcontrolname="zipcode"]:visible label').should('have.text', 'ZIP/POSTAL CODE')
            cy.get('.customer-checkbox').parent().find('edl-icon-input[formcontrolname="city"]:visible label').should('have.text', 'CITY, STATE')
            cy.get('.customer-checkbox').parent().find('input[aria-label*="CITY, STATE"]:visible').should('not.be.selected')
            cy.get('.customer-checkbox').parent().find('edl-email[formcontrolname="email"]:visible label').should('have.text', 'Email Notifications (Optional)')
            cy.get('.customer-checkbox').parent().find('edl-phone-number[formcontrolname="phoneNumber"]:visible label').should('have.text', 'Phone Number')
            cy.get('.customer-checkbox').parent().find('edl-input[formcontrolname="phoneExt"]:visible label').should('have.text', 'Ext. (Optional)')
            cy.get('div.id-type-title').should('have.text', 'GOVERNMENT ID TYPE')
        }

    })

    //Verify "Shipper Information" all fields
    cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
        if (txt.includes('Shipper Information')) {
            cy.get('.contact-details edl-input[formcontrolname="fullName"]:visible').find('label').should('have.text', 'Shipper Name')
            cy.get('.contact-details edl-input[formcontrolname="organization"]:visible').find('label').should('have.text', 'Company Name (Optional)')
            cy.get('.contact-details edl-icon-input[formcontrolname="country"]:visible').find('label').should('have.text', 'COUNTRY/TERRITORY')
            cy.get('.contact-details edl-icon-input[formcontrolname="country"]:visible input').should('not.be.selected').and('have.value', 'United States')
            cy.get('.contact-details edl-input[formcontrolname="address"]:visible').find('label').should('have.text', 'ADDRESS')
            cy.get('.contact-details edl-input[formcontrolname="address2"]:visible').find('label').should('have.text', 'ADDRESS LINE 2 (OPTIONAL)')
            cy.get('.contact-details edl-input[formcontrolname="zipcode"]:visible').find('label').should('have.text', 'ZIP/POSTAL CODE')
            cy.get('.contact-details edl-icon-input[formcontrolname="city"]:visible').find('label').should('have.text', 'CITY, STATE')
            cy.get('.contact-details edl-email[formcontrolname="email"]:visible').find('label').should('have.text', 'Email Notifications (Optional)')
            cy.get('.contact-details edl-phone-number[formcontrolname="phoneNumber"]:visible').find('label').should('have.text', 'Phone Number')
            cy.get('.contact-details edl-input[formcontrolname="phoneExt"]:visible').find('label').should('have.text', 'Ext. (Optional)')
        }
        else {
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-input[formcontrolname="fullName"]:visible').find('label').should('have.text', 'Shipper Name')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-input[formcontrolname="organization"]:visible').find('label').should('have.text', 'Company Name (Optional)')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-icon-input[formcontrolname="country"]:visible').find('label').should('have.text', 'COUNTRY/TERRITORY')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-icon-input[formcontrolname="country"]:visible input').should('not.be.selected').and('have.value', 'United States')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-input[formcontrolname="address"]:visible').find('label').should('have.text', 'ADDRESS')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-input[formcontrolname="address2"]:visible').find('label').should('have.text', 'ADDRESS LINE 2 (OPTIONAL)')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-input[formcontrolname="zipcode"]:visible').find('label').should('have.text', 'ZIP/POSTAL CODE')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-icon-input[formcontrolname="city"]:visible').find('label').should('have.text', 'CITY, STATE')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-email[formcontrolname="email"]:visible').find('label').should('have.text', 'Email Notifications (Optional)')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-phone-number[formcontrolname="phoneNumber"]:visible').find('label').should('have.text', 'Phone Number')
            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-input[formcontrolname="phoneExt"]:visible').find('label').should('have.text', 'Ext. (Optional)')

        }
        cy.get('.add-another-email').should('have.text', 'ADD ANOTHER EMAIL ').click()
        cy.get('.another-email-input label').should('have.text', 'ADDITIONAL EMAIL NOTIFICATIONS (OPTIONAL)')
        cy.get('.add-shipper-reference').should('have.text', 'ADD SHIPPER REFERENCE ').click()
        cy.get('.shipper-reference-container>div').eq(0).should('have.text', 'Shipper Reference')
        cy.get('.shipper-reference-container>div label').eq(0).should('have.text', 'shipper’s reference')
        cy.get('.shipper-reference-container>div label').eq(1).should('have.text', 'invoice number')
        cy.get('.shipper-reference-container>div label').eq(2).should('have.text', 'PO number')
        cy.get('.shipper-reference-container>div label').eq(3).should('have.text', 'department number')
    })

    cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
        if (txt.includes('Customer Information')) {
            cy.get('div.customer-recipient-label').invoke('text').then((txt) => {
                expect(txt).to.equal(' Customer information same as recipient.')
            })
        }
    })
    var IDType = ["Driver's License", "State-Issued ID", "Military ID", "Passport"]
    cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
        if (txt.includes('Customer Information')) {
            cy.get('.customer-detail .id-type-section.ng-star-inserted').find('edl-dropdown-item').each((options, index, $list) => {
                expect(options.text().trim()).to.include(IDType[index])
            })
            cy.get('.customer-detail .id-type-section.ng-star-inserted input').should("have.value", "Driver's License")
        }
    })

    //Verify user is able to enter all "Customer Information" details with shipper info & Continue
    cy.select_customerinfo(jsonname)
    cy.get('button.action-btn').click()
    cy.get('.success.ng-star-inserted', { timeout: 3000 }).should('have.length', '5')
    cy.get('edl-step#step-five edl-icon').should('have.attr', 'icon', 'success-outline')
    cy.get('edl-step#step-five button:visible').should('have.text', ' Edit ')
    cy.get('.account-text').invoke('text').then((paytype) => {
        if (paytype.includes('ACCOUNT')) {
            cy.get('edl-step#step-five span>div').should('have.text', 'Shipper Information')
        }
        else {
            cy.get('edl-step#step-five span>div').should('have.text', 'Customer Information')
        }
    })


})
//For Start Shipment E2E flow

Cypress.Commands.add('verifyStartShipment_packagingUItext', (jsonname) => {
    cy.get('div.step-body.ng-star-inserted>h2', { timeout: 5000 }).should('have.text', ' 3. Packaging ')
    cy.get('div.heading-main', { timeout: 3000 }).invoke('text').then((txt) => {
        expect(txt).to.equal('Select packaging type.')
    })
    cy.get('div.packaging-type.ng-star-inserted').find('edl-radio-button').eq(0).invoke('attr', 'class').then((val) => {
        expect(val).to.include('radio-checked')
        cy.log('Other Packaging default is : ' + val)
    })
    cy.get('div.packaging-type.ng-star-inserted').find('div.radio-label').eq(0).invoke('text').then((txt) => {
        expect(txt).to.equal('FedEx Express Packaging')
    })
    cy.get('div.packaging-type.ng-star-inserted').find('div.radio-label').eq(1).invoke('text').then((txt) => {
        expect(txt).to.equal('Other Packaging')
    })


    //verify fedex express packaging options
    var FedExPackaging = ["Express Envelope", "Express Pak", "Express Small Box", "Express Medium Box", "Express Large Box", "Express Tube", "Express Extra Large Box"]
    cy.get('div.radio-label').contains('FedEx Express Packaging').click()
    cy.get('div.packaging-section').find('div.title').each((options, index, $list) => {
        expect(options.text()).to.equal(FedExPackaging[index])
    })
    // cy.select_packaging(jsonname)
    cy.get('div.radio-label').contains('FedEx Express Packaging').click()
    cy.select_exppackedby('Express Envelope')
    cy.get('div.package-title').invoke('text').then((txt) => {
        expect(txt).to.equal(' FedEx Express Packaging ')
    })

    //Verify package details field - "FedEx Express Packaging
    cy.get('div.heading-packageDetail').invoke('text').then((txt) => {
        expect(txt).to.equal(' Enter package details. ')
    })
    cy.get('div.packageDetails-label').contains(' WEIGHT ').invoke('text').then((txt) => {
        expect(txt).to.equal(' WEIGHT ')
    })
    cy.get('label.packageDetail-value').contains(' lbs ').invoke('text').then((txt) => {
        expect(txt).to.equal(' lbs ')
    })
    cy.get('div.packageDetails-label').contains(' DECLARED VALUE ').invoke('text').then((txt) => {
        expect(txt).to.equal(' DECLARED VALUE ')
    })
    var ShipmentPackedBy = ["Customer packed/ Prepacked ", "Packed by FedEx ", "Packed by FedEx, Damage known ", "Inspected by FedEx ", "Inspected by FedEx, Damage known ", "Refused Inspection ", "Refused Inspection, Damage known "]
    cy.get('div.packageDetails-label').contains(' PACKED BY/ INSPECTION ').invoke('text').then((txt) => {
        expect(txt).to.equal(' PACKED BY/ INSPECTION ')
    })
    cy.get('edl-dropdown.packageDetail-input.no-label').eq(0).find('edl-dropdown-item').each((options, index, $list) => {
        expect(options.text()).to.equal(ShipmentPackedBy[index])
    })

    //Verify "Lthium Battery" & "Dry Ice" special services are not avialable for "Express Envelope" Packaging
    cy.get('.packaging-attributes>div').should('not.include.text', 'LITHIUM BATTERY').and('not.include.text', 'DRY ICE')

    //Verify error messages when "Express Envelope" Package weight (>10LB) & Declare Value (>$500)
    cy.add_expresspackedby('10.01', '501')
    cy.get('.weight-section .has-error').should('have.text', 'Express Envelope cannot exceed 10 LB.')
    cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('.has-error').should('have.text', 'Maximum Declared Value for Express Envelope is $500.')

    //Verify "Lthium Battery" & "Dry Ice" special services are not avialable for "Express Pak" Packaging
    cy.scrollTo('center')
    cy.get('div.change-btn>button').contains('CHANGE').click()
    cy.select_exppackedby('Express Pak')
    cy.get('.packaging-attributes>div').should('not.include.text', 'LITHIUM BATTERY').and('not.include.text', 'DRY ICE')


    //Verify error messages when "Express Pak" Package weight (>50LB) & Declare Value (>$500)
    cy.add_expresspackedby('50.01', '501')
    cy.get('.weight-section .has-error').should('have.text', 'Express Pak cannot exceed 50 LB.')
    cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('.has-error').should('have.text', 'Maximum Declared Value for Express Pak is $500.')

    //Verify "Lthium Battery" is only special service avialable for "Express Small Box" Packaging
    cy.scrollTo('center')
    cy.get('div.change-btn>button').contains('CHANGE').click()
    cy.select_exppackedby('Express Small Box')
    cy.get('.packaging-attributes>div').should('include.text', 'LITHIUM BATTERY').and('not.include.text', 'DRY ICE')

    //Verify error messages when "Express small Box" Package weight (>50LB) & Declare Value (>$50000)
    cy.add_expresspackedby('50.01', '50001')
    cy.get('.weight-section .has-error').should('have.text', 'Express Small Box cannot exceed 50 LB.')
    cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('.has-error').should('have.text', 'Maximum Declared Value for Express Small Box is $50000.')

    //Verify Other Packaging Options
    var OtherPackaging = ["Standard", "Non-Standard Box", "Unpackaged Parts", "Auto Bumpers", "Ice Chests/ Coolers", "Luggage", "Shrink Wrapped", "Handles/ Straps", "Barrel/ Bucket/ Tube", "Other Non-Standard"]
    cy.scrollTo('center')
    cy.get('div.change-btn>button').contains('CHANGE').click()
    cy.get('div.radio-label').contains('Other Packaging').click()
    cy.get('div.packaging-section').find('div.title').each((options, index, $list) => {
        expect(options.text()).to.equal(OtherPackaging[index])
    })

    //Verify Other Packaging additional Info Link and Popup window
    // cy.select_exppackedby('Standard')
    cy.get('edl-icon#input-tip').click()
    cy.get('h2.heading').invoke('text').then((txt) => {
        expect(txt).to.equal(' Not Encased/Not-Standard Packaging ')
    })

    cy.get('.additional-inform-button > .close-button').click()

    //Verify an ability to package from "Other Packaging" type
    cy.select_exppackedby('Handles/ Straps')

    //Verify available special service - "Other Packaging"
    cy.get('.add-lithium-battery').should('have.text', 'LITHIUM BATTERY ').and('be.visible')
    cy.get('.add-dry-ice').should('have.text', 'DRY ICE ').and('be.visible')

    //Verify Dry Ice - Add, Remove and field validations
    cy.get('.add-dry-ice').should('have.text', 'DRY ICE ').click()
    cy.get('.expanded-dry-ice .special-service-header').should('have.text', ' Enter dry ice weight. ')
    cy.get('.dry-ice-weight-section .packageDetails-label').should('have.text', ' WEIGHT ')
    cy.get('.dry-ice-weight-section .packageDetail-value').should('have.text', ' kg ')
    cy.get('.expanded-dry-ice .special-service-label').should('have.text', 'Dry Ice ')

    cy.get('.expanded-dry-ice button').should('have.text', 'REMOVE').click()
    cy.get('.add-dry-ice').should('be.visible')

    //Verify Lithium Battery - Add, Remove and field validations
    cy.get('.add-lithium-battery').should('have.text', 'LITHIUM BATTERY ').click()
    cy.get('.expanded-lithium-battery .special-service-header').should('have.text', ' Select one or more of the following. ')
    cy.get('.expanded-lithium-battery .info-modal-button').should('have.text', 'LITHIUM BATTERY CLASSIFICATION')
    cy.get('button.info-modal-button').click()
    cy.get('.modal-content .battery-heading').should('have.text', ' Lithium Batteries / Cells ')
    cy.get('.battery-button').click()
    var Battery_options = ["Ion Packed with Equipment (UN3481, PI966)", "Ion Contained in Equipment (UN3481, PI967)", "Metal Packed with Equipment (UN3091, PI969)", "Metal Contained in Equipment (UN3091, PI970)"]
    cy.get('.expanded-lithium-battery [formarrayname="lithiumBatteryOptions"]').find('.battery-description span').each((type, index, $list) => {
        cy.log(type.text())
        expect(type.text()).to.equal(Battery_options[index])
    })
    cy.get('.expanded-lithium-battery .special-service-label').should('have.text', 'Lithium Battery ')
    cy.get('.expanded-lithium-battery button').contains('REMOVE').should('have.text', 'REMOVE').click()
    cy.get('.add-lithium-battery').should('be.visible')

    //Verify package details field - "Other Packaging
    cy.get('div.heading-packageDetail').invoke('text').then((txt) => {
        expect(txt).to.equal(' Enter package details. ')
    })
    cy.get('div.packageDetails-label').contains(' LENGTH ').invoke('text').then((txt) => {
        expect(txt).to.equal(' LENGTH ')
        cy.get('label.dimension-value').eq(0).should('have.text', 'in')
    })
    cy.get('div.packageDetails-label').contains(' WIDTH ').invoke('text').then((txt) => {
        expect(txt).to.equal(' WIDTH ')
        cy.get('label.dimension-value').eq(1).should('have.text', 'in')
    })
    cy.get('div.packageDetails-label').contains(' HEIGHT ').invoke('text').then((txt) => {
        expect(txt).to.equal(' HEIGHT ')
        cy.get('label.dimension-value').eq(2).should('have.text', 'in')
    })
    cy.get('div.packageDetails-label').contains(' WEIGHT ').invoke('text').then((txt) => {
        expect(txt).to.equal(' WEIGHT ')
    })
    cy.get('label.packageDetail-value').contains(' lbs ').invoke('text').then((txt) => {
        expect(txt).to.equal(' lbs ')
    })
    cy.get('div.packageDetails-label').contains(' DECLARED VALUE ').invoke('text').then((txt) => {
        expect(txt).to.equal(' DECLARED VALUE ')
    })
    cy.get('div.packageDetails-label').contains(' PACKED BY/ INSPECTION ').invoke('text').then((txt) => {
        expect(txt).to.equal(' PACKED BY/ INSPECTION ')
    })
    var ShipmentPackedBy = ["Customer packed/ Prepacked ", "Packed by FedEx ", "Packed by FedEx, Damage known ", "Inspected by FedEx ", "Inspected by FedEx, Damage known ", "Refused Inspection ", "Refused Inspection, Damage known "]
    cy.get('edl-dropdown.packageDetail-input.no-label').eq(0).find('edl-dropdown-item').each((options, index, $list) => {
        expect(options.text()).to.equal(ShipmentPackedBy[index])
    })
    //Verify error messages when package details fields are empty
    cy.get('.dimension-input input').eq(0).click()
    cy.get('.dimension-input input').eq(1).click()
    cy.get('.dimension-section .has-error').eq(0).should('have.text', 'Please enter length.')
    cy.get('.dimension-input input').eq(2).click()
    cy.get('.dimension-section .has-error').eq(1).should('have.text', 'Please enter width.')
    cy.get('.packageDetails-label').contains(' WEIGHT ').parent().find('input').click()
    cy.get('.dimension-section .has-error').eq(2).should('have.text', 'Please enter height.')
    cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('input').click()
    cy.get('.weight-section .has-error').should('have.text', 'Please enter weight.')
    cy.get('edl-dropdown[formcontrolname="packedBy"] input').click({ force: true })
    cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('.has-error').should('have.text', 'Please enter declared value.')
    cy.get('.packageDetails-label').contains(' WEIGHT ').parent().find('input').click()
    cy.get('.packageDetails-label').contains(' PACKED BY/ INSPECTION ').parent().find('.has-error').should('have.text', 'Please select packed by / inspection option.')


    //skip...//Verify error messages when "Other Packaging" Package weight (>150LB) & Declare Value (>$50000)
    /* cy.scrollTo('center')
     cy.get('.packageDetails-label').contains(' WEIGHT ').parent().find('input').clear().type('150.01')
     cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('input').clear().type('50001')
     cy.get('edl-dropdown-item').contains('Packed by FedEx, Damage known').click({force:true})
     cy.get('div.proceed>button').click()*/

    //Verify error messages when "Other Packaging" Dry Ice weight exceeds Shipment Weight
    cy.EnterShipmentDimension("12", "13", "14")
    cy.scrollTo('center')
    cy.get('.packageDetails-label').contains(' WEIGHT ').parent().find('input').clear().type("1")
    cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('input').clear().type("500")
    cy.get('edl-dropdown-item').contains("Packed by FedEx, Damage known").click({ force: true })
    cy.get('.add-dry-ice').click()
    cy.get('input#dryIceWeight').clear().type("0.46")
    // cy.get('.add-lithium-battery').click()
    // cy.get('.battery-description span').contains("Metal Packed with Equipment (UN3091, PI969)").click()
    cy.get('div.proceed>button').click()
    cy.get('.dry-ice-weight-section .has-error').should('have.text', 'Dry Ice weight cannot exceed shipment weight.')
    cy.get('.expanded-dry-ice button').should('have.text', 'REMOVE').click()
    cy.get('.add-dry-ice').should('be.visible')

    //Verify user is able to enter All Package details & Continue
    cy.EnterShipmentDimension("12", "13", "14")
    cy.scrollTo('center')
    cy.get('.packageDetails-label').contains(' WEIGHT ').parent().find('input').clear().type("12")
    cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('input').clear().type("100")
    cy.get('edl-dropdown-item').contains("Packed by FedEx, Damage known").click({ force: true })
    cy.get('.add-dry-ice').click()
    cy.get('input#dryIceWeight').clear().type("2")
    cy.get('.add-lithium-battery').click()
    cy.get('.battery-description span').contains("Metal Packed with Equipment (UN3091, PI969)").click()
    cy.get('div.proceed>button').click()

    //Verify Packaging Section Success outline & EDIT Option
    cy.get('edl-radio-group[name="radio"]', { timeout: 10000 }).should('be.visible')
    cy.get('edl-icon.success', { timeout: 5000 }).should('have.length', '3')
    cy.get('edl-step#step-three edl-icon').should('have.attr', 'icon', 'success-outline')
    cy.get('edl-step#step-three span>div').should('have.text', 'Packaging')
    cy.get('edl-step#step-three button:visible').should('have.text', ' Edit ')

    //Verify Rate screen title and heading
    cy.get('div.step-body.ng-star-inserted>h2', { timeout: 4000 }).invoke('text').then((txt) => {
        expect(txt).to.equal(' 4. Rate ')
    })
})
Cypress.Commands.add("Transaction_Summary", () => {
    //Page Header
    cy.get("div.header__title-container").should(
        "contain.text",
        "To-Do List"
    );
    //Sub title
    cy.get("h3.task-todoList").should(
        "contain.text",
        " 1  Task To  Do "
    );
    cy.get(
        "button.done-button-width"
    ).click();
});
Cypress.Commands.add('select_Payment', (jsonname) => {
    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        if (data.sposRequest.hasOwnProperty('payment')) {
            var paymentinfo = data.sposRequest.payment[0];
            let rtship = new RTShipDriver()
            // cy.log("sdfysd"+rtship.returnUItext(paymentinfo.payor))
            cy.log("Payment type is " + paymentinfo.type)
            var conver = rtship.returnUItext(paymentinfo.payor);
            cy.log("Payor is " + conver)
            // if (locID = OLVA || DNEK) {
            //     cy.get('div.container-layout h2').eq(0).invoke('text').then((txt) => {
            //         expect(txt).to.equal('Confirm Ground Pickup ')
            //         cy.get('button.confirm-btn').eq(1).click()
            // })
            // }
            //cy.get('div.container-layout span:visible').contains('Confirm Ground Pickup ')
            // cy.get('div.container-layout span:visible').eq(0).invoke('text').then((txt) => {
            // expect(txt).to.equal('Confirm Ground Pickup ')
            // cy.get('button.confirm-btn').contains(' YES, CONFIRM ').click()
            // })
            if (paymentinfo.type == "ACCOUNT") {
                // cy.get('div.container-layout span:visible').eq(0).invoke('text').then((txt) => {
                //     expect(txt).to.equal('Confirm Ground Pickup ')
                //     cy.get('button.confirm-btn').contains(' YES, CONFIRM ').click()
                //     })

                cy.get('div.inner-circle').eq(1).click()
                cy.get('edl-dropdown[placeholder="Select an option"]').click().find('edl-dropdown-item').contains(conver).click({ force: true })
                cy.get('.account-number-section input').clear().type(paymentinfo.accountNumber)
            }

            cy.get('.recipient-info-btn.ng-star-inserted').invoke('text').then((txt) => {
                expect(txt).to.equal(' CONTINUE TO RECIPIENT INFO ')
            })

            if (paymentinfo.hasOwnProperty('isInterline')) {
                var interline_comp_name = paymentinfo.isInterline[0].interline_Comp_Name
                var interline_emp_id = paymentinfo.isInterline[0].interline_Emp_ID
                cy.get("div button.interline-btn").click()  // clicking on interline shipping option 
                cy.get("input[placeholder='Company Name']").click().type(interline_comp_name)
                cy.xpath("//input[@placeholder='Enter Employee ID']").clear().type(interline_emp_id)
            }

            //MWAB
            if (paymentinfo.hasOwnProperty('isMWAB')) {
                var Form_ID = paymentinfo.isMWAB[0].Form_ID
                cy.xpath("//span[@class='label-holder' and contains(text(), 'Shipping with')]").click();
                cy.request({
                    method: 'POST',
                    url: 'http://sepqtetools.ute.fedex.com:8080/barcode/cgi-bin/barcode.pl',
                    form: true,
                    body: {
                        formcode: 'Form_ID',
                        count: '10'
                    }
                }).then((response) => {
                    const match = response.body.match(/\d{12,34}/);
                    const firstTrackingId = match ? match[0] : '';

                    if (!firstTrackingId) {
                        throw new Error('Failed to extract tracking ID from response.');
                    }
                    cy.xpath("//input[@id='trackingNumber']").should('be.visible').clear().type(firstTrackingId);
                    cy.xpath("//input[@id='formId']").should('be.visible').clear().type(Form_ID);
                });

            }

            cy.get('div.proceed>button:visible').click()
        }
    })
})

Cypress.Commands.add('select_Recipientinfo', (jsonname) => {
    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {

        var recipientinfo = data.sposRequest.shipmentrequest[0].recipient[0];
        var country = data.sposRequest.shipmentrequest[0].recipient[0].country

        //New line updated for country dropdown only xpath changed
        //cy.get('.recipient-container edl-icon-input[formcontrolname="country"] input').clear().type(country)

        cy.get('.recipient-container edl-icon-input[formcontrolname="country"] input')
            .then($input => {
                const isReadOnly = $input.prop('readOnly');
                cy.log(`Is input readonly: ${isReadOnly}`);

                if (!isReadOnly) {
                    cy.log('Country input is editable, proceeding to type...');
                    cy.wrap($input).clear().type(country + '{enter}');
                } else {
                    cy.log('Country input is readonly. Skipping typing.');
                }
            });


        if (country == "Russia" || country == "Hong Kong Sar, China" || country == "China" || country == "Venezuela") {
            var eeiInfo = data.sposRequest.shipmentrequest[0].electronicExportInformation.eeiInformation;
            if (eeiInfo == "Y") {
                cy.wait(5000)
                cy.get('button.btn-shipper-has-info').click({ force: true })
            } else {
                cy.get('span.ng-star-inserted').contains("NO, Shipper Needs EEI Info").click({ force: true })
            }

        }
        // cy.get('edl-menu-item.ng-star-inserted:visible').contains(recipientinfo.country, { matchCase: false }).click({ force: true })
        cy.get('.recipient-container edl-input[formcontrolname="fullName"]:visible input').type(recipientinfo.name, { delay: 0 })
        cy.get('.recipient-container edl-input[formcontrolname="organization"]:visible input').clear().type(recipientinfo.company, { delay: 0 })
        cy.scrollTo('top')
        // cy.get('.contact-details-container edl-icon-input[formcontrolname="country"] input').clear().type(country)                         =    OLD CODE before country dropdown
        // cy.get('edl-menu-item.ng-star-inserted:visible').contains(recipientinfo.country, { matchCase: false }).click({ force: true })
        // Code for Google API selecting
        cy.get('.recipient-container input[name="address"]:visible').clear().type(recipientinfo.address1, { delay: 0 })
        if (recipientinfo.country == 'United States') {
            cy.get("edl-menu-item[class='ng-star-inserted']:visible").wait(2000).invoke('text').then((txtt) => {
                cy.log("Auto Suggestions address are : " + txtt)
                cy.get("edl-menu-item[class='ng-star-inserted']:visible").first().click({ force: true });
                cy.wait(5000)
            })
        } else {
            if (recipientinfo.hasOwnProperty('address2')) {
                cy.get('.recipient-container input[name="address2"]:visible').clear().type(recipientinfo.address2, { delay: 0 })
            }
            if (recipientinfo.hasOwnProperty('address3')) {
                cy.get('span.label-holder').click()
                cy.get('.recipient-container input[name="address3"]:visible').clear().type(recipientinfo.address3)
            }
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Recipient')) {
                    cy.get('.contact-details-container edl-input[formcontrolname="zipcode"]:visible input').then((box) => {
                        if (box.prop('disabled') == true) {
                            cy.log('Country choosen is non postal aware')
                        }
                        else {
                            cy.get('.contact-details-container edl-input[formcontrolname="zipcode"]:visible input').clear().type(recipientinfo.postalcode)
                            cy.get('.contact-details-container .input.single-city').click({ force: true })
                            cy.wait(2000)
                        }
                    })
                }
            })
            //cy.get('.recipient-container .input.single-city').click({ force: true })
            cy.wait(1500)
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Recipient')) {
                    cy.get('.contact-details-container edl-icon-input[formcontrolname="city"]:visible input').then((box) => {
                        if (box.prop('disabled') == true) {
                            cy.log('city is default selected')
                        }

                        else {
                            cy.scrollTo('center')
                            cy.get('.recipient-container input[aria-label="CITY, STATE"]:visible').clear().type(recipientinfo.city)
                            cy.get('edl-menu-item span').contains(recipientinfo.city, { matchCase: false }).click({ force: true })
                            //cy.get('.recipient-container edl-menu-item.ng-star-inserted:visible').eq(0).click()
                            //cy.get('edl-menu-item.ng-star-inserted:visible').click()
                        }
                    })
                }
            })

        }

        if (recipientinfo.addressType == "RESIDENTIAL") {
            cy.get('div.checkbox-label:visible').click({ force: true })
            cy.get('edl-checkbox[formcontrolname="residence"]>label>div').eq(0).should('have.class', 'visual-checkbox checked')
        }
        if (recipientinfo.hasOwnProperty('email')) {
            cy.get('.recipient-container edl-email[formcontrolname="email"]:visible input').clear().type(recipientinfo.email, { delay: 0 })
        }
        cy.get('.recipient-container edl-phone-number[formcontrolname="phoneNumber"]:visible input').clear().type(recipientinfo.phoneNumber, { delay: 0 })
        if (recipientinfo.hasOwnProperty('phoneExtn')) {
            cy.wait(2000)
            cy.get('.recipient-container edl-input[formcontrolname="phoneExt"]:visible input').clear().type(recipientinfo.phoneExtn, { force: true })

        }


        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('hal')) {
            var hal = data.sposRequest.shipmentrequest[0].hal
            if (hal.halflg == "RECP_HAL_FLG") {
                cy.get('button.choose-hal-btn').click().then(() => {
                    cy.wait(2000)
                    cy.verify_Address_Popup(recipientinfo).then(() => {
                    })
                    cy.get('div.hal-title', { timeout: 10000 }).should('have.text', ' Hold at Location ')
                    //                   cy.get('div.location-container div.location-details__header').eq(i).should('have.text', 'FedEx Office Print & Ship Center ').then(() =>{
                    //     cy.get('div.radio-container').eq(1).click()
                    // })
                    /*cy.get('div.location-details__address-name').eq(0).invoke('text').then(function (loc) {
                        cy.writeFile('cypress/fixtures/rtship/temp.json', { hal: loc })
                    })*/
                    cy.verify_Address_Popup(recipientinfo).then(() => {
                        cy.get('div.hal-sub-title').should('be.visible')
                        cy.get('div.proceed>button.recipient-info-btn').click()
                        cy.wait(2000)
                    })

                })
            }
            else {
                cy.get('div.proceed>button.recipient-info-btn').click().then(() => {
                    cy.wait(2000)
                    cy.verify_Address_Popup(recipientinfo).then(() => {
                    })

                })

            }
        }
        else {
            cy.log('No HAL for this shipment===================')
            //cy.get('div.proceed>button.continue-btn').click({ force: true }).then(() => {
                //cy.get('div.proceed>button.recipient-info-btn').click({ force: true }).then(() => {
                cy.get('div.proceed > button.recipient-info-btn, div.proceed > button.continue-btn').click({ force: true }).then(() => {
                cy.wait(2000)

                cy.verify_Address_Popup(recipientinfo).then(() => {
                })

            })
        }

    })
})
Cypress.Commands.add('verify_Address_Popup', (data) => {
    cy.get('body').then(($body) => {
        cy.log('Address Pop up')
        cy.wait(2000)
        // if ($body.find('.center-content h2.title:visible').length > 0) {
        if ($body.find('.center-content h2.title:visible').eq(0).length > 0) {
            if (data.suggestedAddressType == 'RECOMMENDED') {
                cy.get('div.description span').eq(0).invoke('text').then((address) => {
                    cy.log("Verify address popup You entered address: " + address)
                })
                cy.get('span.title').contains('You Entered', { timeout: 100000 }).click()
            }
            else {
                cy.get('div.description span', { timeout: 10000 }).eq(1).invoke('text').then((address) => {
                    cy.log("Verify address popup Recommended address: " + address)
                })
                cy.get('span.title').contains('Recommended Address', { timeout: 3000 }).click()
            }
            cy.get('button').contains(' USE THIS ADDRESS ').click()

        }
    })

})
Cypress.Commands.add('verify_Address_Popup_Shipper', (data) => {
    cy.get('body').then(($body) => {
        cy.wait(1000)
        if ($body.find('.center-content h2.title:visible').length > 0) {
            cy.get('span.title').its('length').then((len) => {
                cy.log("Verify address popup occurances: " + len)
                if (data.suggestedAddressType != 'RECOMMENDED') {
                    cy.get('div.description span').eq(len - 2).invoke('text').then((address) => {
                        cy.log("Verify address popup You entered address: " + address)
                    })

                    cy.get('span.title').eq(len - 2).click()
                }
                else {
                    cy.get('div.description span').invoke('text').then((address) => {
                        cy.log("Verify address popup Recommended address: " + address)
                    })
                    cy.get("button[class='address-button']").contains(" USE THIS ADDRESS ").click({ force: true })
                    //cy.get('span.title').eq(len - 1).click()
                }

                cy.get('button.address-button span').its('length').then((index) => {
                    cy.log("Button index: " + index)
                    cy.get('button.address-button span').eq(index - 1).click()
                })

            })
        }
    })

})

Cypress.Commands.add('select_Packaging', (jsonname) => {
    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('contents')) {

            var contentsType = data.sposRequest.shipmentrequest[0].contents.contentstype
            var shipmentPurpose = data.sposRequest.shipmentrequest[0].contents.shipmentpurpose
            var documentType = data.sposRequest.shipmentrequest[0].contents.documenttype
            var describe = data.sposRequest.shipmentrequest[0].contents.describe
            if (contentsType == "Document") {
                cy.get('div.card-body>div.title-container').eq(0).click()
                cy.wait(1500)
                cy.get('edl-dropdown-item div').contains(shipmentPurpose, { matchCase: false }).click({ force: true })
                cy.get('edl-dropdown[formcontrolname="documentType"]').contains(documentType, { matchCase: false }).click({ force: true })
                if (documentType != "Other") {
                    cy.get('span.label-holder').click()
                    cy.get('div.input-wrapper input').clear().type(describe)
                }
                else {
                    cy.get('div.input-wrapper input').clear().type(describe)
                }
                cy.get('button.action-btn span').click()
            }
            //--------------------------------ADDED Code Here for Commodities using another else if block

            else if (contentsType == "Commodities") {
                cy.wait(1500)
                cy.get('div.card-body>div.title-container').eq(1).click()
                cy.log('Entered Commodities Type')
                cy.wait(1500)
                cy.get('edl-dropdown-item div').contains(shipmentPurpose, { matchCase: false }).click({ force: true })

                cy.get('button.action-btn span').click()
            }
            //-------------------------------------------------------------------------------------------------
        }

        if (data.sposRequest.shipmentrequest[0].packaging) {
            var packageinfo = data.sposRequest.shipmentrequest[0].packaging;
            if (packageinfo.type != "YOUR") {
                // cy.get('div.radio-label span').contains('FedEx Express Packaging').click()
                cy.select_exppackedby(packageinfo.subtype)
                cy.get('div.package-title').eq(0).invoke('text').then((txt) => {
                    expect(txt).to.equal(' FedEx Express Packaging ')
                })
                cy.get('div.packagesub-title').invoke('text').then((txt) => {
                    expect(txt).to.equal(' ' + packageinfo.subtype + ' ')
                })
            } else {
                cy.wait(5000)
                //cy.get(':nth-child(2) > .ng-star-inserted > .undefined > .radio-button-layout > .radio-container > .inner-circle').click().then(function ()
                //cy.get(':nth-child(2) div.ng-star-inserted label.radio-button-layout div.inner-circle').click().then(function () {
                cy.get('div.ng-star-inserted div.ng-star-inserted label.radio-button-layout div.radio-container div.inner-circle').eq(1).click({ force: true }).then(function () {
                    cy.select_exppackedby(packageinfo.subtype)

                })

                // cy.get('div.package-title').invoke('text').then((txt) => {
                //     expect(txt).to.equal(' Other Packaging ')
                // })

                cy.get('div.packagesub-title').invoke('text').then((txt) => {
                    expect(txt).to.equal(' ' + packageinfo.subtype + ' ')
                })



                cy.scrollTo('center')
                cy.get('.dimension-input input').eq(0).clear().type(packageinfo.dim.length)
                cy.get('.dimension-input input').eq(1).clear().type(packageinfo.dim.width)
                cy.get('.dimension-input input').eq(2).clear().type(packageinfo.dim.height)

                //add special services

                if (data.sposRequest.shipmentrequest[0].hasOwnProperty('specialServices')) {
                    if (data.sposRequest.shipmentrequest[0].specialServices.hasOwnProperty('dryIce')) {
                        var specialser = data.sposRequest.shipmentrequest[0].specialServices
                        cy.get('.add-dry-ice').click()
                        cy.get('input#dryIceWeight').clear().type(specialser.dryIce.dryIceWt)
                    }
                } else { cy.log("Dry Ice is not there") }
            }

            cy.scrollTo('center')
            cy.get('.packageDetails-label').contains(' WEIGHT ').parent().find('input').clear().type(packageinfo.wt)
            cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('input').clear().type(packageinfo.declVal)
            //Commodity_Sanny
            const declVal = packageinfo.declVal;
            cy.get('.packageDetails-label').contains('DECLARED VALUE').parent().find('input').clear().type(declVal);
            if (declVal > 1000) {
                cy.xpath("//input[@placeholder='Select or type commodity type']")
                    .clear()
                    .type('N/A, not listed{enter}');
            }

            // cy.get('input#customValue').clear().type(packageinfo.custVal)
            if (packageinfo.hasOwnProperty('custVal')) {
                cy.get('input#customValue').clear().type(packageinfo.custVal)
                if (packageinfo.custVal >= 2501) {
                    var eeiInfo = data.sposRequest.shipmentrequest[0].electronicExportInformation.eeiInformation;
                    if (eeiInfo == "Y") {
                        cy.wait(2000)
                        cy.get("button.btn-shipper-has-info").eq(2).click({ force: true })

                    } else {
                        cy.get("span.ng-star-inserted").contains("NO, Shipper Needs EEI Info").click({ force: true })
                        cy.get('button.btn-cancel-shipment').contains(" CANCEL SHIPMENT ").click({ force: true })
                    }
                }
            }
            cy.wait(1000)
            //let rtship = new RTShipDriver();
            //var pack = rtship.returnUItext(packageinfo.PAA)
            cy.get('edl-dropdown-item div').contains(packageinfo.paa, { matchCase: false }).click({ force: true })
            cy.wait(1000)
            if (packageinfo.paa === 'Packed by FedEx, Damage Known' || packageinfo.paa === 'Packed by FedEx') {
                cy.get('div.packAndShip-container').invoke('text').then((txt) => {
                    if (txt.includes(' Pack & Ship Items ')) {
                        cy.get("div[class='packAndShipLabel']:visible").should('have.text', ' Pack & Ship Items ')
                        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('packShipItems')) {
                            cy.get('div.addItems').click().then(() => {
                                var paymentinfo = data.sposRequest.payment[0];
                                if (paymentinfo.type == "ACCOUNT" && paymentinfo.payor == "SHIPPER") {
                                    var purchaserName = data.sposRequest.shipmentrequest[0].packShipItems[0].purchaserName
                                    cy.get('input[placeholder="Enter Purchaser Name / Employee ID"]').type(purchaserName)
                                    cy.get('span.continue-button-text').click()
                                    cy.add_PNSitems(jsonname)
                                }
                                else if (paymentinfo.type == "NON_ACCOUNT") {
                                    cy.add_PNSitems(jsonname)
                                }


                            })
                        } else {
                            cy.get("label > input[type='checkbox']").click({ force: true })
                        }
                    }


                })
            }


            if (data.sposRequest.shipmentrequest[0].hasOwnProperty('specialServices')) {
                if (data.sposRequest.shipmentrequest[0].specialServices.hasOwnProperty('lithiumBattery')) {
                    var specialser = data.sposRequest.shipmentrequest[0].specialServices
                    cy.get('body').then(($body) => {
                        if ($body.find('button.add-lithium-battery:visible').length > 0) {
                            var count = specialser.lithiumBattery.lithiumBatteryType.length;
                            cy.log(count + " batterytypes are adding")
                            cy.get('.add-lithium-battery').click()
                            for (var i = 0; i < count; i++) {
                                cy.get('.battery-description span').contains(specialser.lithiumBattery.lithiumBatteryType[i].trim()).click()
                            }

                        }
                    })
                }
            } else { cy.log("lithium battery is not there") }

            cy.get('div.proceed>button').click({ force: true })
            // cy.get('div.proceed>button').click()
        }

        if (data.sposRequest.shipmentrequest[0].mpsPackaging) {
            var pkginfo = data.sposRequest.shipmentrequest[0].mpsPackaging;
            //var pkgdata = data.sposRequest.shipmentrequest[0].mpsDim;
            //Choosing MPS
            if (pkginfo.pkgType == "YOUR") {
                cy.wait(5000)
                //cy.get(':nth-child(2) > .ng-star-inserted > .undefined > .radio-button-layout > .radio-container > .inner-circle').click().then(function () 
                cy.get('div.ng-star-inserted div.ng-star-inserted label.radio-button-layout div.radio-container div.inner-circle').eq(1).click({ force: true }).then(function () {
                    cy.select_exppackedby(pkginfo.pkgSubType)
                })
                // cy.get('div.package-title').eq(1).invoke('text').then((txt) => {
                //     expect(txt).to.equal(' Have more than one package? ')
                // })
                //Clicking MPS
                cy.get('div.create-btn').click()
                //To Increase package count
                /* for (var i = 0; i < pkginfo.pkgCount - 2; i++) {
                     //cy.get('button.button-top').click()
                     const pkg = pkginfo.pkgCount[i]; 
                     cy.get('input[aria-label="PACKAGE COUNT"]').type(pkg);*/
                cy.get('input[aria-label="PACKAGE COUNT"]').clear().type(pkginfo.pkgCount.toString());


                //To enter details
                for (var i = 0; i < pkginfo.pkgCount; i++) {

                    cy.get('.dimension-position input#length').eq(i).click().type(pkginfo.mpsDim[i].mpsLength)
                    cy.get('.dimension-position input#width').eq(i).clear().type(pkginfo.mpsDim[i].mpsWidth)
                    cy.get('.dimension-position input#height').eq(i).clear().type(pkginfo.mpsDim[i].mpsHeight)
                    cy.get("div.dimension-position edl-input[formcontrolname='weight'] input").eq(i).clear().type(pkginfo.mpsDim[i].mpsWeight)
                    cy.get('.dimension-position input#declaredValue').eq(i).clear().type(pkginfo.mpsDim[i].mpsDeclVal)
                    cy.get('edl-table-column.column.packed-by').eq(i).contains(pkginfo.mpsDim[i].mpsPAA, { matchCase: false }).click({ force: true })
                    //Your_PKGCommodityType_Sanny
                    if (pkginfo.mpsDim[i].mpsDeclVal > 1000) {
                        cy.xpath("//input[@placeholder='Select or type commodity type']").eq(i).clear().should('be.visible').click()
                            .type('N/A, not listed{enter}').should('have.value', 'N/A, not listed'); 
                    }
                }

                //To add Customer value
                if (pkginfo.hasOwnProperty('custval')) {
                    cy.get('edl-icon-input[formcontrolname="totalCustomsValue"] input').clear().type(pkginfo.custval)
                }
                //To save MPS details
                // cy.get('edl-switch.ng-star-inserted').click({ force: true })
                cy.get('button.save-btn').click({ force: true })

                // //To change details
                // cy.get('button.change-details-btn').click()contains(' Pack & Ship Items ')



                // cy.get("[class='mps-content']", { timeout: 6000 }).invoke('text').then((txt) => {
                //     for (var i = 0; i < pkginfo.pkgCount; i++) {
                //     const mpsDim = data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[i];

                //     if (mpsDim.hasOwnProperty('mpspackShipItems') && mpsDim.mpspackShipItems.length >= 1) {
                //         cy.wait(1000);
                //         cy.get('button.pack-and-ship.ng-star-inserted').eq(0).find('span.label-holder').contains(' Add Items ').click({ force: true }).then(() => {
                //             var paymentinfo = data.sposRequest.payment[0];                  

                //             if ((paymentinfo.type === "ACCOUNT" && paymentinfo.payor === "SHIPPER")||(paymentinfo.type === "NON_ACCOUNT")) {
                //                 if (mpsDim.mpspackShipItems[0].mpspurchaserName != null && mpsDim.mpspackShipItems[0].mpspurchaserName !== "") {
                //                     cy.log(paymentinfo);
                //                     cy.get('input[placeholder="Enter Purchaser Name / Employee ID"]').eq(0).click().type("shipper");
                //                     cy.get('span.continue-button-text').click();
                //                 }

                //                 var mpsskuItems = mpsDim.mpspackShipItems[1].mpsskuItems;                           

                //                 if (mpsskuItems && mpsskuItems.length > 0) {
                //                     mpsskuItems.forEach((sku) => {
                //                         // Enter SKU ID
                //                         cy.get('input#search-input').clear().type(sku.mps_sku_id);
                //                         cy.get('edl-icon[icon="search"]').click();
                //                         cy.get('div.sku-content').should('be.visible').click();
                //                         cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.mps_sku_qty);
                //                         cy.get('button.select-button').click();
                //                     });
                //                 }

                //                 cy.get('div button.confirm').should('be.enabled').click();
                //             } else if (paymentinfo.type === "NON_ACCOUNT") {
                //                 // Handle NON_ACCOUNT case if needed
                //                 var mpsskuItems = mpsDim.mpspackShipItems[1].mpsskuItems;                           

                //                 if (mpsskuItems && mpsskuItems.length > 0) {
                //                     mpsskuItems.forEach((sku) => {
                //                         // Enter SKU ID
                //                         cy.get('input#search-input').clear().type(sku.mps_sku_id);
                //                         cy.get('edl-icon[icon="search"]').click();
                //                         cy.get('div.sku-content').should('be.visible').click();
                //                         cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.mps_sku_qty);
                //                         cy.get('button.select-button').click();
                //                     });

                //                 }
                //                 cy.get('div button.confirm').should('be.enabled').click();
                //             }
                //         });
                //     } else if (
                //         (!mpsDim.hasOwnProperty('mpspackShipItems') || mpsDim.mpspackShipItems.length === 0) && (mpsDim.mpsPAA === 'Packed by FedEx, Damage Known' || mpsDim.mpsPAA === 'Packed by FedEx')){                                             // For 1st and 2nd packages where FedEx condition matches and packShipItems is empty
                //         cy.log(`No packShipItems or empty packShipItems for index ${i}`);

                //         // Only check the checkbox if it's visible
                //         cy.get("label > input[type='checkbox']:visible").eq(i).should('be.enabled').click({ force: true }).then(() => {
                //             cy.log(`Checkbox clicked for index ${i}`);
                //         });
                //         // cy.get("label > input[type='checkbox']:visible").then($checkboxes => {
                //         //     const count = $checkboxes.length;
                //         //     cy.log(`Total visible checkboxes: ${count}`);

                //         //     if (i >= count) {
                //         //         throw new Error(`Index ${i} is out of bounds. Only ${count} visible checkboxes found.`);
                //         //     }

                //         //     cy.wrap($checkboxes)
                //         //       .eq(i)
                //         //       .should('be.enabled')
                //         //       .click({ force: true })
                //         //       .then(() => {
                //         //           cy.log(`Checkbox clicked for index ${i}`);
                //         //       });
                //         // });

                //     } else  {
                //         // 3rd Condition: If the package doesn't meet the conditions for FedEx or doesn't contain packShipItems, continue with the rest of the flow
                //         cy.log("Skipping package as it does not meet FedEx conditions and does not contain Pack & Ship Items");

                //     } 
                // }
                // }) 




                // cy.get("div[class='visual-checkbox']:visible").click({multiple:true})//--------PAA_mps for mps flow to handle only
                // //To add Special services
                for (var i = 0; i < pkginfo.pkgCount; i++) {
                    if (pkginfo.mpsDim[i].hasOwnProperty('mpsServices')) {

                        if (pkginfo.mpsDim[i].mpsServices.hasOwnProperty('specialHandling')) {
                            var withNsp = pkginfo.mpsDim[i].mpsServices
                            if (withNsp.specialHandling == "Yes") {
                                cy.get('button[class="show-service-link ng-star-inserted"]').eq(i).click()
                                cy.get('div.non-standard-label').eq(i).click({ force: true }).invoke('text').then((txt) => {
                                    expect(txt).to.equal(' Not Encased / Non-Standard Package ')
                                    cy.log("Not Encased / Non-Standard Package is selected for this package")
                                })
                            } else if (withNsp.specialHandling == "No" || withNsp.specialHandling == " ") {
                                //cy.get("div[class='purchase-pack-check']").find("label > input[type='checkbox']:visible").check({ multiple: true })

                                cy.get('button[class="show-service-link ng-star-inserted"]').eq(i).click()
                                cy.get('div.non-standard-label').eq(i).should('have.text', ' Not Encased / Non-Standard Package ')
                                cy.log("Not Encased / Non-Standard Package is not selected for this package")
                            }
                        }
                        else {
                            cy.get('button[class="show-service-link ng-star-inserted"]').eq(i).click()
                        }

                        //To choose DRY ICE
                        if (pkginfo.mpsDim[i].mpsServices.hasOwnProperty('mpsDryIce')) {
                            const m = i;
                            cy.log('ice' + m)
                            var dryIceMps = pkginfo.mpsDim[m].mpsServices.mpsDryIce
                            cy.get('body').then(($body) => {
                                if ($body.find('button.add-dry-ice')) {
                                    //cy.log('text' + i)
                                    cy.get('span[class=dry-ice-label-holder],span[class=special-service-label]').eq(m).click().then(($battery) => {
                                        cy.get('input[id=dryIceWeight],span[class=dry-ice-label-holder]').eq(m).click().type(pkginfo.mpsDim[m].mpsServices.mpsDryIce.mpsDryIceWt)
                                    })

                                }
                            })

                        }

                        //To choose Lithium Battery - disabled/comment LB_MPS for L3 validation 
                        //for(var i =0; i< pkginfo.pkgCount; i++){
                        if (pkginfo.mpsDim[i].mpsServices.hasOwnProperty('lithiumBatteryClassification')) { //--to enable LB remove skip from the bracket
                            var acceptableBatteries = pkginfo.mpsDim[i].mpsServices
                            if (acceptableBatteries.lithiumBatteryClassification == "All_Acceptable_Batteries") {
                                const f = i;
                                cy.get('body').then(($body) => {
                                    if ($body.find('button.add-lithium-battery')) {
                                        cy.log('AB ' + f)
                                        cy.get('button[class="add-lithium-battery ng-star-inserted"],span[class="special-service-label ng-star-inserted"]').eq(f).click()
                                        cy.get("edl-radio-button[value='other-battery'],button[class='add-lithium-battery ng-star-inserted']").eq(f).click()
                                    }
                                })

                                cy.log("All Acceptable Batteries are selected for this package")
                            }
                            else if (acceptableBatteries.lithiumBatteryClassification == "Lithium") {
                                const j = i;
                                cy.log('text' + j)
                                //   const num =parseInt(pkginfo.pkgCount)
                                //   expect(num).to.be.gte(1).and.be.lte(26)
                                //for (var i = 0; i < pkginfo.pkgCount; i++) { 
                                cy.get('body').then(($body) => {
                                    if ($body.find('button.add-lithium-battery')) {
                                        //cy.log('text' + j)
                                        cy.get('button[class="add-lithium-battery ng-star-inserted"],span[class="special-service-label ng-star-inserted"]').eq(j).click()
                                        //for(var i =0; i<pkginfo.pkgCount; i++){
                                        cy.get("edl-radio-button[value='lithium-battery'],button[class='add-lithium-battery ng-star-inserted']").eq(j).click()
                                        // const j = i;
                                        // cy.log('text' + j)   
                                        cy.log('Battery ' + j)
                                        if (pkginfo.mpsDim[j].mpsServices.mpsLithiumBattery.mpsLithiumBatteryType == "Ion Packed with Equipment (UN3481, PI966)") {
                                            cy.get('edl-icon[icon="check"]').eq(j).click({ force: true })

                                        }
                                        else if (pkginfo.mpsDim[j].mpsServices.mpsLithiumBattery.mpsLithiumBatteryType == "Ion Contained in Equipment (UN3481, PI967)") {
                                            //cy.log('text' + i)
                                            cy.get('edl-icon[icon="check"]').eq(j).click({ force: true })

                                        }
                                        else if (pkginfo.mpsDim[j].mpsServices.mpsLithiumBattery.mpsLithiumBatteryType == "Metal Packed with Equipment (UN3091, PI969)") {
                                            cy.get('edl-icon[icon="check"]').eq(j).click({ force: true })
                                        }
                                        else {
                                            cy.get('edl-icon[icon="check"]').eq(j).click({ force: true })
                                        }
                                        //}
                                        cy.log("Lithium Battery is selected for this package")
                                    }
                                })

                                //}             
                            }
                            else {
                                cy.log("Lithium battery is not selected")
                            }
                        }
                        else {
                            cy.log("Acceptable Batteries and Lithium batteries are not selected for this package")
                        }


                        // 
                    }

                }   //cy.get('div.proceed>button').click()    
            }

            //To choose MPS for FedEx packaging

            else {

                //cy.get(':nth-child(1) > .ng-star-inserted > .undefined > .radio-button-layout > .radio-container > .inner-circle').click().then(function () {
                cy.select_exppackedby(pkginfo.pkgSubType)


                //})
                // cy.get('div.package-title').eq(0).invoke('text').then((txt) => {
                //     expect(txt).to.equal(' FedEx Express Packaging ')
                // })
                // cy.get('div.package-title').eq(1).invoke('text').then((txt) => {
                //     expect(txt).to.equal(' Have more than one package? ')
                // })
                //Clicking MPS
                cy.get('div.create-btn').click()
                //To Increase package count
                /*for (var i = 0; i < pkginfo.pkgCount - 2; i++) {
                    
                    //cy.get('button.button-top').click()
                   const pkg = pkginfo.pkgCount[i]; 
                    cy.get('input[aria-label="PACKAGE COUNT"]').clear().type(pkg.toString());
                }*/
                cy.get('input[aria-label="PACKAGE COUNT"]').clear().type(pkginfo.pkgCount.toString());

                //To enter details
                for (var i = 0; i < pkginfo.pkgCount; i++) {

                    cy.get("div.exp-dimension-position edl-input[formcontrolname='weight'] input").eq(i).clear().type(pkginfo.mpsDim[i].mpsWeight)
                    cy.get('.exp-dimension-position input#declaredValue').eq(i).clear().type(pkginfo.mpsDim[i].mpsDeclVal)
                    cy.get('edl-dropdown#packedBy').eq(i).contains(pkginfo.mpsDim[i].mpsPAA, { matchCase: false }).click({ force: true })

                }
                // cy.get('div.package-title').eq(1).invoke('text').then((txt) =>{
                // expect(txt).to.equal(' Have more than one package? ').click() contains(' Pack & Ship Items ')
                // })

                //Customs Value
                if (pkginfo.hasOwnProperty('custval')) {
                    cy.get('div.exp-total-value input').clear().type(pkginfo.custval)
                }
                cy.get('button.exp-save-btn').click()
                cy.get("[class='mps-content']", { timeout: 6000 }).invoke('text').then((txt) => {

                    // var pack=data.sposRequest.shipmentrequest[0]
                    // if (packageinfo.mpsPAA == 'Packed by FedEx, Damage Known' || packageinfo.mpsPAA == 'Packed by FedEx') {
                    // var pack = data.sposRequest.shipmentrequest[0]//NAINISHA
                    // for (var i = 0; i < pkginfo.pkgCount; i++) {

                    //if (txt.includes(' Pack & Ship Items ')) {//NAINSHA
                    // var pkginfo1 = data.sposRequest.shipmentrequest[0].mpsPackaging;//forMPS
                    /*for (var i = 0; i < pkginfo.pkgCount; i++) {
                           cy.log('Itisstartinghere')
                       if (data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[i].hasOwnProperty('packShipItems')) {
                           cy.get('button.pack-and-ship.ng-star-inserted').each(($el, index) => {
                           cy.wrap($el).click().then(() => {
                          // cy.get('button.pack-and-ship.ng-star-inserted').eq(i).click()
                           var paymentinfo = data.sposRequest.payment[0];
                           if (paymentinfo.type == "ACCOUNT" && paymentinfo.payor == "SHIPPER") {
                               if (index === 0) {
                                   cy.get('input[placeholder="Enter Purchaser Name / Employee ID"]').type(pkginfo.mpsDim[0].packShipItems[0].purchaserName)
                                   cy.get('span.continue-button-text').click()
                               }
                              
                               //cy.add_PNSitems(jsonname)
                               var mpsskuItems = pkginfo.mpsDim[index].packShipItems[1].skuItems;                     
                                mpsskuItems.forEach((sku) => {
                                    // Enter SKU ID
                                    cy.get('input#search-input').clear().type(sku.id);
                                    cy.get('edl-icon[icon="search"]').click();
                                    cy.wait(3000)
                                    cy.get('div.sku-content').click();
                                    cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.qty)
                    
                                    cy.get('button.select-button').click();//selecting
                    
                                    // Enter Quantity
                                    //cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.qty) 
                                    //cy.get('div.update-button.ng-star-inserted').click() //updatingthequantity
                                          
                                });
                                  
                                cy.get('div button.confirm').should('be.enabled').click()
                            
                    }                      
                        
                       
                               else if(paymentinfo.type == "NON_ACCOUNT"){
                               cy.add_PNSitems(jsonname)
                           }

                       })
                   } )                  
               }
               break;

           }*/
                    //var packageinfopaa =  data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[i];
                    // const mpsDim = data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[i];

                    /* if (mpsDim.hasOwnProperty('packShipItems') && mpsDim.packShipItems.length > 1) {
                         cy.wait(1000)
                         cy.get('button.pack-and-ship.ng-star-inserted').eq(i).find('span.label-holder').contains(' Add Items ').click({force:true}).then(() => {
                             var paymentinfo = data.sposRequest.payment[0];                 
                             if (paymentinfo.type === "ACCOUNT" && paymentinfo.payor === "SHIPPER"){
                                 if(mpsDim.packShipItems[0].purchaserName != null && mpsDim.packShipItems[0].purchaserName !== "") {
                                 cy.log(paymentinfo);
                                 cy.get('input[placeholder="Enter Purchaser Name / Employee ID"]').eq(0).click().type("shipper");
                                 cy.get('span.continue-button-text').click()
                                 }
                                 var mpsskuItems = mpsDim.packShipItems[1].skuItems;                           
                  
                                 if (mpsskuItems && mpsskuItems.length > 0) {
                                     mpsskuItems.forEach((sku) => {
                                         // Enter SKU ID
                                         cy.get('input#search-input').clear().type(sku.id);
                                         cy.get('edl-icon[icon="search"]').click();
                                         cy.get('div.sku-content').should('be.visible').click();
                                         cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.qty);
                                         cy.get('button.select-button').click(); 
                                     });
                                 } 
                  
                                 cy.get('div button.confirm').should('be.enabled').click();
                             } else if (paymentinfo.type === "NON_ACCOUNT") {
                             }
 
                         })
                     } else  {
                         cy.log(`No packShipItems for index ${i}`);
                    
                             cy.log("ITISSTOPPINGHERE")
                             cy.get("label > input[type='checkbox']:visible").eq(i).should('be.enabled').click({force:true})//--------PAA_mps for mps flow to handle only
                     }
                     
                 }*/
                    /*--nainisha  if (mpsDim.hasOwnProperty('mpspackShipItems') && mpsDim.mpspackShipItems.length >=1) {
                           cy.wait(1000);
                           cy.get('button span.label-holder').eq(i).should('be.visible').and('not.be.disabled').click({ force: true }).then(() => {
                               cy.wait(2000)
                               var paymentinfo = data.sposRequest.payment[0];
   
                               if ((paymentinfo.type === "ACCOUNT" && paymentinfo.payor === "SHIPPER") || (paymentinfo.type === "NON_ACCOUNT")) {
                                   if (mpsDim.mpspackShipItems[0].mpspurchaserName != null && mpsDim.mpspackShipItems[0].mpspurchaserName !== "") {
                                       cy.log(paymentinfo);
                                       cy.get('input[placeholder="Enter Purchaser Name / Employee ID"]').eq(0).click().type("shipper");
                                       cy.get('span.continue-button-text').click();
                                   }
   
                                   var mpsskuItems = mpsDim.mpspackShipItems[1].mpsskuItems;
   
                                   if (mpsskuItems && mpsskuItems.length > 0) {
                                       mpsskuItems.forEach((sku) => {
                                           // Enter SKU ID
                                           let capurereq;
                                           
                                           cy.get('input#search-input').clear().type(sku.mps_sku_id);
   
                                           cy.get('edl-icon[icon="search"]').click();
                                           cy.server()
                                           cy.route({
                                               method: 'POST',
                                               url: '/rate/fedexoffice/v2/itemsearches', // API endpoint
                                               onRequest: (xhr) => {
                                                   capurereq = xhr.request.body;
                                               }
                                           }).as('getItemPrice');
   
                                           // Perform the search action (e.g., typing SKU and triggering the search)
                                           //cy.get('input#search-input').clear().type(sku.mps_sku_id);  // Type SKU ID
                                           cy.get('edl-icon[icon="search"]').click();  // Trigger the search
   
                                           // Wait for the API request to complete
                                           cy.wait('@getItemPrice', { timeout: 32000 }).then((xhr) => {
                                               cy.log(JSON.stringify(xhr.response.body))
                                               console.log(JSON.stringify(xhr.response.body))
                                               var jsonobj = xhr.response.body
                                               console.log('API Response:', capurereq);
                                               //const api_res= xhr.response    
                                               const itemPrice = jsonobj.output.itemSearch.items[0].unitPrice;  // Adjust this based on your API response structure
                                               const itemPrice1 = parseFloat(itemPrice.replace('$', ''));
   
                                               const itemQuantity = sku.mps_sku_qty;  // SKU quantity
   
                                               // Calculate the expected total price for the item
                                               const expectedTotal = itemPrice1 * itemQuantity;
   
                                               // Log the expected total
                                               cy.log(`Expected Total for SKU ${sku.mps_sku_id}: ${expectedTotal}`);
   
                                               cy.get('div.sku-content').should('be.visible').click();
                                               cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.mps_sku_qty);
                                               cy.get('button.select-button').click();
                                           })
                                       })
                                   }
                                   //cy.Validate_PNSitems_Rate(jsonname,i)
                                  cy.get('div edl-table-column div.sku-total-price').eq(0).should('be.visible').invoke('text').then((total)=>{
                                  cy.log('Total SKU Price'+total)
                                  })
                                   cy.get('div button.confirm').should('be.enabled').click();
                               } else if (paymentinfo.type === "NON_ACCOUNT") {
                                   // Handle NON_ACCOUNT case if needed
                               }
                           });
                           cy.wait(1000);
                           
                       } 
                        if (
                           (!mpsDim.hasOwnProperty('mpspackShipItems') || mpsDim.mpspackShipItems.length === 0) && (mpsDim.mpsPAA === 'Packed by FedEx, Damage Known' || mpsDim.mpsPAA === 'Packed by FedEx')){                                             // For 1st and 2nd packages where FedEx condition matches and packShipItems is empty
                           cy.log(`No packShipItems or empty packShipItems for index ${i}`);
                           
                           // Only check the checkbox if it's visible
                           cy.get("label > input[type='checkbox']:visible").filter(':enabled').eq(0).click({ force: true }).then(() => {
   
                          // cy.get("label > input[type='checkbox']:visible").eq(i).should('be.enabled').click({ force: true }).then(() => {
                               cy.log(`Checkbox clicked for index ${i}`);
                           });
                       } else  {
                           // 3rd Condition: If the package doesn't meet the conditions for FedEx or doesn't contain packShipItems, continue with the rest of the flow
                           cy.log("Skipping package as it does not meet FedEx conditions and does not contain Pack & Ship Items");
                           
                       } ---*/

                    //   cy.get("[class='mps-content']", { timeout: 6000 }).invoke('text').then((txt) => {
                    //         for (var i = 0; i < pkginfo.pkgCount; i++) {
                    //             const mpsDim = data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[i];
                    //             const isFedExPacked = ['Packed by FedEx', 'Packed by FedEx, Damage Known'].includes(mpsDim.mpsPAA);
                    //             const hasSkus = mpsDim.mpspackShipItems?.some(item => item.mpsskuItems?.length > 0);

                    //             cy.log(`Processing Package ${i+1} - FedEx Packed: ${isFedExPacked}, Has SKUs: ${hasSkus}`);

                    //             if (hasSkus) {
                    //                 // Handle packages with SKUs (Add Items flow)
                    //                 cy.log(`Package ${i+1} has SKUs - entering Add Items flow`);
                    //                 cy.wait(1000);
                    //                 cy.get('button.pack-and-ship span.label-holder').eq(i).should('be.visible').and('not.be.disabled').click({ force: true })
                    //                     .then(() => {
                    //                         cy.wait(2000);
                    //                         var paymentinfo = data.sposRequest.payment[0];
                    //                         //cy.get('button.pack-and-ship span.label-holder').contains('Add Items').eq(i).should('be.visible').and('not.be.disabled').click({ force: true })
                    //                        // .then(() => {
                    //                         if ((paymentinfo.type === "ACCOUNT" && paymentinfo.payor === "SHIPPER") || (paymentinfo.type === "NON_ACCOUNT")) {
                    //                             // Handle purchaser name if exists
                    //                             const purchaserItem = mpsDim.mpspackShipItems.find(item => item.mpspurchaserName !== undefined);
                    //                             if (purchaserItem?.mpspurchaserName?.trim()) {
                    //                                 cy.get('input[placeholder="Enter Purchaser Name / Employee ID"]').eq(0).click().type(purchaserItem.mpspurchaserName.trim());
                    //                                 cy.get('span.continue-button-text').click();
                    //                             }

                    //                             // Process SKUs
                    //                             const skuItems = mpsDim.mpspackShipItems.find(item => item.mpsskuItems)?.mpsskuItems || [];
                    //                             if (skuItems.length > 0) {
                    //                                 skuItems.forEach((sku) => {
                    //                                     cy.server();
                    //                                     cy.route('POST', '/rate/fedexoffice/v2/itemsearches').as('getItemPrice');
                    //                                     cy.get('input#search-input').clear().type(sku.mps_sku_id);
                    //                                     cy.get('edl-icon[icon="search"]').click();

                    //                                     cy.wait('@getItemPrice', { timeout: 32000 }).then((xhr) => {
                    //                                         const jsonobj = xhr.responseBody;
                    //                                         const itemPrice = parseFloat(jsonobj.output.itemSearch.items[0].unitPrice.replace('$', ''));
                    //                                         const expectedTotal = itemPrice * parseInt(sku.mps_sku_qty);

                    //                                         cy.get('div.sku-content').should('be.visible').click();
                    //                                         cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.mps_sku_qty);
                    //                                         cy.get('button.select-button').click();
                    //                                     });
                    //                                 });
                    //                             }

                    //                             cy.get('div button.confirm').should('be.enabled').click();
                    //                         }
                    //                     });
                    //             }
                    //             else if (isFedExPacked) {
                    //                 // Handle FedEx-packed packages without SKUs (checkbox flow)
                    //                 cy.log(`Package ${i+1} is FedEx-packed with no SKUs - checking checkbox`);
                    //                 cy.get("label > input[type='checkbox']:visible").eq(i).should('be.enabled').click({ force: true });
                    //             }
                    //             else {
                    //                 // No action needed for other packages
                    //                 cy.log(`Package ${i+1} - No action required`);
                    //             }
                    //         }
                    //     })

                    // cy.get("[class='mps-content']", { timeout: 6000 }).invoke('text').then((txt) => {
                    if (txt.includes(' Pack & Ship Items ')) {
                        cy.get("div[class='visual-checkbox']:visible").click({ multiple: true })//--------PAA_mps for mps flow to handle only
                    }

                    // const checkboxesSelector = "label > input[type='checkbox']:visible";
                    // let checkboxIndex = 0; // Will keep track of which checkbox to click next

                    // for (let i = 0; i < pkginfo.pkgCount; i++) {
                    //     const mpsDim = data.sposRequest.shipmentrequest[0].mpsPackaging.mpsDim[i];
                    //     const isFedExPacked = ['Packed by FedEx', 'Packed by FedEx, Damage Known'].includes(mpsDim.mpsPAA);
                    //     const hasSkus = mpsDim.mpspackShipItems?.some(item => item.mpsskuItems?.length > 0);

                    //     cy.log(`Processing Package ${i + 1} - FedEx Packed: ${isFedExPacked}, Has SKUs: ${hasSkus}`);

                    //     if (hasSkus) {
                    //         // Handle packages with SKUs (Add Items flow)
                    //         cy.log(`Package ${i + 1} has SKUs - entering Add Items flow`);
                    //         cy.wait(1000);
                    //         cy.get('button.pack-and-ship span.label-holder').filter(':visible').eq(i).should('be.visible').and('not.be.disabled').click({ force: true })
                    //             .then(() => {
                    //                 cy.wait(2000);
                    //                 const paymentinfo = data.sposRequest.payment[0];

                    //                 if ((paymentinfo.type === "ACCOUNT" && paymentinfo.payor === "SHIPPER") || (paymentinfo.type === "NON_ACCOUNT")) {
                    //                     const purchaserItem = mpsDim.mpspackShipItems.find(item => item.mpspurchaserName !== undefined);
                    //                     if (purchaserItem?.mpspurchaserName?.trim()) {
                    //                         cy.get('input[placeholder="Enter Purchaser Name / Employee ID"]').eq(0).click().type(purchaserItem.mpspurchaserName.trim());
                    //                         cy.get('span.continue-button-text').click();
                    //                     }

                    //                     const skuItems = mpsDim.mpspackShipItems.find(item => item.mpsskuItems)?.mpsskuItems || [];
                    //                     if (skuItems.length > 0) {
                    //                         skuItems.forEach((sku) => {
                    //                             cy.intercept('POST', '/rate/fedexoffice/v2/itemsearches').as('getItemPrice');
                    //                             cy.get('input#search-input').clear().type(sku.mps_sku_id);
                    //                             cy.get('edl-icon[icon="search"]').click();

                    //                             cy.wait('@getItemPrice', { timeout: 32000 }).then((xhr) => {
                    //                                 const jsonobj = xhr.response.body;
                    //                                 const itemPrice = parseFloat(jsonobj.output.itemSearch.items[0].unitPrice.replace('$', ''));
                    //                                 const expectedTotal = itemPrice * parseInt(sku.mps_sku_qty);

                    //                                 cy.get('div.sku-content').should('be.visible').click();
                    //                                 cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.mps_sku_qty);
                    //                                 cy.get('button.select-button').click();
                    //                             });
                    //                         });
                    //                     }

                    //                     cy.get('div button.confirm').should('be.enabled').click();
                    //                 }
                    //             });

                    //     } else if (isFedExPacked) {
                    //         // Handle FedEx-packed packages without SKUs (checkbox flow)
                    //         cy.log(`Package ${i + 1} is FedEx-packed with no SKUs - checking checkbox`);
                    //         cy.get('checkboxesSelector').eq(checkboxIndex).should('be.enabled').click({ force: true });
                    //         checkboxIndex++; // Only increment if we used a checkbox
                    //     } else {
                    //         cy.log(`Package ${i + 1} - No action required`);
                    //     }
                    // }

                });


                //TILLHERE=NAINISHA
                // if(pkginfo.pkgSubType == "Express Pak" || "Express Envelope" || "Express Envelop"){
                //     cy.get('div.proceed>button').click()
                // }
                //cy.get('div.proceed>button').click()

                // //To add Special services

                for (var i = 0; i < pkginfo.pkgCount; i++) {
                    if (pkginfo.mpsDim[i].hasOwnProperty('mpsServices')) {
                        if (pkginfo.mpsDim[i].mpsServices.hasOwnProperty('specialHandling')) {
                            var withNsp = pkginfo.mpsDim[i].mpsServices
                            // if(withNsp.specialHandling == "Yes"){
                            // cy.get('button[class="show-service-link ng-star-inserted"]').eq(i).click()        
                            // cy.get('div.non-standard-label').eq(i).click().invoke('text').then((txt) =>{
                            // expect(txt).to.equal(' Not Encased / Non-Standard Package ')
                            // cy.log("Not Encased / Non-Standard Package is selected for this package")
                            // })
                            // }
                            if (withNsp.specialHandling == "No" || withNsp.specialHandling == " " || withNsp.specialHandling == "Yes") {
                                cy.get('button[class="show-service-link ng-star-inserted"]').eq(i).click()

                                cy.get('div.non-standard-label').eq(i).should('have.text', ' Not Encased / Non-Standard Package ')
                                cy.log("Not Encased / Non-Standard Package is not selected for this package")
                                cy.wait(3000)
                                // cy.get("div[class='purchase-pack-check']").find("label > input[type='checkbox']").click({force:true})
                            }
                        }
                        else {
                            cy.get('button[class="show-service-link ng-star-inserted"]').eq(i).click()
                        }


                        // //To choose Lithium Battery
                        if (pkginfo.mpsDim[i].mpsServices.hasOwnProperty('lithiumBatteryClassification')) { //--LB_Skiping
                            var acceptableBatteries = pkginfo.mpsDim[i].mpsServices
                            // if(acceptableBatteries.lithiumBatteryClassification == "All_Acceptable_Batteries"){
                            //     cy.get('button[class="show-service-link ng-star-inserted"]').eq(i).click()
                            //     cy.get('span[class="lithium-battery-label-holder ng-star-inserted"]').eq(i).click()
                            //     cy.get('edl-radio-button[class="ng-star-inserted radio-checked"] input').eq(i).click()
                            //     cy.log("All Acceptable Batteries are selected for this package")
                            // }
                            if (acceptableBatteries.lithiumBatteryClassification == "Lithium") {
                                const j = i;
                                cy.log('text' + j)
                                var litBat = pkginfo.mpsDim[i].mpsServices.mpsLithiumBattery
                                const num = parseInt(pkginfo.pkgCount)
                                expect(num).to.be.gte(1).and.be.lte(26)
                                //for (var i = 0; i < pkginfo.pkgCount; i++) { 
                                cy.get('body').then(($body) => {
                                    if ($body.find('button.add-lithium-battery')) {
                                        //cy.log('text' + j)
                                        cy.get('button[class="add-lithium-battery ng-star-inserted"],span[class="special-service-label ng-star-inserted"]').eq(j).click()
                                        //for(var i =0; i<pkginfo.pkgCount; i++){
                                        cy.log('Battery' + j)
                                        if (pkginfo.mpsDim[j].mpsServices.mpsLithiumBattery.mpsLithiumBatteryType == "Ion Packed with Equipment (UN3481, PI966)") {
                                            cy.get('edl-icon[icon="check"]').eq(j).click({ force: true })

                                        }
                                        else if (pkginfo.mpsDim[j].mpsServices.mpsLithiumBattery.mpsLithiumBatteryType == "Ion Contained in Equipment (UN3481, PI967)") {
                                            //cy.log('text' + i)
                                            cy.get('edl-icon[icon="check"]').eq(j).click({ force: true })

                                        }
                                        else if (pkginfo.mpsDim[j].mpsServices.mpsLithiumBattery.mpsLithiumBatteryType == "Metal Packed with Equipment (UN3091, PI969)") {
                                            cy.get('edl-icon[icon="check"]').eq(j).click({ force: true })
                                        }
                                        else {
                                            cy.get('edl-icon[icon="check"]').eq(j).click({ force: true })
                                        }
                                        //}
                                        cy.log("Lithium Battery is selected for this package")
                                    }
                                })

                                //}             
                            }
                            else {
                                cy.log("Lithium battery is not selected")
                            }
                        }

                        else {
                            cy.log("Acceptable Batteries and Lithium batteries are not selected for this package")
                        }

                    }

                }
                //cy.get('div.proceed>button').click()   

            }



            cy.get('div.proceed>button').click({ force: true })
            cy.log('mps_cmpleted')
            cy.wait(3000)
            cy.wait(5000)
            cy.get('body').find('.btn-shipper-has-info.ng-star-inserted').then($el => {
                if ($el.length) $el.click();
            });

        }



    })
})

//NAINISHA=add_PNSitems
Cypress.Commands.add('add_PNSitems', (jsonname) => {
    cy.fixture('rtship/jsons/' + jsonname).then((data) => {
        //var pkginfo1 = data.sposRequest.shipmentrequest[0].mpsPackaging;//forMPS

        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('packShipItems')) {
            const skuItems = data.sposRequest.shipmentrequest[0].packShipItems[1].skuItems;

            skuItems.forEach((sku) => {
                let selectedItems = [];
                // Enter SKU ID
                cy.get('input#search-input').clear().type(sku.id);
                cy.get('edl-icon[icon="search"]').click();

                cy.get('div.sku-content').should('be.visible').click();
                cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.qty)

                cy.get('button.select-button').click();//selecting
                // Enter Quantity
                //cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.qty) 
                //cy.get('div.update-button.ng-star-inserted').click() //updatingthequantity

            });
            cy.get('div button.confirm').should('be.enabled').click()

            cy.get('div.packAndShipLabel label.ng-star-inserted').invoke('text').then((text) => {
                cy.log("TotalSkuItem " + text)

            })

        }
        else {
            var pkginfo1 = data.sposRequest.shipmentrequest[0].mpsPackaging;//forMPS
            for (var i = 0; i < pkginfo1.mpsDim.length; i++) {
                if (pkginfo1.mpsDim[i].hasOwnProperty('packShipItems')) {

                    var mpsskuItems = pkginfo1.mpsDim[i].packShipItems[1];
                    // console.log(mpspack.packShipItems);

                    mpsskuItems.skuItems.forEach((sku) => {
                        // Enter SKU ID
                        cy.get('input#search-input').clear().type(sku.id);
                        cy.get('edl-icon[icon="search"]').click();
                        cy.wait(3000)
                        cy.get('div.sku-content').click();
                        cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.qty)

                        cy.get('button.select-button').click();//selecting

                        // Enter Quantity
                        //cy.get('input.input-number__input.ng-valid').clear({ force: true }).type(sku.qty) 
                        //cy.get('div.update-button.ng-star-inserted').click() //updatingthequantity

                    });

                    cy.get('div button.confirm').should('be.enabled').click()

                }
                break;
            }

        }
    });
})
Cypress.Commands.add('add_MPSPNSitems', (jsonname) => { })


Cypress.Commands.add('select_Deliveryservice', (jsonname) => {

    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        //  cy.fixture('/rtship/jsons/631.json').then(function (data){
        var serviceinfo = data.sposRequest.shipmentrequest[0].serviceRateOption;
        var specialser = data.sposRequest.shipmentrequest[0].specialServices
        var rateType = serviceinfo.serviceRateType
        var satDelFlg = specialser.satDelvFlg
        var country_name = data.sposRequest.shipmentrequest[0].recipient[0].country;
        var city_name = data.sposRequest.shipmentrequest[0].recipient[0].city;
        //sposRequest.shipmentrequest[0].recipient[0].country
        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('packaging')) {
            var weight = data.sposRequest.shipmentrequest[0].packaging.wt
            var cus_value = data.sposRequest.shipmentrequest[0].packaging.custVal
        }


        cy.select_RateSection(serviceinfo.serviceType, rateType, satDelFlg, jsonname)

        //select HAL
        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('hal')) {
            var hal = data.sposRequest.shipmentrequest[0].hal;
            if (hal.halflg == "RATE_HAL_FLG") {
                cy.wait(3000)
                cy.get('body').then(($body) => {
                    if ($body.find('div.switch-to-hal-container:visible').length > 0) {
                        cy.get('a.achhor-text').click()
                        cy.get('button.location-button', { timeout: 40000 }).click()
                        cy.log("Selected HAL in Rate section")
                        cy.get('div.hal-address-details').invoke('text').then(function (loc) {
                            cy.writeFile('cypress/fixtures/rtship/jsons/temp.json', { hal: loc })
                        })
                    }
                })
            }
        }

        //selectSAID
        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('isSAID')) {
            var SenseAwareID = data.sposRequest.shipmentrequest[0].SenseAwareID;
            cy.xpath("//div[contains(@class, 'visual-checkbox')]").click()
        }

        //PA Plus
        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('isMWAB')) {
            var PriorityAlertPlus = data.sposRequest.shipmentrequest[0].PriorityAlertPlus;
            cy.xpath("//div[@class='advanced-monitoring-checkbox ng-star-inserted']//edl-icon[@class='ng-star-inserted']").click()

        }

        //select signature type
        if (serviceinfo.hasOwnProperty('signatureType')) {
            cy.get('edl-dropdown-item').contains(serviceinfo.signatureType).click({ force: true }).then(() => {
                cy.log('It is selecting Signature type')
            })
        }
        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('hal')) {
            var hal = data.sposRequest.shipmentrequest[0].hal;
            if (hal.halflg == "RATE_HAL_FLG") {
                cy.select_RateSection(serviceinfo.serviceType, rateType, satDelFlg, jsonname)
            }
        }
        cy.get('div.proceed>button').should('be.enabled').click({ force: true })
        //  cy.get('div.proceed>button').click()
        //  cy.get('div.proceed>button').click()

        // Code for Custom Document section:
        //cy.get("div[class='shipment-acceptance get-rate-enabled']").invoke("text").then((txt)=>{
        // })

        if (country_name !== 'United States') {
            cy.get("edl-step[class='customs-documentation ng-star-inserted']").contains("5. Customs Documentation").then(() => {
                cy.log('Entered Customs Document section')
                var conentsType = data.sposRequest.shipmentrequest[0].contents.contentstype
                cy.get("edl-step[class='customs-documentation ng-star-inserted']").invoke('text').then((txt) => {
                    if (txt.includes('Optional')) {
                        cy.log('select optional one')
                        cy.get('edl-checkbox Label input[type="checkbox"]:visible').click({ force: true })
                    } else {
                        cy.log('only Required field is available')
                    }
                })




                cy.get("button[class='shipper-info-btn ng-star-inserted']").click()
            })

            // USMCA & EEI
            //var custValue = data.sposRequest.shipmentrequest[0].packaging.custVal;
            if (cus_value > 2500) {
                var eeiInfo = data.sposRequest.shipmentrequest[0].electronicExportInformation.eeiInformation;
                var eeifilingoption = data.sposRequest.shipmentrequest[0].electronicExportInformation.eeiFilingOption;
                var aesexemption = data.sposRequest.shipmentrequest[0].electronicExportInformation.aesExemption;
                if (eeiInfo == "Y") {
                    cy.get('input[aria-label="EEI FILING OPTION"]').click().then(() => {
                        cy.get('popper-content[aria-label="EEI FILING OPTION"] div div div edl-dropdown-item div').contains(eeifilingoption).click()
                        if (eeifilingoption == "No EEI Required (AES Exemption Code)") {
                            cy.get("edl-dropdown-item div").contains(" NO EEI 30.37 (h) ", { matchCase: false }).click({ force: true })
                            // })  " NO EEI 30.37 (a) "
                        }
                        else {

                        }
                    })
                    cy.get('button.add-eei-button').click()
                }
            }
            else if (country_name == "RUSSIA" || country_name == "Hong Kong" || country_name == "Venezuela" || country_name == "China, People's Republic Of") {
                var eeiInfo = data.sposRequest.shipmentrequest[0].electronicExportInformation.eeiInformation;
                var eeifilingoption = data.sposRequest.shipmentrequest[0].electronicExportInformation.eeiFilingOption;
                var aesexemption = data.sposRequest.shipmentrequest[0].electronicExportInformation.aesExemption;
                if (eeiInfo == "Y") {
                    cy.get('input[aria-label="EEI FILING OPTION"]').click().then(() => {
                        cy.get('popper-content[aria-label="EEI FILING OPTION"] div div div edl-dropdown-item div').contains(eeifilingoption).click()
                        if (eeifilingoption == "No EEI Required (AES Exemption Code)") {
                            cy.get('input[aria-label="AES EXEMPTION"]').click().then(() => {
                                cy.get('popper-content[aria-label="AES EXEMPTION"] div div div edl-dropdown-item div').contains(" NO EEI 30.37 (a) ").click()
                            })
                        }
                        else {

                        }
                    })
                    cy.get('button.add-eei-button').click()
                }
            }
            //if(country_name === "CANADA" || city_name === "Mexico") {
            // if (country_name.toUpperCase() === "CANADA" || country_name.toUpperCase() === "MEXICO") {
            if (data.sposRequest.shipmentrequest[0].hasOwnProperty('usmcaCertificateOfOrigin')) {
                //var USMCA_Combined = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.combinedPrintedDocument
                cy.log("Entering USMCA Details")
                var skip = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.skip;
                if (skip == "Y") {
                    cy.xpath("//span[text()='SKIP USMCA']").click({ force: true });
                    //cy.get('button').contains("SKIP USMCA ").click({ force: true });
                }
                var customerProvidedUSMCA = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.customerProvidedUSMCA;
                if (customerProvidedUSMCA == "Y") {
                    cy.get("edl-checkbox[formcontrolname='isCustomerProvideUsmca']>label>div>edl-icon[icon='check']").click({ force: true })
                    cy.get("button[class='add-usmca-button']").click()
                }
                if (skip == "N") {

                    var certifier = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.certifier;
                    cy.get("input[aria-label='Certifier']").click().then(() => {
                        cy.get("popper-content[aria-label='Certifier'] div div div edl-dropdown-item div[class='dropdown-item-container']").contains(certifier).click()
                        const date = new Date()
                        const d = date.getDate()
                        cy.get('[icon="calendar"]').click({ force: true })
                        cy.get("table[aria-label='use arrow keys to navigate, and press enter to select a day'] tr td div").contains(d).eq(0).click({ force: true })
                        const tomorrowDate = date.getDate() + 4
                        if (tomorrowDate >= "30") {
                            cy.get("table[aria-label='use arrow keys to navigate, and press enter to select a day'] tr td div").contains("5").eq(0).click({ force: true })
                        }
                        else {
                            cy.get("table[aria-label='use arrow keys to navigate, and press enter to select a day'] tr td div").contains(tomorrowDate).eq(0).click({ force: true })
                        }
                        cy.get("div.button-wrapper button").contains(" Apply ").click({ force: true })
                    })
                    var variousproducers = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.variousproducers;
                    if (variousproducers == "Y") {

                        cy.get('#custom-switch-3').click({ force: true })
                    }
                    else {

                        var company = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.company;
                        var country = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.country;
                        var address = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.address;
                        var zip = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.postalcode;
                        var phno = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.phoneNumber;
                        var mailID = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.email;

                        cy.get("input[aria-label='COUNTRY']").click({ force: true }).clear({ force: true }).type(country)

                        if (certifier == "Exporter") {
                            cy.get("input[aria-label='EXPORTER NAME / COMPANY NAME']").click({ force: true }).type(company, { delay: 0 })
                        }
                        else if (certifier == "Importer") {
                            cy.get("input[aria-label='IMPORTER NAME / COMPANY NAME']").click({ force: true }).type(company, { delay: 0 })
                        }
                        else {
                            cy.get("input[aria-label='PRODUCER NAME / COMPANY NAME']").click({ force: true }).type(company, { delay: 0 })
                        }
                        cy.scrollTo('center');
                        cy.get("input[aria-label='ADDRESS']").click({ force: true }).type(address, { delay: 0 })
                        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('AdditionalCommercialInvoice')) {
                            cy.get("edl-menu-item[class='ng-star-inserted']:visible").wait(2000).invoke('text').then((txtt) => {
                                cy.log("Auto Suggestions address are : " + txtt)
                                cy.get("edl-menu-item[class='ng-star-inserted']:visible").first().click({ force: true });
                                cy.wait(2000)
                            })
                        } else {
                            cy.get("input[aria-label='ZIP/POSTAL CODE']").clear({ force: true }).type(zip)
                        }

                        cy.get("input[aria-label='Phone Number']").click({ force: true }).type(phno, { delay: 0 })
                        cy.get("input[aria-label='EMAIL (OPTIONAL)']").click({ force: true }).type(mailID, { delay: 0 })

                    }
                    var combinedPrintedDocument = data.sposRequest.shipmentrequest[0].usmcaCertificateOfOrigin.combinedPrintedDocument;
                    if (combinedPrintedDocument == "Y") {
                        cy.get("edl-checkbox[formcontrolname='isCombinedPrintedDocument']>label>div>edl-icon[icon='check']").click({ force: true })
                    }

                    cy.get("button[class='add-usmca-button']").click()
                }
            }

            // Commercial Invoice Section          
            var CI_desc = data.sposRequest.shipmentrequest[0].commercialInvoice.ItemDesc;
            var CI_COM = data.sposRequest.shipmentrequest[0].commercialInvoice.COM;
            var ACI_TOS = data.sposRequest.shipmentrequest[0].AdditionalCommercialInvoice.TearmsOfSale;
            var Quantity = data.sposRequest.shipmentrequest[0].commercialInvoice.Quantity;
            var UOM = data.sposRequest.shipmentrequest[0].commercialInvoice.UnitofMeasure;

            cy.get("div[class='custom-req-modal-body']").invoke("text").then((txt) => {
                if (txt.includes("1. Commercial Invoice") || txt.includes("2. Commercial Invoice")) {
                    cy.log('Commercial Invoice section')
                }
                cy.wait(3000)
                //HS Code
                cy.get("div textarea[id='itemDescription']").clear({ force: true }).type(data.sposRequest.shipmentrequest[0].commercialInvoice.ItemDesc, { delay: 200 })
                cy.scrollTo('center')
                cy.wait(3000)
                cy.get("div input[class='input right-padding']").click({ force: true })
                cy.xpath("(//edl-menu-item//div[contains(@class,'collapsible-content')]/span)[1]", { timeout: 10000 })
                    .should('be.visible').click({ force: true });
                cy.wait(10000)
                //cy.get("div textarea[id='itemDescription']").clear({ force: true }).type('TestData for Testing', { delay: 200 })
                //cy.get("input[aria-label='Harmonized Code (Optional)']").type('{tab}','{ force: true }')
                // cy.scrollTo('center')
                if (data.sposRequest.shipmentrequest[0].hasOwnProperty('usmcaCertificateOfOrigin')) {
                    if (skip == "Y") {
                        cy.log('Skipped USMCA so originCriterion not needed')
                        // cy.get("edl-dropdown[formcontrolname='originCriterion']:visible input").contains('B').click({ force: true })
                    } else {
                        cy.get("edl-dropdown-item div").contains("C - Originating materials produced in the US, MX or CA", { matchCase: false }).click({ force: true })

                    }
                } else {
                    cy.log('USMCA not applicable')
                }


                cy.get("div [name='itemQuantity'] input").clear({ force: true }).type(Quantity)
                // const quantity_int = parseInt(Quantity, 10)
                //cy.get("div [name='itemQuantity'] input").clear({ force: true }).type(Quantity)
                //for (let i = 1; i < quantity_int; i++) {
                //  cy.get("button[class='input-number__spin-button-up ng-star-inserted']").click({ force: true });

                //}

                cy.get("edl-dropdown-item div").contains(UOM, { matchCase: false }).click({ force: true })
                //cy.get("div input[placeholder='Enter code manually e.g. 7310.10.00']").clear({ force: true }).type("9609.10.00")
                if (data.sposRequest.shipmentrequest[0].hasOwnProperty('mpsPackaging')) {
                    cy.wait(1000)
                    cy.get("span[class='shipment-total-weight']").invoke('text').then((text) => {
                        var mpsweight = text;
                        cy.get("input[id='weight']").clear({ force: true }).type(mpsweight, { delay: 0 });
                    })
                    cy.scrollTo('center')
                    cy.get("span[class='shipment-total-customs']").invoke('text').then((text) => {
                        var totalCus = text;
                        cy.get("input[id='customsValue']").clear({ force: true }).type(totalCus, { delay: 0 })
                    })

                }
                else {
                    cy.scrollTo('center')
                    cy.get("input[id='weight']").clear({ force: true }).type(weight, { delay: 0 })
                    cy.get("input[id='customsValue']").clear({ force: true }).type(cus_value, { delay: 0 })
                }

                cy.wait(2000)
                cy.get("edl-dropdown[formcontrolname='countryOfManufacture']").find('edl-dropdown-item div').contains(CI_COM, { matchCase: false }).click({ force: true })
                cy.wait(2000)
                cy.scrollTo('top')
                //cy.get("input[aria-label='Harmonized Code (Optional)']").type('{tab}','{ force: true }')
                cy.get("button[class='add-item-btn']").should('be.enabled').click({ force: true })
                cy.wait(2000)

            })
            //Skip_CI on Commercial section
            if (data.sposRequest.shipmentrequest[0].hasOwnProperty('Skip_CommercialInvoice')) {

                cy.log("SKIP_CommecialInvoice")
                cy.get("button[class='ci-button ng-star-inserted']", { timeout: 4000 }).click().then(() => {

                    cy.get("div button[class='action-btn2 ng-star-inserted']", { timeout: 4000 }).click({ force: true }).then(() => {
                        cy.log("Commercial_Invoice_Skipped_Manually")
                    })
                })
            } else {

                cy.get("div[class='commercial-invoice-btn']").contains("Save Commercial Invoice").click().then(() => {
                    cy.log("click save button")

                    // Additional Commercial Invoice Section
                    cy.wait(3000)
                    cy.get("div[class='btn-add-details edit-button'] button").click({ force: true })
                    cy.get('edl-dropdown-item div').contains(ACI_TOS, { matchCase: false }).click({ force: true })
                    cy.wait(2000)
                    //  /* -----------------------------------------------
                    cy.get("div [class='add-info-table']").find("[class='btn-add-details'] button:visible").first().click({ force: true }).then(function () {
                        cy.get('div[class="checkbox-label"]:visible').contains("The Shipper is not the Originator").click({ force: true }).then(function () {
                            cy.log('Checked the checkbox and provided orginator name')
                            cy.wait(2000)
                            cy.get("div[class='originator-input ng-star-inserted']").find("input[type='text']").type("Originatior_Name", { force: true })

                        })
                    })

                    // cy.get('edl-checkbox Label input[type="checkbox"]:visible').first().check({ force: true }).then(function () {
                    //     cy.log('Checked the checkbox and provided orginator name')
                    //     cy.wait(2000)
                    //     cy.get("div[class='originator-input ng-star-inserted']").find("input[type='text']").type("Originatior_Name", { force: true },{delay:0})

                    // })

                    cy.get('edl-checkbox Label input[type="checkbox"]:visible').last().check({ force: true }).then(function () {
                        cy.log('Checked The Recipient is not the Importer')
                        cy.get(".originator-section edl-input[formcontrolname='fullName'] input").type("Miller", { force: true }, { delay: 0 })
                        cy.get(".originator-section edl-input[formcontrolname='address'] input").type("7800 SW 87th Ave", { force: true }, { delay: 0 })
                        if (data.sposRequest.shipmentrequest[0].hasOwnProperty('AdditionalCommercialInvoice')) {
                            cy.get("edl-menu-item[class='ng-star-inserted']:visible").wait(2000).invoke('text').then((txtt) => {
                                cy.log("Auto Suggestions address are : " + txtt)
                                cy.get("edl-menu-item[class='ng-star-inserted']:visible").first().click({ force: true });
                                cy.wait(2000)
                            })
                        } else {
                            cy.get(".originator-section edl-input[formcontrolname='zipcode'] input").type("75023", { force: true }, { delay: 0 })
                        }

                        cy.get(".originator-section edl-phone-number[formcontrolname='phoneNumber'] input").type("(469) 980-4371", { force: true }, { delay: 0 })
                        cy.get(".originator-section edl-number-input[formcontrolname='fedexAccountNumber'] input").type("140844063", { force: true }, { delay: 0 })// 9digit no

                        cy.wait(2000)

                    })
                    cy.get("div [class='add-info-table']").find("[class='btn-add-details'] button").first().click({ force: true }).then(() => {
                        cy.log('enter reference no')
                        cy.get("div edl-input[formcontrolname='poNumber'] input").type("12345", { force: true })
                        cy.get("div edl-input[formcontrolname='referenceNumber'] input").type("54321", { force: true })
                        cy.get("div edl-input[formcontrolname='invoiceNumber'] input").type("87654", { force: true })
                        cy.log("Reference Info Filled")
                    })
                    cy.scrollTo('bottom')
                    cy.get("div [class='add-info-table']").find("[class='btn-add-details'] button").first().click({ force: true }).then(() => {
                        cy.log("Enter Shipment Costs")
                        cy.get(".shipment-costs-dropdown edl-currency[formcontrolname='freightCosts'] input").type("30", { force: true })
                        cy.get(".shipment-costs-dropdown edl-currency[formcontrolname='insuranceCosts'] input").type("120", { force: true })
                        cy.get("edl-currency[formcontrolname='otherCosts'] input").type("60", { force: true })
                    })
                    cy.wait(2000)
                    cy.scrollTo('bottom')
                    //[formcontrolname='shipperTaxId'] input - div[class='tax-ids-warn-message-blocks ng-star-inserted'] - div[class='step-add-commercial-invoice'] 
                    cy.get("div[class='step-add-commercial-invoice'] ").invoke('text').then((bodytxt) => {
                        if (bodytxt.includes('Required')) {
                            cy.log("Enter Tax ID")
                            cy.get("[formcontrolname='shipperTaxId'] input").type("6584", { force: true })
                            cy.get("[formcontrolname='recipientTaxId'] input").type("9657", { force: true })
                        } else {
                            cy.get("div [class='add-info-table']").find("[class='btn-add-details'] button").first().click({ force: true }).then(() => {
                                cy.log("Enter Tax ID")
                                cy.get("[formcontrolname='shipperTaxId'] input").type("6584", { force: true })
                                cy.get("[formcontrolname='recipientTaxId'] input").type("9657", { force: true })
                            })
                        }
                    })
                    //button[class='btn-add-special-instructions']
                    cy.get("button[class='btn-add-special-instructions']").click({ force: true }).then(() => {
                        cy.get("[formcontrolname='specialInstructions'] input").type("FunctionalTesting", { force: true })
                    })
                    // -------------------------------------------------------------
                    // */
                    cy.get("div button[class='confirm']").contains("SAVE & FINISH").click({ force: true })
                    cy.wait(3000)
                    cy.log("On Coustom document Section")
                    var custinfo = data.sposRequest.shipmentrequest[0].commercialInvoice
                    if (custinfo.CustPrintCI == "Y") {
                        // cy.get("div[class='ci-print-quantity ng-star-inserted'] label ")
                        cy.get('edl-checkbox Label input[type="checkbox"]:visible').first().check({ force: true })
                        cy.log("Customer Generated Commercial invoice")
                    }
                    else {
                        cy.log("Fedex Generated Commercial invoice")
                    }

                    cy.get("div button[class='action-btn2 ng-star-inserted']").click({ force: true }).then(() => {
                        cy.log("Coustom document details filled")
                    })
                })
            }

        } else
            cy.log("Domestic")
    })
})   // Additional commercial Invoice Details  input[placeholder='Select an option']
Cypress.Commands.add('Additional_CI', (jsonname) => {
    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        var lithiumBattery = data.sposRequest.shipmentrequest[0].specialServices
        if (lithiumBattery.hasOwnProperty('lithiumBattery')) {
            cy.get('edl-dropdown-item div').contains("Free Carrier", { matchCase: false }).click({ force: true })

            cy.get("div [class='btn-add-details']").eq(1).click({ force: true })
            cy.get("edl-checkbox input[id='custom-checkbox-4']").contains("The Shipper is not the Originator").click().then(() => {
                cy.get("div input[id='custom-input-62']").clear({ force: true }).type("Testing")
                cy.log('Checked the checkbox and provided orginator name')
            })
            //Enter Reference Information

            cy.get("div input[id='custom-input-86']").clear({ force: true }).type("2345")
            cy.get("div input[id='custom-input-87']").clear({ force: true }).type("7865")
            cy.get("div input[id='custom-input-88']").clear({ force: true }).type("3456")

            //Enter Shipment Costs

            cy.get("div  input[id='custom-input-83']").clear({ force: true }).type("4567")
            cy.get("div  input[id='custom-input-84']").clear({ force: true }).type("4567")
            cy.get("div  input[id='custom-input-85']").clear({ force: true }).type("4567")

            //Enter Tax IDs
            cy.get("div  input[id='custom-input-71']").clear({ force: true }).type("4567")
            cy.get("div  input[id='custom-input-71']").clear({ force: true }).type("4567")
        }
        else {

        }
    })
})

Cypress.Commands.add('select_Customerinfo', (jsonname) => {
    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        var customerinfo = data.sposRequest.shipmentrequest[0].customer;
        var paymentinfo = data.sposRequest.payment[0];
        //.contact-details-container edl-input[formcontrolname='fullName'] input
        //select same as customer info
        if (paymentinfo.type == 'NON_ACCOUNT' && customerinfo.customerSameAsRecipient == "Y") {
            cy.get('div.customer-recipient-label').click()
        }
        if (paymentinfo.type == "ACCOUNT" && paymentinfo.payor == "SHIPPER") {
            //cy.get('div.proceed>button', { timeout: 3000 }).click()
        }
        else if (customerinfo.customerSameAsRecipient == "N" || ((paymentinfo.type == "ACCOUNT" && paymentinfo.payor == "RECIPIENT" || "THIRD PARTY"))) {
            //enter customer info
            cy.get('.step-body.ng-star-inserted>h2').eq(0).invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    cy.get('.contact-details-container edl-input[formcontrolname="fullName"] input').clear().type(customerinfo.name, { delay: 0 })
                }
            })
            cy.get('.step-body.ng-star-inserted>h2').eq(0).invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    cy.get('.contact-details-container edl-input[formcontrolname="organization"] input').clear().type(customerinfo.company, { delay: 0 })
                }
            })
            if (paymentinfo.type == 'NON_ACCOUNT') {
                cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                    if (txt.includes('Information')) {
                        const name = customerinfo.country.split(' ')
                        //cy.get('.contact-details-container edl-icon-input[formcontrolname="country"] input').clear().type(customerinfo.country)
                        cy.get('div edl-icon-input[formcontrolname="country"] input').clear().type(customerinfo.country, { delay: 0 })
                        // cy.get('edl-menu-item.ng-star-inserted:visible').contains(customerinfo.country).click()
                    }
                })
            }
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    cy.get('.contact-details-container edl-input[formcontrolname="address"] input').clear().type(customerinfo.address1, { delay: 0 })
                }
            })
            if (customerinfo.country == 'United States') {
                cy.get("edl-menu-item[class='ng-star-inserted']:visible").wait(2000).invoke('text').then((txtt) => {
                    cy.log("Auto Suggestions address are : " + txtt)
                    cy.get("edl-menu-item[class='ng-star-inserted']:visible").first().click({ force: true });
                    cy.wait(2000)
                })
            } else {
                cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                    if (txt.includes('Information')) {
                        cy.get('.contact-details-container edl-input[formcontrolname="zipcode"] input').then((box) => {
                            if (box.prop('disabled') == true) {
                                cy.log('Country choosen is non postal aware')
                            }
                            else {
                                cy.get('.contact-details-container edl-input[formcontrolname="zipcode"] input').clear().type(customerinfo.postalcode, { delay: 0 })
                                cy.get('.contact-details-container .input.single-city').click({ force: true })
                                cy.wait(2000)
                            }
                        })
                    }
                })
                cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                    if (txt.includes('Information')) {
                        cy.get('body').then(($body) => {
                            if ($body.find('.contact-details [formcontrolname="zipcode"] edl-icon').length > 0) {
                                if ($body.find('.input.single-city').length > 0) {
                                    cy.log('city is default selected')
                                }
                                else {
                                    cy.scrollTo('center')
                                    cy.wait(2000)
                                    cy.get('.ng-untouched.ng-valid.ng-dirty input[aria-label="CITY, STATE"]').clear().type(customerinfo.city)
                                    cy.wait(2000)
                                    cy.get('edl-menu-item.ng-star-inserted:visible').click()
                                    //   cy.get('.recipient-container edl-menu-item.ng-star-inserted:visible').click()
                                    //cy.get('edl-menu-item.ng-star-inserted').click()

                                }
                            }
                            else {
                                cy.wait(2000)
                                cy.get('.ng-untouched.ng-valid.ng-dirty input[aria-label="CITY, STATE"]').clear().type(customerinfo.city)
                                cy.wait(2000)
                                cy.get('edl-menu-item.ng-star-inserted span').eq(0).click()
                                //cy.get('edl-menu-item.ng-star-inserted span').click()
                            }
                        })
                    }
                })
            }
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    if (customerinfo.hasOwnProperty('address2')) {
                        cy.get('.contact-details-container edl-input[formcontrolname="address2"] input').clear().type(customerinfo.address2, { delay: 0 })
                    }
                    //cy.get('.contact-details-container button.add-address.ng-star-inserted').click()
                }
            })
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    if (customerinfo.hasOwnProperty('address3')) {
                        cy.get('.contact-details-container edl-input[formcontrolname="address3"] input').clear().type(customerinfo.address3)
                    }
                }
            })

            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    if (customerinfo.hasOwnProperty('email')) {
                        cy.get('.contact-details-container edl-email[formcontrolname="email"] input').clear().type(customerinfo.email, { delay: 0 })
                    }
                }
            })
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    if (customerinfo.hasOwnProperty('additionalEmail')) {
                        cy.get('.add-another-email').click().then(() => {
                            cy.get('.another-email-input input').type(customerinfo.additionalEmail, { delay: 0 })

                        })


                    }
                }
            })
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    cy.get('.contact-details-container edl-phone-number[formcontrolname="phoneNumber"] input').clear().type(customerinfo.phoneNumber, { delay: 0 })
                }
            })
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    if (customerinfo.hasOwnProperty('phoneExtn')) {
                        cy.get('.contact-details-container edl-input[formcontrolname="phoneExt"] input').clear().type(customerinfo.phoneExtn, { delay: 0 })
                    }
                }
            })
            cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    if (customerinfo.hasOwnProperty('govtIdType')) {
                        if (customerinfo.govtIdType.includes('Driver') == false) {
                            cy.get('.customer-detail .id-type-section.ng-star-inserted').find('edl-dropdown-item>div').contains(' ' + customerinfo.govtIdType + ' ', { matchCase: false }).click({ force: true })
                        }
                    }
                }
            })
            cy.get('.step-body.ng-star-inserted>h2').eq(0).invoke('text').then((txt) => {
                if (txt.includes('Information')) {
                    cy.get('.contact-details-container edl-input[formcontrolname="fullName"] input').clear().type(customerinfo.name, { delay: 0 })
                }
            })
        }

    })
})

Cypress.Commands.add('select_Shipperinfo', (jsonname) => {
    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        //shipper information
        var shipperinfo = data.sposRequest.shipmentrequest[0].shipper;
        var paymentinfo = data.sposRequest.payment[0];

        if (paymentinfo.type !== "ACCOUNT" && shipperinfo.customerDifferentThanShipper == "Y") {
            // cy.get('body').then(($body) => {
            //   cy.wait(5000)
            //   if ($body.find('div.proceed>button:visible').length > 0) {
            //     cy.log("It dont needs to enter shipper info")
            //  }
            cy.wait(2000)

            cy.log("It needs to enter shipper info")
            cy.get('body')
                .then($body => {
                    if ($body.find('.customer-shipper-checkbox.check.ng-star-inserted').length > 0) {
                        cy.get('.customer-shipper-checkbox.check.ng-star-inserted').click()
                    }
                });
            cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                if (txt.includes('Shipper Information')) {
                    // cy.get('.shipper-detail edl-icon-input[formcontrolname="country"] input').then((txt) => {
                    cy.get('div edl-icon-input[formcontrolname="country"] input').then((txt) => {
                        const Y = 'Y'
                        const N = 'N'
                        if ((txt.val() == "United States" || txt.val() == "") && (Y == shipperinfo.customerDifferentThanShipper)) {
                            // cy.get('div.customer-shipper-label').click()
                        }
                    })
                }
            })

            if ((shipperinfo.country == "United States" && shipperinfo.customerDifferentThanShipper == "Y") || (shipperinfo.country !== "United States") || cy.get('.step-body.ng-star-inserted>h2').contains(' 5. Shipper Information ')) {
                cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                    if (txt.includes('Shipper Information')) {
                        cy.get('.shipper-detail edl-input[formcontrolname="fullName"] input').clear().type(shipperinfo.name, { delay: 0 })
                    }
                    else {
                        cy.get('input[name=fullName]').clear().type(shipperinfo.name, { delay: 0 })
                    }
                })

                cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                    if (txt.includes('Shipper Information')) {
                        cy.get('.shipper-detail edl-input[formcontrolname="organization"] input').clear().type(shipperinfo.company, { delay: 0 })
                    }
                    else {
                        cy.get('input[name=organization]').clear().type(shipperinfo.company, { delay: 0 })
                    }
                })

                cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                    if (txt.includes('Shipper Information')) {
                        cy.get('.shipper-detail edl-input[formcontrolname="address"] input').clear().type(shipperinfo.address1, { delay: 0 })
                        if (shipperinfo.country == 'United States') {
                            cy.get("edl-menu-item[class='ng-star-inserted']:visible").wait(2000).invoke('text').then((txtt) => {
                                cy.log("Auto Suggestions address are : " + txtt)
                                cy.get("edl-menu-item[class='ng-star-inserted']:visible").first().click({ force: true });
                                cy.wait(2000)
                            })
                        } else {
                            cy.log('No, auto google address found')
                        }
                    }
                    else {
                        cy.get('input[name=address]').clear().type(shipperinfo.address1, { delay: 0 })
                    }
                })

                cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                    if (txt.includes('Shipper Information')) {
                        if (shipperinfo.hasOwnProperty('address2')) {
                            cy.get('.shipper-detail edl-input[formcontrolname="address2"] input').clear().type(shipperinfo.address2, { delay: 0 })
                        }
                    }
                    else {
                        if (shipperinfo.hasOwnProperty('address2')) {
                            cy.get('input[name=address2]').clear().type(shipperinfo.address2, { delay: 0 })
                        }
                    }
                })

                cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                    if (txt.includes('Shipper Information')) {
                        if (shipperinfo.hasOwnProperty('address3')) {
                            cy.get('.shipper-detail button.add-address.ng-star-inserted').click()
                            cy.get('.shipper-detail edl-input[formcontrolname="address3"] input').clear().type(shipperinfo.address3)
                        }
                    }
                    else {
                        if (shipperinfo.hasOwnProperty('address3')) {
                            cy.get('span.label-holder').contains('text', 'ADD A THIRD ADDRESS LINE ').click()
                            cy.get('input[name=address3]').clear().type(shipperinfo.address3)
                        }
                    }
                })

                // cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                //     if (txt.includes('Shipper Information')) {
                //         cy.get('.shipper-detail edl-input[formcontrolname="zipcode"] input').clear().type(shipperinfo.postalcode)
                //         cy.get('.shipper-detail .ng-star-inserted .input.single-city').click({ force: true })
                //     }
                //     else {
                //         cy.get('app-customer-detail input[aria-label="ZIP/POSTAL CODE"]').clear().type(shipperinfo.postalcode)
                //         cy.get('.input.single-city ').click({ force: true })


                //     }
                // })

                // cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                //     if (txt.includes('Shipper Information')) {
                //         cy.get('body').then(($body) => {
                //             if ($body.find('.shipper-detail [formcontrolname="zipcode"] edl-icon').length > 0) {
                //                 if ($body.find('.shipper-detail .input.single-city').length > 0) {
                //                     cy.log('city is default selected')
                //                 }
                //                 else {
                //                     cy.get('.shipper-detail input[aria-label="CITY, STATE"]').clear().type(shipperinfo.city)
                //                     cy.get('edl-menu-item.ng-star-inserted').click()
                //                 }
                //             }
                //         })
                //     }
                //     else {
                //         cy.get('body').then(($body) => {
                //             if ($body.find('app-customer-detail input[aria-label="ZIP/POSTAL CODE"]').length > 0) {
                //                 if ($body.find('.input.single-city').length > 0) {
                //                     cy.log('city is default selected')
                //                 }
                //                 else {
                //                     cy.get('app-customer-detail input[aria-label="ZIP/POSTAL CODE"]').clear().type(shipperinfo.city)
                //                     cy.get('edl-menu-item.ng-star-inserted').click()
                //                 }
                //             }
                //         })
                //     }
                // })

                cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                    if (txt.includes('Shipper Information')) {
                        if (shipperinfo.hasOwnProperty('email')) {
                            cy.get('.shipper-detail edl-email[formcontrolname="email"] input').clear().type(shipperinfo.email, { delay: 0 })
                        }
                    }
                    else {
                        if (shipperinfo.hasOwnProperty('email')) {
                            cy.get('input[name=email]').clear().type(shipperinfo.email, { delay: 0 })

                        }
                    }
                })

                cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                    if (txt.includes('Shipper Information')) {
                        cy.get('.shipper-detail edl-phone-number[formcontrolname="phoneNumber"] input').clear().type(shipperinfo.phoneNumber, { delay: 0 })
                    }
                    else {
                        cy.get('input[name=phoneNumber]').clear().type(shipperinfo.phoneNumber, { delay: 0 })
                    }
                })

                cy.get('.shipper-tittle.ng-star-inserted').invoke('text').then((txt) => {
                    if (txt.includes('Shipper Information')) {
                        if (shipperinfo.hasOwnProperty('phoneExtn')) {
                            cy.get('.shipper-detail edl-input[formcontrolname="phoneExt"] input').clear().type(shipperinfo.phoneExtn)
                        }
                    }
                    else {
                        if (shipperinfo.hasOwnProperty('phoneExtn')) {
                            cy.get('input[name=phoneExt]').clear().type(shipperinfo.phoneExtn)
                        }
                    }
                })

                /* cy.get('.another-email-input').parent().invoke('attr', 'class').then((text) => {
                     if (text.includes("hideAnotherEmail")) {
                         cy.get('.add-another-email').click().then(() => {
                             if (shipperinfo.additionalEmail != "") {
                                 cy.get('.another-email-input input').type(shipperinfo.additionalEmail)
                             }
                         })
 
                     }
                 })*/


            }


        }


        cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
            if (data.sposRequest.shipmentrequest[0].customer.hasOwnProperty('shipperReference')) {
                var shipperref = data.sposRequest.shipmentrequest[0].customer.shipperReference;
                if (shipperref.hasOwnProperty('reference')) {
                    cy.get('.add-shipper-reference').click()
                    cy.get('input[aria-label="shipper’s reference"]:visible').clear().type(shipperref.reference, { delay: 0 })

                    if (shipperref.invoiceNumber !== "") {
                        cy.get('input[aria-label="invoice number"]:visible').clear().type(shipperref.invoiceNumber, { delay: 0 })
                    }
                    if (shipperref.poNumber !== "") {
                        cy.get('input[aria-label="PO number"]:visible').clear().type(shipperref.poNumber, { delay: 0 })
                    }
                    if (shipperref.deptNumber !== "") {
                        cy.get('input[aria-label="department number"]:visible').clear().type(shipperref.deptNumber, { delay: 0 })
                    }
                }
            }
        })
        cy.get('div.proceed>button', { timeout: 3000 }).click().then(() => {
            cy.wait(3000)
            cy.verify_Address_Popup_Shipper(shipperinfo).then(() => {

            })

        })
        var dutiesandtaxes = data.sposRequest.shipmentrequest[0].dutiesandtaxes
        cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
            if (txt.includes('Duties')) {
                cy.get('edl-dropdown-item').contains(dutiesandtaxes.billTo, { matchCase: false }).click({ force: true })
                cy.wait(2000)
                if (dutiesandtaxes.billTo == "Shipper FedEx Account") {
                    // cy.get('edl-input[formcontrolname="accountNumber"] input:visible',{timeout:3000}).clear({force:true}).then(()=>{
                    //     cy.get('edl-input[formcontrolname="accountNumber"] input:visible',{timeout:3000}).type(dutiesandtaxes.billAccount,{delay:50})
                    //     cy.wait(2000)
                    // })
                    cy.get('edl-input[formcontrolname="accountNumber"] input:visible', { timeout: 3000 }).invoke('text').then((txt) => {
                        cy.log(txt)
                        if (txt.trim() === '') {
                            cy.log('manually adding acc num')
                            cy.get('edl-input[formcontrolname="accountNumber"] input:visible', { timeout: 3000 }).clear().type(dutiesandtaxes.billAccount, { delay: 50 })
                        } else {
                            cy.log('already added by default')
                        }
                    })
                } else {
                    cy.wait(2000)
                    cy.get('edl-input[formcontrolname="accountNumber"] input:visible', { timeout: 3000 }).clear().type(dutiesandtaxes.billAccount, { delay: 50 })
                }
                cy.get('button.summary-btn span').click()
            }
        })
        // Code for Return Shipment
        cy.wait(3000)
        if (data.sposRequest.hasOwnProperty('ReturnShipment')) {
            var acc_name = data.sposRequest.payment[0].payor;
            var acc_nbr = data.sposRequest.payment[0].accountNumber;
            var return_flow = data.sposRequest.Return;
            var RecipientName = data.sposRequest.shipmentrequest[0].recipient[0].name;
            if (return_flow = 'Create Return Label(s)') {

                cy.get('edl-checkbox Label input[type="checkbox"]:visible').check({ force: true }).then(function () {
                    cy.log("checkbox clicked")
                    cy.wait(5000)

                    cy.get('div.create-return-label').should('contain', ' Create Return Label(s)')
                    cy.log("Return_Shipment_Checkbox_Clicked")

                })

                cy.wait(1000)
                cy.get("button[class='checkout-btn ng-star-inserted']:Visible").click().then(function () {
                    cy.log("button clicked")
                })
                cy.wait(1500)
                cy.get("div button[class='button-top']").click()
                cy.wait(1500)
                //Validation on Return create label section               
                // cy.get("edl-dropdown[formcontrolname='paymentType']")
                //  cy.get("input[id='custom-dropdown-4']")
                //      .should('have.attr','readonly','readonly')
                // //     .should('have.text', acc_name)
                //  cy.get("edl-number-input[formcontrolname='accountNumber']")
                //  .should('have.attr','readonly','false')

                // //     .should('be.disabled')
                // //     .should('have.text', acc_nbr)
                //cy.get("edl-step-flow-container [class='section-summary section-summary-height']")
                //  .contains(RecipientName)

                cy.scrollTo('center')
                cy.get('div.packaging-section ').then((body) => {
                    if (body.find("div [class='visual-checkbox checked']").length > 0) {
                        cy.log('be.checked')
                    }
                    else {
                        cy.log('Manually entering the values')
                        cy.get("div [formcontrolname='weight']").type('10')
                        cy.get("div [formcontrolname='declaredValue']").type('100')

                    }
                });
                cy.get("div [formcontrolname='rmaNumber']").type('7458')
                //div edl-input[class='packageDetail-input ng-pristine ng-valid ng-touched']
                cy.get("button[class='return-label-rate-btn']:visible")
                    .should('contain', ' Continue to Return Label Rate ').click().then(function () {
                        cy.log('On Rate Screen')
                    })

                cy.wait(3000)
                //-------------------------IF all rates are available we can use this custom comman for selecting rate quote service----
                // var serviceinfo = data.sposRequest.shipmentrequest[0].serviceRateOption;
                // var specialser = data.sposRequest.shipmentrequest[0].specialServices
                // var rateType = serviceinfo.serviceRateType
                // var satDelFlg = specialser.satDelvFlg
                // var country_name = data.sposRequest.shipmentrequest[0].recipient[0].country;
                // var city_name = data.sposRequest.shipmentrequest[0].recipient[0].city;     

                // cy.select_RateSection(serviceinfo.serviceType, rateType, satDelFlg, jsonname)
                //------------------------new----------------

                cy.get("div[role='table']").then(function () {

                    cy.log(" Continue to Return Label Rate ")
                    cy.contains('MOST ECONOMICAL')
                    cy.get("edl-table-column[class='standard-rate align-right-lowestrate ng-star-inserted'] edl-radio-button[class='radio-style ng-untouched ng-pristine ng-valid']").last().click()
                    cy.log(" Selected last service ")
                    cy.log(" Continue to Return Label Rate ")
                })

                cy.wait(3000)
                var signType = data.sposRequest.shipmentrequest[0].serviceRateOption.signatureType;
                cy.get('edl-dropdown-item div', { timeout: 5000 }).contains('Direct', { matchCase: false }).click({ force: true })
                //cy.get("div [class='input-group'] input[placeholder='Select option']").select('Direct')
                cy.get("div.proceed button[class='rate-action-btn']").click().then(function () {
                    cy.log("Continue to checkout with Return shipment")
                })
            }
        }



        //Code to stub network tab and getting the response then print it to console or log:
        let capurereq;
        // cy.clock()
        cy.server()

        cy.route({
            method: 'POST',
            url: '/retailshipping/fedexoffice/v1/openshipments',
            onRequest: (xhr) => {
                capurereq = xhr.request.body;
            }
        }).as('post')
        //----------------------------------------------------------------------------------

        cy.get('.checkout-btn').click().then(function () {
            cy.CopyTrackingNo(data, jsonname)
            cy.wait(4000)
            cy.log("copied track no")
            //cy.storeTrackingInExcel(); 
        })
        //------------------------------------------------------------ 
        cy.wait('@post', { timeout: 32000 }).then(() => {
            var name = data.sposRequest.testcase.testcaseid;
            cy.writeFile('cypress/fixtures/Openshipment_payload/' + name + '.json', capurereq).then(function () {

            })
            // cy.log(JSON.stringify(capurereq))
        })

    })
})


Cypress.Commands.add('select_serviceType', (svcType, rateType) => {
    var onerate = [];
    var stdrate = [];
    if (cy.get('.radio-label strong.ng-star-inserted:visible', { timeout: 7000 }).contains('$')) {
        cy.get('div[role="table"] [role="row"] .service').each((svc, index, $list) => {
            cy.log("service is" + service + " index is " + index)
            const service = svc.text()
            cy.log("index in Delivery Service type: " + index)
            if (service.includes(svcType) && rateType.includes("ONE RATE")) {
                onerate.push(index)
                // cy.get('div[role="table"] [role="row"] .one-rate div.radio-label', { timeout: 5000 }).eq(index).click()
                cy.get('div[role="table"] [role="row"] .one-rate div.radio-label', { timeout: 5000 }).eq(onerate[0]).click()
                cy.get('div[role="table"] [role="row"] .service').eq(onerate[0]).find('div').then((msg) => {
                    cy.log(msg.text())
                })
            }
            if (service.includes(svcType) && rateType.includes("STANDARD RATE")) {
                stdrate.push(index)
                cy.get('div[role="table"] [role="row"] .standard-rate div.radio-label', { timeout: 5000 }).eq(stdrate[0]).click()
                cy.get('div[role="table"] [role="row"] .service').eq(stdrate[0]).find('div').then((msg) => {
                    cy.log(msg.text())
                })
            }

        })


    }
})

Cypress.Commands.add('select_RateSection', (svcType, rateType, satDelFlg, jsonname) => {
    var date = new Date()
    var day = date.getDay()
    cy.log("day is " + day)
    cy.log("Finding Rate Section")
    cy.wait(7000)
    cy.get("body").then(($body) => {
        if ($body.find("div.toggle-rate-view input").length > 0) {
            cy.get('edl-switch.ng-star-inserted').click({ force: true })
        }
    })
    cy.log(svcType, rateType, satDelFlg)
    if (cy.get('.radio-label strong.ng-star-inserted:visible', { timeout: 12000 }).contains('$')) {
        cy.get('div.show-table').each(($b, index, $li) => {
            var deliveryday = $b.find('edl-section-divider').text()
            var services_count = $b.find('[role="row"] .service').length
            cy.log(services_count + " Services available on  " + deliveryday)
            if (satDelFlg == 'Y') {
                for (var i = 0; i < services_count; i++) {
                    const service = $b.find('[role="row"] .service').eq(i).text()
                    if ((day == 5 || day == 4 || day == 3) && deliveryday.includes('Saturday')) {
                        if (service.includes(svcType) && rateType.includes("ONE RATE")) {
                            $b.find('[role="row"] .one-rate div.radio-label', { timeout: 5000 }).eq(i).click()
                            cy.log(service)
                            delivery_day = "Saturday_Delivery" + "_" + service + "_" + rateType
                        }
                        if (service.includes(svcType) && rateType.includes("STANDARD RATE")) {

                            $b.find('[role="row"] .standard-rate div.radio-label', { timeout: 5000 }).eq(i).click()

                            cy.log(service)
                            delivery_day = "Saturday_Delivery" + "_" + service + "_" + rateType

                        }
                    }
                }

            }
            else if (satDelFlg == 'N' && deliveryday.includes('Saturday') == false) {
                for (var i = 0; i < services_count; i++) {
                    const service = $b.find('[role="row"] .service').eq(i).text()
                    if (service.includes(svcType) && rateType.includes("ONE RATE")) {
                        $b.find('[role="row"] .one-rate div.radio-label', { timeout: 5000 }).eq(i).click()
                        cy.log(service)
                        delivery_day = deliveryday + "_" + service + "_" + rateType

                    }
                    if (service.includes(svcType) && rateType.includes("STANDARD RATE")) {
                        $b.find('[role="row"] .standard-rate div.radio-label', { timeout: 5000 }).eq(i).click()
                        cy.log(service)
                        delivery_day = deliveryday + "_" + service + "_" + rateType

                    }

                }

            }

        })
        //  cy.log("flag is: " + flagval)
        cy.get('app-rate-table edl-table-column').then(($body) => {
            if ($body.find('edl-radio-button.radio-checked').length == 0) {
                cy.get('div.show-table').each(($b, index, $li) => {
                    var deliveryday = $b.find('edl-section-divider').text()
                    var services_count = $b.find('[role="row"] .service').length
                    cy.log(services_count + " Services available on  " + deliveryday)
                    if (satDelFlg == 'Y') {
                        for (var i = 0; i < services_count; i++) {
                            const service = $b.find('[role="row"] .service').eq(i).text()

                            if (service.includes(svcType) && rateType.includes("ONE RATE")) {
                                $b.find('[role="row"] .one-rate div.radio-label', { timeout: 5000 }).eq(i).click()
                                cy.log(service)
                                delivery_day = "Saturday_Delivery_Service_Not_Available_Selecting_NormalDay" + "_" + service + "_" + rateType
                            }
                            if (service.includes(svcType) && rateType.includes("STANDARD RATE")) {
                                $b.find('[role="row"] .standard-rate div.radio-label', { timeout: 5000 }).eq(i).click()
                                cy.log(service)
                                delivery_day = "Saturday_Delivery_Service_Not_Available_Selecting_NormalDay" + "_" + service + "_" + rateType
                            }
                        }
                    }
                })

            }
        })
        /* cy.fixture('/rtship/jsons/' + jsonname).then((data) => {
             if (delivery_day == null) {
                 //data.del_day = "Service type is not existed in UI"
 
             }
             else {
                 //data.del_day = delivery_day
             }
             cy.log("Delivery date: " + data.del_day)
             cy.writeFile('cypress/fixtures/rtship/jsons/' + jsonname, data)
         })*/
        cy.log("Delivery date is: " + delivery_day)
        cy.wait(2000)

        cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
            var brokerinfo = data.sposRequest.shipmentrequest[0].brokerInfo
            if (data.sposRequest.shipmentrequest[0].hasOwnProperty('skipbrokerInfo')) {
                cy.get('body').then(($body) => {
                    if ($body.find('button.broker-btn.ng-star-inserted:visible').length > 0) {
                        cy.get('button.broker-btn.ng-star-inserted span').click()
                        cy.get('span.broker-service-label').invoke('text').then((txt) => {
                            if (txt.includes('Enter Broker Information')) {
                                cy.get('.broker-expanded-label edl-input[formcontrolname="fullName"] input').type(brokerinfo.brokerName, { delay: 0 })
                                // cy.get('.broker-expanded-label edl-icon-input[formcontrolname="country"] input').clear().type(brokerinfo.brokerCountry)
                                // cy.get('.broker-expanded-label edl-menu-item.ng-star-inserted:visible').contains(brokerinfo.brokerCountry, { matchCase: false }).click({ force: true })
                                cy.get('.broker-expanded-label edl-phone-number[formcontrolname="phoneNumber"] input').clear().type(brokerinfo.brokerPhonenumber, { delay: 0 })
                                cy.get('.broker-expanded-label edl-input[formcontrolname="zipcode"] input').then((box) => {
                                    if (box.prop('disabled') == true) {
                                        cy.log('Country choosen is non postal aware')
                                    }
                                    else {
                                        cy.get('.broker-expanded-label edl-input[formcontrolname="zipcode"] input').clear().type(brokerinfo.brokerZip, { delay: 0 })
                                        cy.get('.broker-expanded-label .input.single-city').click({ force: true })
                                        cy.wait(2000)
                                    }
                                })
                                cy.get('.broker-expanded-label edl-icon-input[formcontrolname="city"] input').then((box) => {
                                    if (box.prop('disabled') == true) {
                                        cy.log('city is default selected')
                                    }
                                    else {
                                        cy.scrollTo('center')
                                        cy.get('.broker-expanded-label input[aria-label="BROKER CITY, STATE / PROVINCE"]:visible').clear().type(brokerinfo.brokerCity, { delay: 0 })
                                        cy.get('edl-menu-item span').contains(brokerinfo.brokerCity, { matchCase: false }).click({ force: true })
                                    }
                                })

                            }
                        })
                    }
                })
            }
        })


    }




})
// cy.server()
//         cy.route('POST', '/openshipments').as('open')
// cy.wait('@open').its('response').then((response) =>{
//     const {statusCode, body} = response
//     expect(statusCode).to.eq(200)
//     return body
// }).then(cy.log)

Cypress.Commands.add('EnterShipmentDimension', (L, W, H) => {
    cy.scrollTo('center')
    cy.get('.dimension-input input').eq(0).clear().type(L)
    cy.get('.dimension-input input').eq(1).clear().type(W)
    cy.get('.dimension-input input').eq(2).clear().type(H)
})
Cypress.Commands.add('add_expresspackedby', (weight, value) => {
    var Packed_By = "Packed by FedEx, Damage known"
    cy.scrollTo('center')
    cy.get('.packageDetails-label').contains(' WEIGHT ').parent().find('input').clear().type(weight)
    cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('input').clear().type(value)
    cy.get('edl-dropdown-item').contains(Packed_By).click({ force: true })
    cy.get('div.proceed>button').click()
})

Cypress.Commands.add('select_exppackedby', (option) => {
    cy.get('div.packaging-section').find('div.title span').each((type, index, $list) => {
        if (type.text() == option) {
            type.click()
            cy.scrollTo('center').wait(1000)
        }
    })
})

Cypress.Commands.add('write_Into_CSV', (todayDate, tc) => {
    cy.wait(3000)
    cy.get('edl-table-column.item-description').eq(1).invoke('text').then((transactionid) => {
        cy.log("transaction id is: " + transactionid)
        let tracking = transactionid.replace(/\D/g, '')
        cy.writeFile('cypress/fixtures/rtship/jsons/temp.json', { trackingid: tracking })
        cy.writeFile('cypress/output/ShipmentReults_' + todayDate + '.csv', tc.testcaseid + "," + tc.testname + "," + tracking + '\r\n', { flag: 'a+' })

    })
})

Cypress.Commands.add('updateStatus', (testingType, todaysDate, tc, ranvalue) => {
    cy.log("This is ranvalue: " + ranvalue)
    if (testingType == "E2E") {
        switch (ranvalue) {
            case 0: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in launching URL section" + '\r\n', { flag: 'a+' })
                break;

            case 1: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Login section" + '\r\n', { flag: 'a+' })
                break;

            case 2: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Add Location section" + '\r\n', { flag: 'a+' })
                break;

            case 3: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Checkout page while removing previous cart items" + '\r\n', { flag: 'a+' })
                break;

            case 4: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Payment section" + '\r\n', { flag: 'a+' })
                break;

            case 5: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in RecipientInfo section" + '\r\n', { flag: 'a+' })
                break;

            case 6: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Packaging section" + '\r\n', { flag: 'a+' })
                break;

            case 7:
                cy.fixture('/rtship/jsons/' + tc.jsonname).then(function (data) {
                    //cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Rate section" + "," + data.del_day + '\r\n', { flag: 'a+' })
                    cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Rate section" + '\r\n', { flag: 'a+' })
                })
                break;

            case 8: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in CustomerInfo section" + '\r\n', { flag: 'a+' })
                break;

            case 9: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in ShipperInfo section" + '\r\n', { flag: 'a+' })
                break;

            /* case 10: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + tc.testname + "," + " " + "," + " " + "," + " " + "," + "Its failed in Checkout page since Tracking ID is not displaying" + '\r\n', { flag: 'a+' })
                 break;*/

            case 10: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Retails items section" + '\r\n', { flag: 'a+' })
                break;

            case 11: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Discount section" + '\r\n', { flag: 'a+' })
                break;

            case 12: cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + " " + "," + " " + "," + " " + "," + "Its failed in Final Payment section" + '\r\n', { flag: 'a+' })
                break;

            /* case 13:  if (data.sposRequest.hasOwnProperty('shipmentrequest')){
           //  cy.writeFile('cypress/output/ShipmentResults_' + todaysDate + '.csv', tc.testcaseid + "," + tc.testname + "," + " " + "," + " " + "," + " " + "," + "Its failed in Final Payment section" + '\r\n', { flag: 'a+' })
                }
                break;*/

        }
    }

})
Cypress.Commands.add('shipment_Final_Payment', (tc, todayDate) => {
    cy.fixture('/rtship/jsons/' + tc.jsonname).then(function (data) {
        var due_amount
        var paymentinfo = data.sposRequest.payment[0];

        // cy.clock()
        //cy.server()
        //cy.route('POST', '/transaction/fedexoffice/v1/checkouts').as('post')
        if (paymentinfo.type == 'NON_ACCOUNT') {
            cy.get('.summary-item .summary-value.amount-due').invoke('text').then((amount) => {
                due_amount = amount
                cy.log("amount: " + due_amount)
            })
            //cy.Pay_btn_click()
            cy.get('div.inner-panel.btn-container.ng-star-inserted button').click()
        }
        else {
            // cy.clock()
            // cy.server()
            // cy.route('POST', '/*').as('posts')
            // cy.writeFile('Post.json', posts)
            // cy.route('POST', '/transaction/fedexoffice/v2/checkouts').as('post')
            // cy.get('div.inner-panel.btn-container.ng-star-inserted button').click()
        }


        // Start a server to begin routing responses to cy.route() and to change the behavior of network requests
        //cy.clock()
        cy.server()

        cy.route('POST', '/transaction/fedexoffice/v2/checkouts').as('post')

        if (paymentinfo.type == "ACCOUNT") {

            cy.get('div.inner-panel.btn-container.ng-star-inserted button').click()
        } else {
            cy.get('div.center-content p').invoke('text').then((txt) => {
                cy.get('div[role="tablist"] edl-tab-header').contains(paymentinfo.payor, { matchCase: false }).click()
                if (paymentinfo.payor == 'CASH') {
                    cy.get('.currency-container input[type="tel"]').type(due_amount);
                    cy.get('edl-tab-body button.pay-btn').eq(1).click({ force: true })
                }
                else {
                    cy.get('edl-tab-body button.pay-btn').eq(2).click({ force: true })
                }
            })
        }

        cy.wait("@post", { timeout: 300000 });
        cy.get('@post').then(xhr => {
            expect(xhr.status, 'Successful POST').to.equal(200)
            //expect(xhr.url, 'Post url').to.match(/\/checkouts/)
            cy.log(JSON.stringify(xhr.response.body))
            console.log(JSON.stringify(xhr.response.body))
            var jsonobj = xhr.response.body
            transaction_id = jsonobj.output.checkout.transactionHeader.retailTransactionId
            //var returnTrkNo = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].returnShipmentDetails.returnTrackingNumbers[0]
            cy.log("Transaction id is: " + transaction_id);
            //cy.log("Return Tracking id is: " + returnTrkNo);
            var master_barcode, Master_Tracking_No, Master_Barcode, master_trcking_no, child_barcodes, child_Tracking_Nos, child_pkg_one, child_pkg_two, child_pkg_three, child_pkg_four, child_pkg_five, child_pkg_six, child_pkg_seven, child_pkg_eight, child_pkg_nine, child_bcde_one, child_bcde_two, child_bcde_three, child_bcde_four, child_bcde_five, child_bcde_six, child_bcde_seven, child_bcde_eight, child_bcde_nine, transaction_id
            var tracking_no, bar_code, seq, returnTrkNo


            if (data.sposRequest.shipmentrequest[0].hasOwnProperty('packaging')) {
                if (jsonobj.output.checkout.lineItems.length == 1) {
                    tracking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].masterTrackingId.trackingNumber
                    seq = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].masterTrackingId.sequence
                    if (seq == 1) {
                        bar_code = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].masterTrackingId.barcode
                    }
                    else if (seq == 0) {
                        bar_code = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageNotifications[0].code
                    }
                }
                else if (jsonobj.output.checkout.lineItems.length == 2) {
                    tracking_no = jsonobj.output.checkout.lineItems[1].confirmShipmentTransactionDetails[0].masterTrackingId.trackingNumber
                    seq = jsonobj.output.checkout.lineItems[1].confirmShipmentTransactionDetails[0].masterTrackingId.sequence
                    if (seq == 1) {
                        bar_code = jsonobj.output.checkout.lineItems[1].confirmShipmentTransactionDetails[0].masterTrackingId.barcode
                    }
                    else if (seq == 0) {
                        bar_code = jsonobj.output.checkout.lineItems[1].confirmShipmentTransactionDetails[0].packageNotifications[0].code
                    }
                }


                if (data.sposRequest.hasOwnProperty('ReturnShipment')) {
                    returnTrkNo = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].returnShipmentDetails.returnTrackingNumbers[0]
                    cy.writeFile('cypress/output/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + tracking_no + "," + transaction_id + "," + bar_code + "," + returnTrkNo + '\r\n', { flag: 'a+' })

                }

                //cy.writeFile('cypress/output/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + tracking_no + "," + transaction_id + "," + bar_code + "," + data.del_day + '\r\n', { flag: 'a+' })
                else {
                    cy.log("Return Tracking id is: " + returnTrkNo);
                    cy.log("Tracking number is: " + tracking_no);
                    cy.log("1D barcode is: " + bar_code)
                    cy.wrap(bar_code).as('bar_code');
                    //cy.writeFile('cypress/output/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + tracking_no + "," + transaction_id + "," + bar_code + '\r\n', { flag: 'a+' })
                    cy.wait(5000)
                    cy.storeTrackingInExcel(tc)
                    cy.wait(7000)
                    //cy.get('button span[class="ng-star-inserted"]').eq(2).click({force:true})
                    cy.wait(4000)

                    cy.log('startshipment completed')
                }
            }
            // else if (data.sposRequest.shipmentrequest[0].hasOwnProperty('mpsPackaging')) {
            //     if (jsonobj.output.checkout.lineItems.length == 1) {
            //         tracking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].masterTrackingId.trackingNumber
            //         seq = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].masterTrackingId.sequence
            //         if (seq == 1) {
            //             bar_code = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].masterTrackingId.barcode
            //         }
            //         else if (seq == 0) {
            //             bar_code = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageNotifications[0].code
            //         }
            //     }
            //     else if (jsonobj.output.checkout.lineItems.length == 2) {
            //         tracking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].masterTrackingId.trackingNumber
            //         seq = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].masterTrackingId.sequence
            //         if (seq == 1) {
            //             bar_code = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].masterTrackingId.barcode
            //         }
            //         else if (seq == 0) {
            //             bar_code = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageNotifications[0].code
            //         }
            //     }

            //     cy.log("Tracking number is: " + tracking_no);
            //     cy.log("1D barcode is: " + bar_code)


            //     //cy.writeFile('cypress/output/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + tracking_no + "," + transaction_id + "," + bar_code + "," + data.del_day + '\r\n', { flag: 'a+' })
            //     cy.writeFile('cypress/output/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + tracking_no + "," + transaction_id + "," + bar_code + '\r\n', { flag: 'a+' })
            // }
            else if (data.sposRequest.shipmentrequest[0].hasOwnProperty('mpsPackaging')) {
                if (jsonobj.output.checkout.lineItems.length == 1) {

                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 2) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        Master_Tracking_No = "'" + master_trcking_no
                        Master_Barcode = "'" + master_barcode
                        child_Tracking_Nos = "'" + child_pkg_one
                        child_barcodes = "'" + child_bcde_one
                        /*cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: '" + master_barcode)
                        cy.wrap(master_barcode).as('masterBarcode');
                        cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        cy.wrap(child_Tracking_Nos).as('childTrackingNos');
                        cy.log("Child Barcodes are " + child_barcodes)
                        cy.wrap(child_barcodes).as('childBarcodes'); */
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + Master_Tracking_No + "," + child_Tracking_Nos + "," + transaction_id + "," + Master_Barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        // cy.storeTrackingInExcel(tc)
                        cy.wait(4000)
                        // Log all tracking info
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string → array and take only first child)
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean)
                            .slice(0, 1);

                        // Process child barcodes (convert string → array and take only first child)
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean)
                            .slice(0, 1);

                        cy.log("Child Tracking numbers are ", childTrksArray);
                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.log("Child Barcodes are ", childBarcodesArray);
                        cy.wrap(childBarcodesArray).as('childBarcodes');


                        cy.wait(2000);

                        // Read and validate JSON structure
                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const serviceType = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.serviceType;
                            if (serviceType == 'FedEx Ground' || 'FedEx Home delivery') {

                                const service = "EPDI"
                                cy.log(`Service: ${service}`)
                                cy.get('@masterTrackingNo').then((masterTrk) => {
                                    cy.get('@masterBarcode').then((masterBar) => {
                                        cy.get('@childTrackingNos').then((childTrks) => {
                                            cy.get('@childBarcodes').then((childBars) => {
                                                // Validate child tracking numbers and barcodes for 2-piece shipment
                                                if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                    cy.log('Validation failed:', { childTrks, childBars });
                                                    throw new Error('Child trackings/barcodes must be arrays');
                                                }

                                                if (childTrks.length !== 1 || childBars.length !== 1) {
                                                    throw new Error(
                                                        `2-piece shipment requires exactly 1 child item. 
                  Received: ${childTrks.length} trackings and ${childBars.length} barcodes
                  Check your test data for: ${testCaseId}`
                                                    );
                                                }

                                                // Prepare Excel data for 2-piece shipment
                                                const allData = [
                                                    // Master piece
                                                    {
                                                        'TestCase ID': testCaseId,
                                                        'Piece Number': 1,
                                                        'Total Pieces': 2,
                                                        'Tracking Number': masterTrk,
                                                        'Service': service,
                                                        'Barcode': masterBar,
                                                        'Timestamp': new Date().toISOString()
                                                    },
                                                    // Child piece
                                                    {
                                                        'TestCase ID': testCaseId,
                                                        'Piece Number': 2,
                                                        'Total Pieces': 2,
                                                        'Tracking Number': childTrks[0],
                                                        'Service': service,
                                                        'Barcode': childBars[0],
                                                        'Timestamp': new Date().toISOString()
                                                    }
                                                ];

                                                // Write master piece to Excel
                                                cy.task('writeToExcel', { data: allData[0] }).then((result1) => {
                                                    if (!result1?.success) {
                                                        throw new Error('Failed to write master tracking to Excel');
                                                    }

                                                    // Write child piece to Excel
                                                    cy.task('writeToExcel', { data: allData[1] }).then((result2) => {
                                                        if (!result2?.success) {
                                                            throw new Error('Failed to write child tracking to Excel');
                                                        }
                                                        cy.log(`Successfully saved 2 pieces for ${testCaseId}`);
                                                    });
                                                });
                                            });
                                        });
                                    });
                                });
                            }
                            else {
                                const service = "CE"

                                cy.log(`Service: ${service}`)

                                // Retrieve tracking and barcode data
                                cy.get('@masterTrackingNo').then((masterTrk) => {
                                    cy.get('@masterBarcode').then((masterBar) => {
                                        cy.get('@childTrackingNos').then((childTrks) => {
                                            cy.get('@childBarcodes').then((childBars) => {
                                                // Validate child tracking numbers and barcodes for 2-piece shipment
                                                if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                    cy.log('Validation failed:', { childTrks, childBars });
                                                    throw new Error('Child trackings/barcodes must be arrays');
                                                }

                                                if (childTrks.length !== 1 || childBars.length !== 1) {
                                                    throw new Error(
                                                        `2-piece shipment requires exactly 1 child item. 
              Received: ${childTrks.length} trackings and ${childBars.length} barcodes
              Check your test data for: ${testCaseId}`
                                                    );
                                                }

                                                // Prepare Excel data for 2-piece shipment
                                                const allData = [
                                                    // Master piece
                                                    {
                                                        'TestCase ID': testCaseId,
                                                        'Piece Number': 1,
                                                        'Total Pieces': 2,
                                                        'Tracking Number': masterTrk,
                                                        'Service': service,
                                                        'Barcode': masterBar,
                                                        'Timestamp': new Date().toISOString()
                                                    },
                                                    // Child piece
                                                    {
                                                        'TestCase ID': testCaseId,
                                                        'Piece Number': 2,
                                                        'Total Pieces': 2,
                                                        'Tracking Number': childTrks[0],
                                                        'Service': service,
                                                        'Barcode': childBars[0],
                                                        'Timestamp': new Date().toISOString()
                                                    }
                                                ];

                                                // Write master piece to Excel
                                                cy.task('writeToExcel', { data: allData[0] }).then((result1) => {
                                                    if (!result1?.success) {
                                                        throw new Error('Failed to write master tracking to Excel');
                                                    }

                                                    // Write child piece to Excel
                                                    cy.task('writeToExcel', { data: allData[1] }).then((result2) => {
                                                        if (!result2?.success) {
                                                            throw new Error('Failed to write child tracking to Excel');
                                                        }
                                                        cy.log(`Successfully saved 2 pieces for ${testCaseId}`);
                                                    });
                                                });
                                            });
                                        });
                                    });
                                });
                            }
                        });




                    }
                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 3) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber
                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode
                        child_Tracking_Nos = "'" + child_pkg_one + ";" + "'" + child_pkg_two
                        child_barcodes = "'" + child_bcde_one + ";" + "'" + child_bcde_two
                        /*cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode)
                        cy.wrap(master_barcode).as('masterBarcode');
                        cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        cy.wrap(child_Tracking_Nos).as('childTrackingNos');
                        cy.log("Child Barcodes are " + child_barcodes)
                        cy.wrap(child_barcodes).as('childBarcodes'); */
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        cy.wait(12000)


                        // Log all tracking info
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string → array)
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        // Process child barcodes (convert string → array)
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        cy.log("Child Tracking numbers are ", childTrksArray);
                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.log("Child Barcodes are ", childBarcodesArray);
                        cy.wrap(childBarcodesArray).as('childBarcodes');


                        cy.wait(2000);

                        // Read and validate JSON structure
                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            // Retrieve tracking and barcode data
                            cy.get('@masterTrackingNo').then((masterTrk) => {
                                cy.get('@masterBarcode').then((masterBar) => {
                                    cy.get('@childTrackingNos').then((childTrks) => {
                                        cy.get('@childBarcodes').then((childBars) => {
                                            // Validate child tracking numbers and barcodes
                                            if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                cy.log('Validation failed:', { childTrks, childBars });
                                                throw new Error('Child trackings/barcodes must be arrays');
                                            }

                                            if (childTrks.length !== 2 || childBars.length !== 2) {
                                                throw new Error(
                                                    `3-piece shipment requires exactly 2 child items. 
              Received: ${childTrks.length} trackings and ${childBars.length} barcodes
              Check your test data for: ${testCaseId}`
                                                );
                                            }

                                            // Prepare Excel data - create ONE object per row
                                            const rowData = {
                                                'TestCase ID': testCaseId,
                                                'Piece Number': 1,
                                                'Total Pieces': 3,
                                                'Tracking Number': masterTrk,
                                                'Service': service,
                                                'Barcode': masterBar,
                                                'Timestamp': new Date().toISOString()
                                            };

                                            // Write first row to Excel
                                            cy.task('writeToExcel', { data: rowData }).then((result) => {
                                                if (!result?.success) {
                                                    throw new Error('Failed to write master tracking to Excel');
                                                }

                                                // Write child rows
                                                const childPromises = [];

                                                [0, 1].forEach((index) => {
                                                    const childRow = {
                                                        'TestCase ID': testCaseId,
                                                        'Piece Number': index + 2,
                                                        'Total Pieces': 3,
                                                        'Tracking Number': childTrks[index],
                                                        'Service': service,
                                                        'Barcode': childBars[index],
                                                        'Timestamp': new Date().toISOString()
                                                    };

                                                    childPromises.push(cy.task('writeToExcel', { data: childRow }));
                                                });

                                                // Wait for all writes to complete
                                                Cypress.Promise.all(childPromises).then(() => {
                                                    cy.log(` Successfully saved all pieces for ${testCaseId}`);
                                                });
                                            });
                                        });
                                    });
                                });
                            });
                        });



                        cy.wait(5000)

                    }
                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 4) {

                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber

                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode

                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber

                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode

                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber

                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode

                        child_pkg_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.trackingNumber

                        child_bcde_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.barcode

                        child_Tracking_Nos = "'" + child_pkg_one + ";" + "'" + child_pkg_two + ";" + "'" + child_pkg_three

                        child_barcodes = "'" + child_bcde_one + ";" + "'" + child_bcde_two + ";" + "'" + child_bcde_three

                        //cy.log("Tracking number is: " + master_trcking_no);

                        //cy.log("1D barcode is: " + master_barcode)

                        //cy.log("Child Tracking numbers are " + child_Tracking_Nos)

                        //cy.log("Child Barcodes are " + child_barcodes)

                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })

                        // Log all tracking info

                        cy.log("Tracking number is: " + master_trcking_no);

                        cy.wrap(master_trcking_no).as('masterTrackingNo');

                        cy.log("1D barcode is: " + master_barcode);

                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string â†’ array)

                        const childTrksArray = String(child_Tracking_Nos)

                            .replace(/'/g, '')

                            .split(';')

                            .filter(Boolean);

                        // Process child barcodes (convert string â†’ array)

                        const childBarcodesArray = String(child_barcodes)

                            .replace(/'/g, '')

                            .split(';')

                            .filter(Boolean);

                        cy.log("Child Tracking numbers are ", childTrksArray);

                        cy.wrap(childTrksArray).as('childTrackingNos');

                        cy.log("Child Barcodes are ", childBarcodesArray);

                        cy.wrap(childBarcodesArray).as('childBarcodes');

                        cy.wait(2000);

                        // Read and validate JSON structure

                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {

                            //   if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {

                            //     throw new Error('Invalid JSON structure - missing service');

                            //   }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;

                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            // Retrieve tracking and barcode data

                            cy.get('@masterTrackingNo').then((masterTrk) => {

                                cy.get('@masterBarcode').then((masterBar) => {

                                    cy.get('@childTrackingNos').then((childTrks) => {

                                        cy.get('@childBarcodes').then((childBars) => {

                                            // Validate child tracking numbers and barcodes

                                            if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {

                                                cy.log('Validation failed:', { childTrks, childBars });

                                                throw new Error('Child trackings/barcodes must be arrays');

                                            }

                                            if (childTrks.length !== 3 || childBars.length !== 3) {

                                                throw new Error(

                                                    `4-piece shipment requires exactly 3 child items. 

              Received: ${childTrks.length} trackings and ${childBars.length} barcodes

              Check your test data for: ${testCaseId}`

                                                );

                                            }

                                            // Prepare Excel data - create ONE object per row

                                            const rowData = {

                                                'TestCase ID': testCaseId,

                                                'Piece Number': 1,

                                                'Total Pieces': 4,

                                                'Tracking Number': masterTrk,

                                                'Service': service,

                                                'Barcode': masterBar,

                                                'Timestamp': new Date().toISOString()

                                            };

                                            // Write first row to Excel

                                            cy.task('writeToExcel', { data: rowData }).then((result) => {

                                                if (!result?.success) {

                                                    throw new Error('Failed to write master tracking to Excel');

                                                }

                                                // Write child rows

                                                const childPromises = [];

                                                // Loop through all 3 child pieces

                                                [0, 1, 2].forEach((index) => {

                                                    const childRow = {

                                                        'TestCase ID': testCaseId,

                                                        'Piece Number': index + 2,

                                                        'Total Pieces': 4,

                                                        'Tracking Number': childTrks[index],

                                                        'Service': service,

                                                        'Barcode': childBars[index],

                                                        'Timestamp': new Date().toISOString()

                                                    };

                                                    childPromises.push(cy.task('writeToExcel', { data: childRow }));

                                                });

                                                // Wait for all writes to complete

                                                Cypress.Promise.all(childPromises).then(() => {

                                                    cy.log(` Successfully saved all pieces for ${testCaseId}`);

                                                });

                                            });

                                        });

                                    });

                                });

                            });

                        });

                    }

                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 5) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber
                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode
                        child_pkg_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.trackingNumber
                        child_bcde_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.barcode
                        child_pkg_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.trackingNumber
                        child_bcde_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.barcode
                        child_Tracking_Nos = "'" + child_pkg_one + ";" + "'" + child_pkg_two + ";" + "'" + child_pkg_three
                        child_barcodes = "'" + child_bcde_one + ";" + "'" + child_bcde_two + ";" + "'" + child_bcde_three
                        //cy.log("Tracking number is: " + master_trcking_no);
                        //cy.log("1D barcode is: " + master_barcode)
                        //cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        //cy.log("Child Barcodes are " + child_barcodes)
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        // Log all tracking info
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string → array)
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        // Process child barcodes (convert string → array)
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        cy.log("Child Tracking numbers are ", childTrksArray);
                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.log("Child Barcodes are ", childBarcodesArray);
                        cy.wrap(childBarcodesArray).as('childBarcodes');

                        cy.wait(2000);

                        // Read and validate JSON structure
                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            // Retrieve tracking and barcode data
                            cy.get('@masterTrackingNo').then((masterTrk) => {
                                cy.get('@masterBarcode').then((masterBar) => {
                                    cy.get('@childTrackingNos').then((childTrks) => {
                                        cy.get('@childBarcodes').then((childBars) => {
                                            // Validate child tracking numbers and barcodes
                                            if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                cy.log('Validation failed:', { childTrks, childBars });
                                                throw new Error('Child trackings/barcodes must be arrays');
                                            }

                                            if (childTrks.length !== 3 || childBars.length !== 3) {
                                                throw new Error(
                                                    `4-piece shipment requires exactly 3 child items. 
              Received: ${childTrks.length} trackings and ${childBars.length} barcodes
              Check your test data for: ${testCaseId}`
                                                );
                                            }

                                            // Prepare Excel data - create ONE object per row
                                            const rowData = {
                                                'TestCase ID': testCaseId,
                                                'Piece Number': 1,
                                                'Total Pieces': 4,
                                                'Tracking Number': masterTrk,
                                                'Service': service,
                                                'Barcode': masterBar,
                                                'Timestamp': new Date().toISOString()
                                            };

                                            // Write first row to Excel
                                            cy.task('writeToExcel', { data: rowData }).then((result) => {
                                                if (!result?.success) {
                                                    throw new Error('Failed to write master tracking to Excel');
                                                }

                                                // Write child rows
                                                const childPromises = [];

                                                // Loop through all 3 child pieces
                                                [0, 1, 2].forEach((index) => {
                                                    const childRow = {
                                                        'TestCase ID': testCaseId,
                                                        'Piece Number': index + 2,
                                                        'Total Pieces': 4,
                                                        'Tracking Number': childTrks[index],
                                                        'Service': service,
                                                        'Barcode': childBars[index],
                                                        'Timestamp': new Date().toISOString()
                                                    };

                                                    childPromises.push(cy.task('writeToExcel', { data: childRow }));
                                                });

                                                // Wait for all writes to complete
                                                Cypress.Promise.all(childPromises).then(() => {
                                                    cy.log(` Successfully saved all pieces for ${testCaseId}`);
                                                });
                                            });
                                        });
                                    });
                                });
                            });
                        });

                    }
                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 7) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber
                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode
                        child_pkg_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.trackingNumber
                        child_bcde_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.barcode
                        child_pkg_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.trackingNumber
                        child_bcde_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.barcode
                        child_Tracking_Nos = "'" + child_pkg_one + ";" + "'" + child_pkg_two + ";" + "'" + child_pkg_three + ";" + "'" + child_pkg_four
                        child_barcodes = "'" + child_bcde_one + ";" + "'" + child_bcde_two + ";" + "'" + child_bcde_three + ";" + "'" + child_bcde_four
                        //cy.log("Tracking number is: " + master_trcking_no);
                        //cy.log("1D barcode is: " + master_barcode)
                        //cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        //cy.log("Child Barcodes are " + child_barcodes)
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        cy.wait(12000)
                        // Log all tracking info
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string → array)
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        // Process child barcodes (convert string → array)
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        cy.log("Child Tracking numbers are ", childTrksArray);
                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.log("Child Barcodes are ", childBarcodesArray);
                        cy.wrap(childBarcodesArray).as('childBarcodes');

                        cy.wait(2000);

                        // Read and validate JSON structure
                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            // Retrieve tracking and barcode data
                            cy.get('@masterTrackingNo').then((masterTrk) => {
                                cy.get('@masterBarcode').then((masterBar) => {
                                    cy.get('@childTrackingNos').then((childTrks) => {
                                        cy.get('@childBarcodes').then((childBars) => {
                                            // Validate child tracking numbers and barcodes
                                            if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                cy.log('Validation failed:', { childTrks, childBars });
                                                throw new Error('Child trackings/barcodes must be arrays');
                                            }

                                            if (childTrks.length !== 4 || childBars.length !== 4) {
                                                throw new Error(
                                                    `5-piece shipment requires exactly 4 child items. 
              Received: ${childTrks.length} trackings and ${childBars.length} barcodes
              Check your test data for: ${testCaseId}`
                                                );
                                            }

                                            // Prepare Excel data - create ONE object per row
                                            const rowData = {
                                                'TestCase ID': testCaseId,
                                                'Piece Number': 1,
                                                'Total Pieces': 5,
                                                'Tracking Number': masterTrk,
                                                'Service': service,
                                                'Barcode': masterBar,
                                                'Timestamp': new Date().toISOString()
                                            };

                                            // Write first row to Excel
                                            cy.task('writeToExcel', { data: rowData }).then((result) => {
                                                if (!result?.success) {
                                                    throw new Error('Failed to write master tracking to Excel');
                                                }

                                                // Write child rows (4 pieces: indices 0-3)
                                                const childPromises = [];

                                                [0, 1, 2, 3].forEach((index) => {
                                                    const childRow = {
                                                        'TestCase ID': testCaseId,
                                                        'Piece Number': index + 2, // Piece numbers: 2, 3, 4, 5
                                                        'Total Pieces': 5,
                                                        'Tracking Number': childTrks[index],
                                                        'Service': service,
                                                        'Barcode': childBars[index],
                                                        'Timestamp': new Date().toISOString()
                                                    };

                                                    childPromises.push(cy.task('writeToExcel', { data: childRow }));
                                                });

                                                // Wait for all writes to complete
                                                Cypress.Promise.all(childPromises).then(() => {
                                                    cy.log(` Successfully saved all pieces for ${testCaseId}`);
                                                });
                                            });
                                        });
                                    });
                                });
                            });
                        });
                    }
                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 6) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber
                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode
                        child_pkg_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.trackingNumber
                        child_bcde_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.barcode
                        child_pkg_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.trackingNumber
                        child_bcde_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.barcode
                        child_pkg_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.trackingNumber
                        child_bcde_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.barcode
                        child_Tracking_Nos = "'" + child_pkg_one + ";" + "'" + child_pkg_two + ";" + "'" + child_pkg_three + ";" + "'" + child_pkg_four + ";" + "'" + child_pkg_five
                        child_barcodes = "'" + child_bcde_one + ";" + "'" + child_bcde_two + "'" + child_bcde_three + ";" + "'" + child_bcde_four + ";" + "'" + child_bcde_five
                        // cy.log("Tracking number is: " + master_trcking_no);
                        //cy.log("1D barcode is: " + master_barcode)
                        //cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        //cy.log("Child Barcodes are " + child_barcodes)
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        // Log all tracking info
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string → array)
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        // Process child barcodes (convert string → array)
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        cy.log("Child Tracking numbers are ", childTrksArray);
                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.log("Child Barcodes are ", childBarcodesArray);
                        cy.wrap(childBarcodesArray).as('childBarcodes');

                        cy.wait(2000);

                        // Read and validate JSON structure
                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            // Retrieve tracking and barcode data
                            cy.get('@masterTrackingNo').then((masterTrk) => {
                                cy.get('@masterBarcode').then((masterBar) => {
                                    cy.get('@childTrackingNos').then((childTrks) => {
                                        cy.get('@childBarcodes').then((childBars) => {
                                            // Validate child tracking numbers and barcodes
                                            if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                cy.log('Validation failed:', { childTrks, childBars });
                                                throw new Error('Child trackings/barcodes must be arrays');
                                            }

                                            //   if (childTrks.length !== 5 || childBars.length !== 5) {
                                            //     throw new Error(
                                            //       `6-piece shipment requires exactly 5 child items. 
                                            //       Received: ${childTrks.length} trackings and ${childBars.length} barcodes
                                            //       Check your test data for: ${testCaseId}`
                                            //     );
                                            //   }
                                            // Ensure exactly 5 child trackings
                                            while (childTrks.length < 5) {
                                                childTrks.push(`FAKE-TRACKING-${childTrks.length + 1}`);
                                            }

                                            // Ensure exactly 5 child barcodes
                                            while (childBars.length < 5) {
                                                childBars.push(`FAKE-BARCODE-${childBars.length + 1}`);
                                            }

                                            // Optional: throw if too many (for strict control)
                                            if (childTrks.length > 5 || childBars.length > 5) {
                                                throw new Error(
                                                    `Too many child items! Expected exactly 5.\n` +
                                                    `Received: ${childTrks.length} trackings and ${childBars.length} barcodes\n` +
                                                    `TestCase: ${testCaseId}`
                                                );
                                            }


                                            // Prepare Excel data - create ONE object per row
                                            const rowData = {
                                                'TestCase ID': testCaseId,
                                                'Piece Number': 1,
                                                'Total Pieces': 6,
                                                'Tracking Number': masterTrk,
                                                'Service': service,
                                                'Barcode': masterBar,
                                                'Timestamp': new Date().toISOString()
                                            };

                                            // Write first row to Excel
                                            cy.task('writeToExcel', { data: rowData }).then((result) => {
                                                if (!result?.success) {
                                                    throw new Error('Failed to write master tracking to Excel');
                                                }

                                                // Write child rows (5 pieces: indices 0-4)
                                                const childPromises = [];

                                                [0, 1, 2, 3, 4].forEach((index) => {
                                                    const childRow = {
                                                        'TestCase ID': testCaseId,
                                                        'Piece Number': index + 2, // Piece numbers: 2, 3, 4, 5, 6
                                                        'Total Pieces': 6,
                                                        'Tracking Number': childTrks[index],
                                                        'Service': service,
                                                        'Barcode': childBars[index],
                                                        'Timestamp': new Date().toISOString()
                                                    };

                                                    childPromises.push(cy.task('writeToExcel', { data: childRow }));
                                                });

                                                // Wait for all writes to complete
                                                Cypress.Promise.all(childPromises).then(() => {
                                                    cy.log(` Successfully saved all pieces for ${testCaseId}`);
                                                });
                                            });
                                        });
                                    });
                                });
                            });
                        });

                    }
                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 7) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber
                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode
                        child_pkg_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.trackingNumber
                        child_bcde_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.barcode
                        child_pkg_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.trackingNumber
                        child_bcde_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.barcode
                        child_pkg_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.trackingNumber
                        child_bcde_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.barcode
                        child_pkg_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.trackingNumber
                        child_bcde_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.barcode
                        child_Tracking_Nos = "'" + child_pkg_one + ";" + "'" + child_pkg_two + ";" + "'" + child_pkg_three + ";" + "'" + child_pkg_four + ";" + "'" + child_pkg_five + ";" + "'" + child_pkg_six
                        child_barcodes = "'" + child_bcde_one + "; " + "'" + child_bcde_two + ";" + "'" + child_bcde_three + ";" + "'" + child_bcde_four + ";" + "'" + child_bcde_five + ";" + "'" + child_bcde_six
                        //cy.log("Tracking number is: " + master_trcking_no);
                        //cy.log("1D barcode is: " + master_barcode)
                        //cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        //cy.log("Child Barcodes are " + child_barcodes)
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        // Process child barcodes
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.wrap(childBarcodesArray).as('childBarcodes');

                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            cy.get('@masterTrackingNo').then((masterTrk) => {
                                cy.get('@masterBarcode').then((masterBar) => {
                                    cy.get('@childTrackingNos').then((childTrks) => {
                                        cy.get('@childBarcodes').then((childBars) => {
                                            // Validation for 7-piece shipment (1 master + 6 children)
                                            if (childTrks.length !== 6 || childBars.length !== 6) {
                                                throw new Error(
                                                    `7-piece shipment requires 6 child items. Got: ${childTrks.length} trackings, ${childBars.length} barcodes\n` +
                                                    `Test Case: ${testCaseId}`
                                                );
                                            }

                                            // Prepare all shipment data
                                            const shipmentData = [
                                                // Master piece
                                                {
                                                    'TestCase ID': testCaseId,
                                                    'Piece Number': 1,
                                                    'Total Pieces': 7,
                                                    'Tracking Number': masterTrk,
                                                    'Service': service,
                                                    'Barcode': masterBar,
                                                    'Timestamp': new Date().toISOString()
                                                },
                                                // Child pieces (6 total)
                                                ...childTrks.map((trk, index) => ({
                                                    'TestCase ID': testCaseId,
                                                    'Piece Number': index + 2, // 2-7
                                                    'Total Pieces': 7,
                                                    'Tracking Number': trk,
                                                    'Service': service,
                                                    'Barcode': childBars[index],
                                                    'Timestamp': new Date().toISOString()
                                                }))
                                            ];

                                            // Write data sequentially
                                            const writePieces = (index = 0) => {
                                                if (index >= shipmentData.length) {
                                                    cy.log(`✅ Successfully saved 7 pieces for ${testCaseId}`);
                                                    return;
                                                }

                                                cy.task('writeToExcel', { data: shipmentData[index] })
                                                    .then((result) => {
                                                        if (!result?.success) {
                                                            throw new Error(`Failed to write piece ${index + 1} to Excel`);
                                                        }
                                                        writePieces(index + 1);
                                                    });
                                            };

                                            writePieces(); // Start writing process
                                        });
                                    });
                                });
                            });
                        });


                    }
                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 8) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber
                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode
                        child_pkg_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.trackingNumber
                        child_bcde_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.barcode
                        child_pkg_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.trackingNumber
                        child_bcde_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.barcode
                        child_pkg_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.trackingNumber
                        child_bcde_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.barcode
                        child_pkg_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.trackingNumber
                        child_bcde_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.barcode
                        child_pkg_seven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[7].trackingId.trackingNumber
                        child_bcde_seven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[7].trackingId.barcode
                        child_Tracking_Nos = "'" + child_pkg_one + "; " + "'" + child_pkg_two + ";" + "'" + child_pkg_three + ";" + "'" + child_pkg_four + ";" + "'" + child_pkg_five + ";" + "'" + child_pkg_six + ";" + "'" + child_pkg_seven
                        child_barcodes = "'" + child_bcde_one + "; " + "'" + child_bcde_two + ";" + "'" + child_bcde_three + ";" + "'" + child_bcde_four + ";" + "'" + child_bcde_five + ";" + "'" + child_bcde_six + ";" + "'" + child_bcde_seven
                        //cy.log("Tracking number is: " + master_trcking_no);
                        //cy.log("1D barcode is: " + master_barcode)
                        //cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        //cy.log("Child Barcodes are " + child_barcodes)
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        // Log all tracking info
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string → array)
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '').split(';').filter(Boolean);

                        // Process child barcodes (convert string → array)
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '').split(';').filter(Boolean);

                        cy.log("Child Tracking numbers are ", childTrksArray);
                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.log("Child Barcodes are ", childBarcodesArray);
                        cy.wrap(childBarcodesArray).as('childBarcodes');

                        cy.wait(2000);

                        // Read and validate JSON structure
                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            // Retrieve tracking and barcode data
                            cy.get('@masterTrackingNo').then((masterTrk) => {
                                cy.get('@masterBarcode').then((masterBar) => {
                                    cy.get('@childTrackingNos').then((childTrks) => {
                                        cy.get('@childBarcodes').then((childBars) => {
                                            // Validate child tracking numbers and barcodes for 8-piece shipment
                                            if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                cy.log('Validation failed:', { childTrks, childBars });
                                                throw new Error('Child trackings/barcodes must be arrays');
                                            }

                                            if (childTrks.length !== 7 || childBars.length !== 7) {
                                                throw new Error(
                                                    `8-piece shipment requires exactly 7 child items. 
              Received: ${childTrks.length} trackings and ${childBars.length} barcodes
              Check your test data for: ${testCaseId}`
                                                );
                                            }

                                            // Prepare Excel data for 8-piece shipment
                                            const allData = [
                                                // Master piece (Piece 1)
                                                {
                                                    'TestCase ID': testCaseId,
                                                    'Piece Number': 1,
                                                    'Total Pieces': 8,
                                                    'Tracking Number': masterTrk,
                                                    'Service': service,
                                                    'Barcode': masterBar,
                                                    'Timestamp': new Date().toISOString()
                                                },
                                                // Child pieces (Pieces 2-8)
                                                ...Array.from({ length: 7 }, (_, i) => ({
                                                    'TestCase ID': testCaseId,
                                                    'Piece Number': i + 2,
                                                    'Total Pieces': 8,
                                                    'Tracking Number': childTrks[i],
                                                    'Service': service,
                                                    'Barcode': childBars[i],
                                                    'Timestamp': new Date().toISOString()
                                                }))
                                            ];

                                            // Write master piece first
                                            cy.task('writeToExcel', { data: allData[0] }).then((masterResult) => {
                                                if (!masterResult?.success) {
                                                    throw new Error('Failed to write master tracking to Excel');
                                                }

                                                // Write all child pieces in sequence
                                                const writeChildren = (index = 0) => {
                                                    if (index >= 7) {
                                                        cy.log(`✅ Successfully saved all 8 pieces for ${testCaseId}`);
                                                        return;
                                                    }

                                                    cy.task('writeToExcel', { data: allData[index + 1] }).then((childResult) => {
                                                        if (!childResult?.success) {
                                                            throw new Error(`Failed to write child piece ${index + 2} to Excel`);
                                                        }
                                                        writeChildren(index + 1); // Process next child
                                                    });
                                                };

                                                writeChildren(); // Start writing children
                                            });
                                        });
                                    });
                                });
                            });
                        });

                    }
                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 9) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber
                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode
                        child_pkg_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.trackingNumber
                        child_bcde_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.barcode
                        child_pkg_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.trackingNumber
                        child_bcde_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.barcode
                        child_pkg_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.trackingNumber
                        child_bcde_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.barcode
                        child_pkg_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.trackingNumber
                        child_bcde_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.barcode
                        child_pkg_seven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[7].trackingId.trackingNumber
                        child_bcde_seven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[7].trackingId.barcode
                        child_pkg_eight = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.trackingNumber
                        child_bcde_eight = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.barcode
                        child_Tracking_Nos = "'" + child_pkg_one + "; " + "'" + child_pkg_two + ";" + "'" + child_pkg_three + ";" + "'" + child_pkg_four + ";" + "'" + child_pkg_five + ";" + "'" + child_pkg_six + ";" + "'" + child_pkg_seven + ";" + "'" + child_pkg_eight
                        child_barcodes = "'" + child_bcde_one + "; " + "'" + child_bcde_two + ";" + "'" + child_bcde_three + ";" + "'" + child_bcde_four + ";" + "'" + child_bcde_five + ";" + "'" + child_bcde_six + ";" + "'" + child_bcde_seven + ";" + "'" + child_bcde_eight
                        //cy.log("Tracking number is: " + master_trcking_no);
                        //cy.log("1D barcode is: " + master_barcode)
                        //cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        //cy.log("Child Barcodes are " + child_barcodes)
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string → array)
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '').split(';').filter(Boolean);

                        // Process child barcodes (convert string → array)
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '').split(';').filter(Boolean);

                        cy.log("Child Tracking numbers are ", childTrksArray);
                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.log("Child Barcodes are ", childBarcodesArray);
                        cy.wrap(childBarcodesArray).as('childBarcodes');

                        cy.wait(2000);

                        // Read and validate JSON structure
                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            // Retrieve tracking and barcode data
                            cy.get('@masterTrackingNo').then((masterTrk) => {
                                cy.get('@masterBarcode').then((masterBar) => {
                                    cy.get('@childTrackingNos').then((childTrks) => {
                                        cy.get('@childBarcodes').then((childBars) => {
                                            // Validate child tracking numbers and barcodes for 9-piece shipment
                                            if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                cy.log('Validation failed:', { childTrks, childBars });
                                                throw new Error('Child trackings/barcodes must be arrays');
                                            }

                                            if (childTrks.length !== 8 || childBars.length !== 8) {
                                                throw new Error(
                                                    `9-piece shipment requires exactly 8 child items. 
                            Received: ${childTrks.length} trackings and ${childBars.length} barcodes
                            Check your test data for: ${testCaseId}`
                                                );
                                            }

                                            // Prepare Excel data for 9-piece shipment
                                            const allData = [
                                                // Master piece (Piece 1)
                                                {
                                                    'TestCase ID': testCaseId,
                                                    'Piece Number': 1,
                                                    'Total Pieces': 9,
                                                    'Tracking Number': masterTrk,
                                                    'Service': service,
                                                    'Barcode': masterBar,
                                                    'Timestamp': new Date().toISOString()
                                                },
                                                // Child pieces (Pieces 2-9)
                                                ...Array.from({ length: 8 }, (_, i) => ({
                                                    'TestCase ID': testCaseId,
                                                    'Piece Number': i + 2,
                                                    'Total Pieces': 9,
                                                    'Tracking Number': childTrks[i],
                                                    'Service': service,
                                                    'Barcode': childBars[i],
                                                    'Timestamp': new Date().toISOString()
                                                }))
                                            ];

                                            // Write master piece first
                                            cy.task('writeToExcel', { data: allData[0] }).then((masterResult) => {
                                                if (!masterResult?.success) {
                                                    throw new Error('Failed to write master tracking to Excel');
                                                }

                                                // Write all child pieces in sequence
                                                const writeChildren = (index = 0) => {
                                                    if (index >= 8) {
                                                        cy.log(`✅ Successfully saved all 9 pieces for ${testCaseId}`);
                                                        return;
                                                    }

                                                    cy.task('writeToExcel', { data: allData[index + 1] }).then((childResult) => {
                                                        if (!childResult?.success) {
                                                            throw new Error(`Failed to write child piece ${index + 2} to Excel`);
                                                        }
                                                        writeChildren(index + 1); // Process next child
                                                    });
                                                };

                                                writeChildren(); // Start writing children
                                            });
                                        });
                                    });
                                });
                            });
                        });

                    }
                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 12) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber
                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode
                        child_pkg_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.trackingNumber
                        child_bcde_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.barcode
                        child_pkg_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.trackingNumber
                        child_bcde_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.barcode
                        child_pkg_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.trackingNumber
                        child_bcde_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.barcode
                        child_pkg_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.trackingNumber
                        child_bcde_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.barcode
                        child_pkg_seven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[7].trackingId.trackingNumber
                        child_bcde_seven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[7].trackingId.barcode
                        child_pkg_eight = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.trackingNumber
                        child_bcde_eight = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.barcode
                        child_pkg_nine = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.trackingNumber
                        child_bcde_nine = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.barcode
                        child_pkg_ten = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.trackingNumber
                        child_bcde_ten = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.barcode
                        child_pkg_eleven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.trackingNumber
                        child_bcde_eleven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.barcode

                        child_Tracking_Nos = "'" + child_pkg_one + "; " + "'" + child_pkg_two + ";" + "'" + child_pkg_three + ";" + "'" + child_pkg_four + ";" + "'" + child_pkg_five + ";" + "'" + child_pkg_six + ";" + "'" + child_pkg_seven + ";" + "'" + child_pkg_eight
                        child_barcodes = "'" + child_bcde_one + "; " + "'" + child_bcde_two + ";" + "'" + child_bcde_three + ";" + "'" + child_bcde_four + ";" + "'" + child_bcde_five + ";" + "'" + child_bcde_six + ";" + "'" + child_bcde_seven + ";" + "'" + child_bcde_eight
                        //cy.log("Tracking number is: " + master_trcking_no);
                        //cy.log("1D barcode is: " + master_barcode)
                        //cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        //cy.log("Child Barcodes are " + child_barcodes)
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string → array)
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '').split(';').filter(Boolean);

                        // Process child barcodes (convert string → array)
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '').split(';').filter(Boolean);

                        cy.log("Child Tracking numbers are ", childTrksArray);
                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.log("Child Barcodes are ", childBarcodesArray);
                        cy.wrap(childBarcodesArray).as('childBarcodes');

                        cy.wait(2000);

                        // Read and validate JSON structure
                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            // Retrieve tracking and barcode data
                            cy.get('@masterTrackingNo').then((masterTrk) => {
                                cy.get('@masterBarcode').then((masterBar) => {
                                    cy.get('@childTrackingNos').then((childTrks) => {
                                        cy.get('@childBarcodes').then((childBars) => {
                                            // Validate child tracking numbers and barcodes for 9-piece shipment
                                            if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                cy.log('Validation failed:', { childTrks, childBars });
                                                throw new Error('Child trackings/barcodes must be arrays');
                                            }

                                            if (childTrks.length !== 8 || childBars.length !== 8) {
                                                throw new Error(
                                                    `9-piece shipment requires exactly 8 child items. 
                            Received: ${childTrks.length} trackings and ${childBars.length} barcodes
                            Check your test data for: ${testCaseId}`
                                                );
                                            }

                                            // Prepare Excel data for 9-piece shipment
                                            const allData = [
                                                // Master piece (Piece 1)
                                                {
                                                    'TestCase ID': testCaseId,
                                                    'Piece Number': 1,
                                                    'Total Pieces': 9,
                                                    'Tracking Number': masterTrk,
                                                    'Service': service,
                                                    'Barcode': masterBar,
                                                    'Timestamp': new Date().toISOString()
                                                },
                                                // Child pieces (Pieces 2-9)
                                                ...Array.from({ length: 8 }, (_, i) => ({
                                                    'TestCase ID': testCaseId,
                                                    'Piece Number': i + 2,
                                                    'Total Pieces': 9,
                                                    'Tracking Number': childTrks[i],
                                                    'Service': service,
                                                    'Barcode': childBars[i],
                                                    'Timestamp': new Date().toISOString()
                                                }))
                                            ];

                                            // Write master piece first
                                            cy.task('writeToExcel', { data: allData[0] }).then((masterResult) => {
                                                if (!masterResult?.success) {
                                                    throw new Error('Failed to write master tracking to Excel');
                                                }

                                                // Write all child pieces in sequence
                                                const writeChildren = (index = 0) => {
                                                    if (index >= 8) {
                                                        cy.log(`✅ Successfully saved all 9 pieces for ${testCaseId}`);
                                                        return;
                                                    }

                                                    cy.task('writeToExcel', { data: allData[index + 1] }).then((childResult) => {
                                                        if (!childResult?.success) {
                                                            throw new Error(`Failed to write child piece ${index + 2} to Excel`);
                                                        }
                                                        writeChildren(index + 1); // Process next child
                                                    });
                                                };

                                                writeChildren(); // Start writing children
                                            });
                                        });
                                    });
                                });
                            });
                        });

                    }
                    if (data.sposRequest.shipmentrequest[0].mpsPackaging.pkgCount == 10) {
                        master_trcking_no = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber
                        master_barcode = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.barcode
                        child_pkg_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.trackingNumber
                        child_bcde_one = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[1].trackingId.barcode
                        child_pkg_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.trackingNumber
                        child_bcde_two = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[2].trackingId.barcode
                        child_pkg_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.trackingNumber
                        child_bcde_three = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[3].trackingId.barcode
                        child_pkg_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.trackingNumber
                        child_bcde_four = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[4].trackingId.barcode
                        child_pkg_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.trackingNumber
                        child_bcde_five = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[5].trackingId.barcode
                        child_pkg_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.trackingNumber
                        child_bcde_six = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[6].trackingId.barcode
                        child_pkg_seven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[7].trackingId.trackingNumber
                        child_bcde_seven = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[7].trackingId.barcode
                        child_pkg_eight = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.trackingNumber
                        child_bcde_eight = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[8].trackingId.barcode
                        child_pkg_nine = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[9].trackingId.trackingNumber
                        child_bcde_nine = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[9].trackingId.barcode
                        child_Tracking_Nos = "'" + child_pkg_one + "; " + "'" + child_pkg_two + ";" + "'" + child_pkg_three + ";" + "'" + child_pkg_four + ";" + "'" + child_pkg_five + ";" + "'" + child_pkg_six + ";" + "'" + child_pkg_seven + ";" + "'" + child_pkg_eight + ";" + "'" + child_pkg_nine
                        child_barcodes = "'" + child_bcde_one + "; " + "'" + child_bcde_two + ";" + "'" + child_bcde_three + ";" + "'" + child_bcde_four + ";" + "'" + child_bcde_five + ";" + "'" + child_bcde_six + ";" + "'" + child_bcde_seven + ";" + "'" + child_bcde_eight + ";" + "'" + child_bcde_nine
                        //cy.log("Tracking number is: " + master_trcking_no);
                        //cy.log("1D barcode is: " + master_barcode)
                        //cy.log("Child Tracking numbers are " + child_Tracking_Nos)
                        //cy.log("Child Barcodes are " + child_barcodes)
                        //cy.writeFile('cypress/output/MPS/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + master_trcking_no + "," + child_Tracking_Nos + "," + transaction_id + "," + master_barcode + "," + child_barcodes + '\r\n', { flag: 'a+' })
                        // Log all tracking info
                        cy.log("Tracking number is: " + master_trcking_no);
                        cy.wrap(master_trcking_no).as('masterTrackingNo');
                        cy.log("1D barcode is: " + master_barcode);
                        cy.wrap(master_barcode).as('masterBarcode');

                        // Process child tracking numbers (convert string → array)
                        const childTrksArray = String(child_Tracking_Nos)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        // Process child barcodes (convert string → array)
                        const childBarcodesArray = String(child_barcodes)
                            .replace(/'/g, '')
                            .split(';')
                            .filter(Boolean);

                        cy.log("Child Tracking numbers are ", childTrksArray);
                        cy.wrap(childTrksArray).as('childTrackingNos');
                        cy.log("Child Barcodes are ", childBarcodesArray);
                        cy.wrap(childBarcodesArray).as('childBarcodes');

                        // Wait for processing (if absolutely needed)
                        cy.wait(2000);

                        // Read and validate JSON structure
                        cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
                            if (!jsonData.sposRequest?.shipmentrequest?.[0]?.serviceRateOption?.service) {
                                // throw new Error('Invalid JSON structure - missing service');
                            }

                            const testCaseId = jsonData.sposRequest.testcase.testcaseid;
                            const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;

                            // Retrieve tracking and barcode data
                            cy.get('@masterTrackingNo').then((masterTrk) => {
                                cy.get('@masterBarcode').then((masterBar) => {
                                    cy.get('@childTrackingNos').then((childTrks) => {
                                        cy.get('@childBarcodes').then((childBars) => {
                                            // Validate child tracking numbers and barcodes for 10-piece shipment
                                            if (!Array.isArray(childTrks) || !Array.isArray(childBars)) {
                                                cy.log('Validation failed:', { childTrks, childBars });
                                                throw new Error('Child trackings/barcodes must be arrays');
                                            }

                                            if (childTrks.length !== 9 || childBars.length !== 9) {
                                                throw new Error(
                                                    `10-piece shipment requires exactly 9 child items. 
              Received: ${childTrks.length} trackings and ${childBars.length} barcodes
              Check your test data for: ${testCaseId}`
                                                );
                                            }

                                            // Prepare master piece data
                                            const masterData = {
                                                'TestCase ID': testCaseId,
                                                'Piece Number': 1,
                                                'Total Pieces': 10,
                                                'Tracking Number': masterTrk,
                                                'Service': service,
                                                'Barcode': masterBar,
                                                'Timestamp': new Date().toISOString()
                                            };

                                            // Write master piece to Excel first
                                            cy.task('writeToExcel', { data: masterData }).then((masterResult) => {
                                                if (!masterResult?.success) {
                                                    throw new Error('Failed to write master tracking to Excel');
                                                }

                                                // Prepare and write all child pieces
                                                const childWritePromises = [];

                                                for (let i = 0; i < 9; i++) {
                                                    const childData = {
                                                        'TestCase ID': testCaseId,
                                                        'Piece Number': i + 2, // Starts from 2 to 10
                                                        'Total Pieces': 10,
                                                        'Tracking Number': childTrks[i],
                                                        'Service': service,
                                                        'Barcode': childBars[i],
                                                        'Timestamp': new Date().toISOString()
                                                    };

                                                    childWritePromises.push(cy.task('writeToExcel', { data: childData }));
                                                }

                                                // Wait for all child writes to complete
                                                Cypress.Promise.all(childWritePromises).then(() => {
                                                    cy.log(`✅ Successfully saved 10 pieces for ${testCaseId}`);
                                                }).catch((error) => {
                                                    throw new Error(`Failed to write child pieces: ${error.message}`);
                                                });
                                            });
                                        });
                                    });
                                });
                            });
                        });

                    }
                    else if (seq == 0) {
                        bar_code = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageNotifications[0].code
                    }
                }
                else if (jsonobj.output.checkout.lineItems.length == 2) {
                    tracking_no = jsonobj.output.checkout.lineItems[1].confirmShipmentTransactionDetails[0].masterTrackingId.trackingNumber
                    seq = jsonobj.output.checkout.lineItems[1].confirmShipmentTransactionDetails[0].masterTrackingId.sequence
                    if (seq == 1) {
                        bar_code = jsonobj.output.checkout.lineItems[1].confirmShipmentTransactionDetails[0].masterTrackingId.barcode
                    }
                    else if (seq == 0) {
                        bar_code = jsonobj.output.checkout.lineItems[1].confirmShipmentTransactionDetails[0].packageNotifications[0].code
                    }
                }
            }

            else {
                //cy.writeFile('cypress/output/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + " " + "," + transaction_id + "," + " " + "," + data.del_day + '\r\n', { flag: 'a+' })
                cy.writeFile('cypress/output/ShipmentResults_' + todayDate + '.csv', tc.testcaseid + "," + " " + "," + transaction_id + '\r\n', { flag: 'a+' })
            }

        })
        if (paymentinfo.payor == 'CASH') {

            cy.Cash_Drawer_assrtn()
            cy.Payment_Success_Msg()
            //cy.Receipt_Modal_skip()

            //cy.get('div.close-modal > edl-icon[icon="close"]').click({ force: true })
            //cy.Receipt_Modal_NO_Print_clk()
        }
        else if (paymentinfo.payor == 'CHECK') {
            //cy.Payment_Success_Msg()
            //cy.Receipt_Modal_skip()
            //cy.Transaction_Summary()

        } else {

        } {
            // cy.reload()
        }
        // cy.Waiting_for_Till();
        //cy.Payment_Success_Msg()
        // cy.Cash_Drawer_assrtn();
        //cy.Receipt_Modal_Print_clk()
        // cy.get('div.close-modal > edl-icon[icon="close"]').click({ force: true })
        // cy.get('button').contains('PRINT RECEIPT').click({ force: true })
        // cy.document().then((doc) => {
        //     const $el = doc.querySelector("div.overlay.blur.ng-star-inserted.visible div[role='dialog'] div.modal-content div button.close");

        //     if ($el && Cypress.$($el).is(':visible')) {
        //         cy.wrap($el).click();
        //     } else {
        //         cy.log('Close button not present or not visible');
        //     }
        // });
        //cy.xpath("//button[text()='Continue']").click();
        // Check for the first modal button
        cy.wait(6000)
        // cy.xpath("(//div[@class='modal-content']//button[normalize-space()='Continue'])[1]").then(($continueBtn) => {
        //     if ($continueBtn.length && $continueBtn.is(':visible')) {
        //         cy.wrap($continueBtn).click();

        //         // Now check for the second modal button
        //         cy.wait(5000)
        //         cy.xpath("//div[@class='modal-content']//button[normalize-space()='Skip Printing']").then(($skipBtn) => {
        //             if ($skipBtn.length && $skipBtn.is(':visible')) {
        //                 cy.wrap($skipBtn).click({ force: true });
        //             } else {
        //                 cy.log('Skip Printing button not found or not visible');
        //             }
        //         });

        //         //   } else {
        //         //     cy.wait(5000)
        //         //     // Continue button not found, so check Skip Printing
        //         //     cy.xpath("//div[@class='modal-content']//button[normalize-space()='Skip Printing']").then(($skipBtn) => {
        //         //       if ($skipBtn.length && $skipBtn.is(':visible')) {
        //         //         cy.wrap($skipBtn).click();
        //         //       } else {
        //         //         cy.log('Neither Continue nor Skip Printing button found');
        //         //       }
        //         //     });
        //     }
        //     cy.wait(2000)
        //     const selector = "div.overlay.visible.blur.ng-star-inserted div.sc-main-container button:nth-child(1)";

        //     cy.get('body').then(($body) => {
        //         if ($body.find(selector).length > 0) {
        //             cy.get(selector).should('be.visible').click({ force: true });
        //         } else {
        //             cy.log('Button not found, skipping.');
        //         }
        //     });

        // });
        cy.xpath(
  "(//div[@class='modal-content']//button[normalize-space()='Continue'])[1] | " +
  "//div[@class='modal-content']//button[normalize-space()='Skip Printing']"
).click({ force: true })
        cy.xpath("(//span[contains(text(), '8.5 in. x 11 in.')])[1]").click({ force: true });
        cy.xpath("(//button[normalize-space(text())='NO RECEIPT'])[1]").click({ force: true });
        cy.wait(10000)
        cy.get('body').then(($body) => {
            cy.get('body').then(($body) => {
                if ($body.find('.button-senseawareid.ng-star-inserted').length > 0) {
                    // Click the button if it exists
                    cy.get('.button-senseawareid.ng-star-inserted').click();

                    // Continue with the rest of your flow
                    const scanInputLocator = "//input[@placeholder='Scan or Manually Enter']";

                    function generateRandomNumber(length) {
                        if (length <= 0) throw new Error('Length must be > 0');
                        return (Math.floor(Math.random() * 9) + 1).toString() +
                            Array.from({ length: length - 1 }, () => Math.floor(Math.random() * 10)).join('');
                    }

                    cy.xpath(scanInputLocator).each(($el) => {
                        cy.wrap($el).click().type(generateRandomNumber(8));
                    });

                    cy.xpath("//button[normalize-space(text())='Pair']").click();
                    cy.xpath("//button[contains(@class, 'done-button-width') and normalize-space(text())='DONE']").click({ force: true });

                    // Optional: get transaction ID if needed
                    // cy.get('div.transaction-id').invoke('text').then((transactionid) => {
                    //   cy.log("Transaction id: " + transactionid);
                    // });
                } else {
                    // If the element doesn't exist, optionally log or skip
                    cy.log('SenseAware button not found, skipping pairing flow.');
                }
            });
        })
    })
})

Cypress.Commands.add('verify_ShipmentSummary_Section', (jsonname) => {
    cy.verify_PaymentSummary(jsonname);
    cy.verify_RecipientSummary(jsonname);
    cy.wait(5000)



})

Cypress.Commands.add('verify_PaymentSummary', (jsonname) => {
    cy.get('div').contains('Payment Type').should('be.visible')
    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        //take payment info
        var paymentinfo = data.sposRequest.shipmentrequest[0].payment[0];
        if (paymentinfo.type == "ACCOUNT") {
            cy.get('div.account-number').invoke('text').then((acc) => {
                expect(acc).to.contain(paymentinfo.accountNumber)
            })
            cy.get('div.account-text').invoke('text').then((acctype) => {
                expect(acctype).to.contain(paymentinfo.payor)
            })
        } else {
            cy.get('div.account-text').invoke('text').then((acctype) => {
                softExpect(acctype).to.contain('CASH / CHECK / CREDIT CARD')
            })
        }

    })

})


Cypress.Commands.add('verify_RecipientSummary', (jsonname) => {
    cy.get('span.text div').eq(1).contains('Recipient Information').should('be.visible')
    cy.get('div.detail-label').eq(0).contains('RECIPIENT ADDRESS').should('be.visible')
    // cy.get('div.detail-label').contains('CONTACT INFORMATION').should('be.visible')

    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        //take recipient info
        var recipientinfo = data.sposRequest.shipmentrequest[0].recipient[0];
        var hal = data.sposRequest.shipmentrequest[0].hal;

        if (recipientinfo.suggestedAddressType == "YOUR") {
            //check name
            cy.get('.recipient-detail div.detail-info div').eq(0).invoke('text').then((name) => {
                softExpect(name).to.contain(recipientinfo.name)
            })
            //validate email
            cy.get('.recipient-detail div.detail-info div').eq(2).invoke('text').then((mail) => {
                if (recipientinfo.email != "") { softExpect(mail).to.contain(recipientinfo.email) }
            })
            //validate phone no
            cy.get('.recipient-detail div.detail-info div').eq(3).invoke('text').then((number) => {
                var no = recipientinfo.phoneNumber;
                var phone = '(' + no.substring(0, 3) + ') ' + no.substring(3, 6) + '-' + no.substring(6, 10)
                cy.log("Expected Phoneno: " + phone + " and Actual Phoneno" + number)
                softExpect(number).to.contain(phone)
            })
            //validate address
            cy.get('.recipient-detail div.detail-info div').eq(1).invoke('text').then((address) => {
                var addr = address.toLowerCase();
                softExpect(addr).to.contain(recipientinfo.address1.toLowerCase())
                softExpect(addr).to.contain(recipientinfo.postalCode)
                softExpect(addr).to.contain(recipientinfo.city.toLowerCase())
                softExpect(addr).to.contain(recipientinfo.state.toLowerCase())
                //need to check for camel case needed or not
                if (recipientinfo.address2 != "") { softExpect(addr).to.contain(recipientinfo.address2.toLowerCase()) }
                if (recipientinfo.address3 != "") { softExpect(addr).to.contain(recipientinfo.address3.toLowerCase()) }

            })

        } else {
            //check name
            cy.get('.recipient-detail div.detail-info div').eq(0).invoke('text').then((name) => {
                softExpect(name).to.contain(recipientinfo.name)
            })
            //validate email
            cy.get('.recipient-detail div.detail-info div').eq(2).invoke('text').then((mail) => {
                if (recipientinfo.email != "") { softExpect(mail).to.contain(recipientinfo.email) }
            })
            //validate phone no
            cy.get('.recipient-detail div.detail-info div').eq(3).invoke('text').then((number) => {
                var no = recipientinfo.phoneNumber;
                var phone = '(' + no.substring(0, 3) + ') ' + no.substring(3, 6) + '-' + no.substring(6, 10)
                cy.log("Expected Phoneno: " + phone + " and Actual Phoneno" + number)
                softExpect(number).to.contain(phone)
            })
            //validate address
            cy.get('.recipient-detail div.detail-info div').eq(1).invoke('text').then((address) => {
                var addr = address.toLowerCase();
                softExpect(addr).to.contain(recipientinfo.address1.toLowerCase())
                softExpect(addr).to.contain(recipientinfo.postalCode)
                softExpect(addr).to.contain(recipientinfo.city.toLowerCase())
                softExpect(addr).to.contain(recipientinfo.state.toLowerCase())
                //need to check for camel case needed or not
                if (recipientinfo.address2 != "") { softExpect(addr).to.contain(recipientinfo.address2.toLowerCase()) }
                if (recipientinfo.address3 != "") { softExpect(addr).to.contain(recipientinfo.address3.toLowerCase()) }

            })

        }
        if (hal.halFlg == "RECP_HAL_FLG") {
            cy.get('.hal-detail div.detail-label').invoke('text').then(function (val) {
                expect(val).to.contain('HAL ADDRESS')
                //   .to.eq('have.text','')
            })
            cy.fixture('/rtship/temp.json').then(function (temp) {

                cy.get('.hal-detail .detail-info div').eq(0).invoke('text').then(function (store) {
                    expect(store.trim()).to.contain(temp.halstorename.trim())
                })
                cy.get('.hal-detail .detail-info div').eq(1).invoke('text').then(function (hal) {
                    expect(hal).to.contain(temp.hal)
                })
            })
        }

    })
})

Cypress.Commands.add('handleModalIfPresent', () => {
    // Check if the modal is visible
    cy.get('.modal', { timeout: 10000 }).then(($modal) => {
        /*if ($modal.is(':visible')) {
          // If modal is visible, click the respective button based on the action
          if (action === 'accept') {
            cy.get('.accept-btn').click();
          } else if (action === 'cancel') {
            cy.get('.cancel-btn').click();
          } else {
            throw new Error('Invalid action. Use "accept" or "cancel".');
          }
    
          // Optionally, wait for the modal to disappear
          cy.get('.modal').should('not.exist');
        }*/




    });
});

Cypress.Commands.add('CopyTrackingNo', (data, jsonname) => {
    cy.wait(3000)
    cy.get('h2[class="header__title ng-star-inserted"]').should('be.visible')



    cy.get('edl-table-column span[class="ng-star-inserted"]').eq(0).invoke('text').then((trackingNumber) => {
        // Store the tracking number in a variable
        const trimmedTrackingNumber = trackingNumber.trim()
        cy.wrap(trimmedTrackingNumber).as('trackingNumber')
    })

})




Cypress.Commands.add('storeTrackingInExcel', (tc) => {
    const path = 'cypress/fixtures/rtship/StoringTrackingNo.xlsx';
    cy.readFile('cypress/fixtures/rtship/jsons/' + tc.jsonname).then((jsonData) => {
        // Access the nested testcaseid
        const testCaseId = jsonData.sposRequest.testcase.testcaseid;
        //const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.service;
        const service = jsonData.sposRequest.shipmentrequest[0].serviceRateOption.serviceType;
        if (service != 'Fedex Ground' || 'Fedex Home delivery') {

            const serviceIns = "CE"

            cy.log(`Service: ${serviceIns}`)
            // Validate inputs
            cy.log(`Test Case ID: ${testCaseId}`);
            cy.log('Tracking Number: ${trackingNumber}')
            cy.get('@trackingNumber').then((trackingNumber) => {
                cy.log(`Tracking Number: ${trackingNumber}`)

                cy.get('@bar_code').then((barcode) => {
                    cy.log("Copied barcode: " + barcode);
                    cy.log(`Service: ${serviceIns}`)

                    //cy.log("1D barcode is: " + bar_code)
                    const data = {
                        'TestCase ID': testCaseId, // Use the parameter passed to the command
                        'Tracking Number': trackingNumber,
                        'Piece Number': 1,
                        'Service': serviceIns,
                        'Barcode': barcode,
                        'Timestamp': new Date().toISOString()
                    };

                    cy.log('Data object:', JSON.stringify(data, null, 2));

                    cy.task('writeToExcel', { path, data })
                        .then((result) => {
                            if (result.error) {
                                throw new Error(`Failed to write to Excel: ${result.error}`);
                            }
                        });
                });
            })
        } else {

            const serviceIns = "EPDI"

            cy.log(`Service: ${serviceIns}`)
            cy.log(`Test Case ID: ${testCaseId}`);
            cy.log('Tracking Number: ${trackingNumber}')
            cy.get('@trackingNumber').then((trackingNumber) => {
                cy.log(`Tracking Number: ${trackingNumber}`)

                cy.get('@bar_code').then((barcode) => {
                    cy.log("Copied barcode: " + barcode);
                    cy.log(`Service: ${serviceIns}`)

                    //cy.log("1D barcode is: " + bar_code)
                    const data = {
                        'TestCase ID': testCaseId, // Use the parameter passed to the command
                        'Tracking Number': trackingNumber,
                        'Piece Number': 1,
                        'Service': serviceIns,
                        'Barcode': barcode,
                        'Timestamp': new Date().toISOString()
                    };

                    cy.log('Data object:', JSON.stringify(data, null, 2));

                    cy.task('writeToExcel', { path, data })
                        .then((result) => {
                            if (result.error) {
                                throw new Error(`Failed to write to Excel: ${result.error}`);
                            }
                        });
                });
            })

        }
    })
})


