import ExecuteFunction from '../../fixtures/OrderMgmt/ExecuteFunction.json'

export default class OrderMgmtDriver {



    OrderMgmtAppDriver() {
        before("Pre execution action", function () {
            //cy.loginOktaApiFuse()
            //cy.clearCookies();
            // cy.OrderMgmtAPIService()
            //cy.launchUrl()
            //cy.loginOSC()
            // it("LoginOkta", () => {
            //         cy.loginOktaApiFuse()

            //          cy.viewport(1900, 1200)

            //         cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/login')
            //        cy.wait(100000);
            //         cy.get('body').find('#custom-input-0',{timeout:150000}).should('be.visible')
            //     

            //      })

            cy.url().then(($url) => {
                if ($url.includes('select-location')) {
                    cy.selectlocation()
                    cy.selectorderManagement()
                } else {
                    cy.loginOktaApiFuse()
                    cy.selectorderManagement()
                }
            })



        })


        for (let tc of ExecuteFunction.testcases) {

            beforeEach('it runs before starting of each testcase', function () {
                cy.log("Action currently running " + tc.actionname)
                Cypress.Cookies.preserveOnce('Bearer')
                Cypress.on('uncaught:exception', (err, runnable) => {
                    // returning false here prevents Cypress from
                    // failing the test
                    return false
                })


            })

            it(tc.actionname, function () {
                //cy.log(tc.actionname)
                switch (tc.actionname) {
                    case "New_login":
                        //cy.LoginOkta();
                        cy.loginOktaApiFuse();
                        cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/login')
                        //cy.wait(90000);
                        cy.get('body').find('#custom-input-0', { timeout: 150000 }).should('be.visible')
                        cy.log("Login Done");
                        break;
                    case "search":
                        //cy.loginOktaApiFuse()
                        cy.validateHeader()
                        cy.validateSearchDropdown()
                        cy.validatesearchOptions_placeholders()
                        cy.validate_calendarsdaterange()

                        cy.order_search(tc.file)
                        // cy.order_search_header_validation()
                        // cy.order_search_field_validation(tc.file)
                        // cy.phone_search()
                        // cy.store_search()
                        // cy.name_search()
                        cy.order_search_field_validation(tc.file)
                        break;

                    case "notes":
                        cy.notes_container_validation(tc.file)
                        break;

                    case "forcecomplete":
                        cy.order_search(tc.file)
                        cy.navigate_detailscreen()
                        cy.select_action('7')
                        cy.force_complete_popupbox()
                        cy.Nobutton_functionality("forcecomplete")
                        cy.select_action('7')
                        cy.force_complete_yesbutton()
                        cy.action_sucess_message("forcecomplete")
                        cy.count_joblines()
                        cy.status_at_detailscreen("TENDERED")
                        cy.navigate_back()
                        cy.order_search(tc.file)
                        cy.status_at_searchscreen_order_line("SHIPPED")
                        cy.expand_drilldown()
                        cy.status_at_searchscreen_drilldown("Shipped")
                        break;


                    case "cancel":
                        cy.order_search(tc.file)
                        cy.navigate_detailscreen()
                        cy.capture_JobGTN()
                        cy.select_action('3')

                        cy.cancel_modal_popup()
                        cy.cancel_reason_dropdown_button_enable()
                        cy.Nobutton_functionality("cancel")
                        cy.select_action('3')
                        cy.cancel_Yes_button()
                        cy.action_sucess_message("cancel")
                        cy.count_joblines()
                        cy.status_at_detailscreen(" CANCELLED ")
                        cy.switch_activity_tab()
                        cy.Activity_validation("cancel")
                        cy.navigate_invoice_screen()
                        cy.cancel_invoice_screen()
                        cy.navigate_back()
                        cy.order_search(tc.file)
                        cy.status_at_searchscreen_order_line("CANCELLED")
                        cy.expand_drilldown()
                        cy.status_at_searchscreen_drilldown("Cancelled")

                        break;

                    case "resend":

                        cy.order_search(tc.file)
                        cy.navigate_detailscreen()
                        cy.capture_JobGTN()
                        cy.select_action('6')
                        cy.action_sucess_message("resend")
                        cy.count_joblines()
                        cy.status_at_detailscreen("CANCELLED")
                        //cy.switch_activity_tab()
                        //cy.count_activity()
                        ///cy.Activity_validation("resend")
                        cy.navigate_back()
                        cy.order_search_after_action(tc.file)
                        cy.status_at_searchscreen_order_line("INCOMING")
                        cy.expand_drilldown()
                        cy.status_at_searchscreen_drilldown(" Incoming ")
                        cy.navigate_detailscreen()
                        cy.new_line_status("INCOMING")

                        break;

                    case "reassign":
                        cy.order_search(tc.file)
                        cy.navigate_detailscreen()
                        cy.capture_JobGTN()
                        //cy.select_action('4')
                        // cy.reassign_header()
                        //cy.enter_location('1343')
                        break;


                    case "redo":
                        cy.order_search(tc.file)
                        cy.navigate_detailscreen()
                        cy.select_action('7')
                        cy.force_complete_yesbutton()
                        cy.action_sucess_message("forcecomplete")
                        cy.count_joblines()
                        cy.status_at_detailscreen("TENDERED")
                        cy.select_action('5')
                        cy.redo_modalbox()
                        cy.Nobutton_functionality("redo")
                        cy.select_action('5')
                        cy.redo_yesButton()
                        cy.action_sucess_message("redo")
                        cy.capture_currentdate()
                        cy.switch_activity_tab()
                        cy.Activity_validation("redo")
                        cy.switch_detailscreen()
                        cy.addedNotes_action("redo")



                        break;

                    case "productiondrilldown":
                        cy.order_search(tc.file)
                        cy.navigate_detailscreen()
                        cy.expand_prodDrilldown()
                        cy.fetch_productfeatures(tc.file)
                        //cy.navigate_back()
                        break;



















                }
            })

        }





    }
}





