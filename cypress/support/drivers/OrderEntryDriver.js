import OrderEntry_Functional from '../../fixtures/orderentry/jsons/OrderEntry_Functional.json'
import OrderEntry_E2E from '../../fixtures/orderentry/jsons/OrderEntry_E2E.json'


export default class OrderEntryDriver {

    orderEntryAppDriver(testingType, todaysDate) {
        var jsonfile, ranvalue
        if (testingType == 'Functional') {
            jsonfile = OrderEntry_Functional
        }
        else {
            jsonfile = OrderEntry_E2E
        }
        beforeEach(function () {
            cy.clearCookies()
            // Cypress.Cookies.defaults({ preserve: ["Bearer"] })
            //ranvalue = 0
        })

        //iterate through jsonfile testcases
        jsonfile.testcases.forEach((tc) => {
            it(tc.testname, function () {
                if (testingType == "E2E") {
                    cy.fixture('/orderentry/jsons/' + tc.jsonname).then((data) => {
                        cy.log("Currently executing testcase: " + tc.jsonname)
                        cy.launchUrl();
                        cy.login();
                        cy.addLocation(data.locationId);
                        cy.click_CreateOrder().then(() => {
                            cy.add_Customer(tc.jsonname)
                            cy.add_DueDate()
                            let count = data.productInfo.length
                            for (let i = 0; i < count; i++) {
                                cy.select_Product(tc.jsonname, i).then(() => {
                                    cy.upload_File(tc.jsonname, i).then(() => {
                                        cy.click_Setup_Project().then(() => {
                                            if (data.documents[i].fileName.includes('ppt')) {
                                                cy.select_PPT_Handout(tc.jsonname, i)
                                            }
                                            else {
                                                cy.file_Conversion(tc.jsonname, i)
                                            }

                                            if (data.documents[i].normalization != "Don't convert - Keep this size") {
                                                cy.select_PrintProperties(tc.jsonname, i).then(() => {
                                                    cy.select_FinishingProperties(tc.jsonname, i).then(() => {
                                                       //cy.select_Tabs(tc.jsonname, i).then(() => {
                                                        //cy.select_Blanksheets(tc.jsonname, i)
                                                        //})
                                                        cy.updateQuantity(tc.jsonname, i)
                                                    })

                                                })
                                            }

                                        })
                                    })
                                })
                            }

                        cy.click_AddToOrder().then(() => {
                                cy.click_SubmitOrder(tc, todaysDate)
                            })

                        })
                    })
                }
            })

            //}


        })
        afterEach(function () {
            cy.logout()
            //cy.clearCookies();
            //  Cypress.Cookies.preserveOnce('Bearer')
            // Cypress.Cookies.preserveOnce('session_id', 'remember_token')

        })
        after(function () {

        })


    }

}


