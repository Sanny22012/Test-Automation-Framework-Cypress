/*
Read RTShip_TC.json for tc need to be run
Read corresponding tc json matching with tc id
This class will iterate all tc need to be executed in RTShip application
*/

import RTShip_Functional from '../../fixtures/rtship/jsons/RTShip_Functional.json'
import RTShip_E2E from '../../fixtures/rtship/jsons/RTShip_E2E.json'
import RTShip_E2E_Batch2 from '../../fixtures/rtship/jsons/RTShip_E2E_Batch2.json'

import "cypress-localstorage-commands"


export default class RTShipDriver {

    rtShipAppDriver(testingType, todaysDate) {
        var jsonfile, ranvalue
        var a = []
        ranvalue = 0
        if (testingType == 'Functional') {
            jsonfile = RTShip_Functional
        }
        else if (testingType == 'E2E'){
            jsonfile = RTShip_E2E
        }
        else if (testingType == 'E2E_Batch2'){
            jsonfile = RTShip_E2E_Batch2
        }

        beforeEach(() => {
            cy.restoreLocalStorage();
            cy.clearCookies()
            Cypress.Cookies.defaults({ preserve: ["Bearer"] })
            ranvalue = 0
        });
        afterEach(() => {
            cy.saveLocalStorage();
        });
                //iterate through jsonfile testcases
        for (let tc of jsonfile.testcases) {
            it(tc.testname, function () {

                var level = Cypress.env('level');
                var tab = Cypress.env('tab'); 
                if (testingType == "E2E" && level == "L3" && tab == "Parcel") {
                    cy.fixture('/rtship/jsons/' + tc.jsonname).then((data) => {
                        cy.log("Currently executing testcase: " + tc.jsonname)
                        const actionString = data.sposRequest.testcase.action;

                        // Check if action is a valid string before splitting
                        if (actionString && typeof actionString === 'string') {
                            const actions = actionString.split(',');
                    
                            actions.forEach((action) => {
                                cy.log("The action going to execute is: " + action);
                             
                                switch (action) {
                                    case "login":
                                    cy.loginOktaApiFuse()
                                    cy.viewport(1000,1000)
                                    //cy.launchUrl()
                                    cy.launchUrl()
                                    //cy.login();
                                    cy.log("Login done");
                                    cy.wait(5000)
                                    break;

                                    case "add_Location":
                                        cy.addLocation(data.sposRequest.locationId);
                                        cy.log("Add location done")
                                        cy.xpath("(//button[.//span[normalize-space()='UPDATE']])[2]").click({force: true})
                                        break;

                                    case "ParcelManagement":
                                    cy.ParcelManagement(tc.jsonname)
                                    break;

                                    case "select_Inbound":
                                    cy.select_Inbound(tc.jsonname)
                                    break;
                                                                       
   
                }
            }
        )
    }
})
}

                //var level = Cypress.env('level');
                else if (testingType == "E2E" && level == "L3") {
                    cy.fixture('/rtship/jsons/' + tc.jsonname).then((data) => {
                        cy.log("Currently executing testcase: " + tc.jsonname)
                        //Here You have to copy
                        cy.loginOktaApiFuse()
                        cy.viewport(1000, 1000)
                        cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/login')
                        cy.wait(2000);
                        cy.addLocation(data.sposRequest.locationId).then(() => {
                            ranvalue++;
                        })
                        //var gets =cy.intercept({method:'GET'}, {url:'/openshipments'}).as('gets');
                        cy.wait(3000)
                        // cy.final_Shipment_Pickup_Toggle(data.sposRequest.locationtype)// - once pickup is available we need to enable this comment
                        //  cy.wait(3000)
                        cy.get('body').then(($body) => {
                            if ($body.find('div[class="badge low-purple normal show-count"]:visible').length > 0) {
                                cy.gotoCheckout().then(() => {
                                    cy.Action_Remove_all_clk().then(() => {
                                        ranvalue++;
                                    })

                                })

                            }
                            else {
                                cy.log('Item is zero')
                                ranvalue++;
                            }
                        })

                        if (data.sposRequest.hasOwnProperty('shipmentrequest')) {
                            // cy.reload()
                            cy.selectCreateShipment(tc.jsonname).then(() => {
                                cy.select_Payment(tc.jsonname).then(() => {
                                    ranvalue++;
                                    cy.select_Recipientinfo(tc.jsonname).then(() => {
                                        ranvalue++;
                                        cy.select_Packaging(tc.jsonname).then(() => {
                                            ranvalue++;
                                            cy.select_Deliveryservice(tc.jsonname).then(() => {
                                                ranvalue++;
                                                cy.select_Customerinfo(tc.jsonname).then(() => {
                                                    ranvalue++;
                                                    cy.select_Shipperinfo(tc.jsonname).then(() => {
                                                        ranvalue++;
                                                        // cy.shipment_Final_Payment(tc.jsonname).then(() =>{
                                                        //     ranvalue++;
                                                        // cy.Receipt_Modal_Print_clk(tc.jsonname).then(() => {
                                                        //     ranvalue++;
                                                        // })
                                                        //})
                                                        /*cy.gotoCheckout().then(() => {
                                                           //cy.wait(100000)
                                                           cy.get('edl-table-column.item-description', { timeout: 7000 }).eq(1).invoke('text').then((transactionid) => {
                                                               cy.log("transaction id is: " + transactionid)
                                                           });
                                                          
                                                       })*/
                                                        // cy.verify_shipmentdetails(tc.jsonname);
                                                    })
                                                })
                                            })
                                        })

                                    })
                                })

                            })
                        }
                        else {
                            ranvalue = 10
                            cy.gotoCheckout()
                        }

                        cy.Add_Multiple_Merchandise_Items(tc.jsonname).then(() => {
                            cy.log("Retail ranval is: " + ranvalue)
                            ranvalue++
                            cy.enter_Discount(tc.jsonname).then(() => {
                                ranvalue++
                                cy.shipment_Final_Payment(tc, todaysDate).then(() => {
                                    ranvalue++
                                })
                            })
                            //cy.logout()

                        })
                        // cy.logout()
                    })

                }
                else if (testingType == "E2E_Batch2" && level == "L3") {
                    cy.fixture('/rtship/jsons/' + tc.jsonname).then((data) => {
                        cy.log("Currently executing testcase: " + tc.jsonname)
                        //Here You have to copy
                        cy.loginOktaApiFuse()
                        cy.viewport(1000, 1000)
                        cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/login')
                        cy.wait(2000);
                        // cy.addLocation(data.sposRequest.locationId).then(() => {
                        //     ranvalue++;
                        // })
                        //var gets =cy.intercept({method:'GET'}, {url:'/openshipments'}).as('gets');
                        cy.wait(3000)
                        // cy.final_Shipment_Pickup_Toggle(data.sposRequest.locationtype)// - once pickup is available we need to enable this comment
                        //  cy.wait(3000)
                        cy.get('body').then(($body) => {
                            if ($body.find('div[class="badge low-purple normal show-count"]:visible').length > 0) {
                                cy.gotoCheckout().then(() => {
                                    cy.Action_Remove_all_clk().then(() => {
                                        ranvalue++;
                                    })

                                })

                            }
                            else {
                                cy.log('Item is zero')
                                ranvalue++;
                            }
                        })

                        if (data.sposRequest.hasOwnProperty('shipmentrequest')) {
                            // cy.reload()
                            cy.selectCreateShipment(tc.jsonname).then(() => {
                                cy.select_Payment(tc.jsonname).then(() => {
                                    ranvalue++;
                                    cy.select_Recipientinfo(tc.jsonname).then(() => {
                                        ranvalue++;
                                        cy.select_Packaging(tc.jsonname).then(() => {
                                            ranvalue++;
                                            cy.select_Deliveryservice(tc.jsonname).then(() => {
                                                ranvalue++;
                                                cy.select_Customerinfo(tc.jsonname).then(() => {
                                                    ranvalue++;
                                                    cy.select_Shipperinfo(tc.jsonname).then(() => {
                                                        ranvalue++;
                                                        // cy.shipment_Final_Payment(tc.jsonname).then(() =>{
                                                        //     ranvalue++;
                                                        // cy.Receipt_Modal_Print_clk(tc.jsonname).then(() => {
                                                        //     ranvalue++;
                                                        // })
                                                        //})
                                                        /*cy.gotoCheckout().then(() => {
                                                           //cy.wait(100000)
                                                           cy.get('edl-table-column.item-description', { timeout: 7000 }).eq(1).invoke('text').then((transactionid) => {
                                                               cy.log("transaction id is: " + transactionid)
                                                           });
                                                          
                                                       })*/
                                                        // cy.verify_shipmentdetails(tc.jsonname);
                                                    })
                                                })
                                            })
                                        })

                                    })
                                })

                            })
                        }
                        else {
                            ranvalue = 10
                            cy.gotoCheckout()
                        }

                        cy.Add_Multiple_Merchandise_Items(tc.jsonname).then(() => {
                            cy.log("Retail ranval is: " + ranvalue)
                            ranvalue++
                            cy.enter_Discount(tc.jsonname).then(() => {
                                ranvalue++
                                cy.shipment_Final_Payment(tc, todaysDate).then(() => {
                                    ranvalue++
                                })
                            })
                            //cy.logout()

                        })
                        // cy.logout()
                    })

                }
                else if (testingType == "E2E" && level == "L1") {

                    cy.fixture('/rtship/jsons/' + tc.jsonname).then((data) => {
                        cy.log("Currently executing testcase: " + tc.jsonname)
                        cy.loginOktaApiFuse()
                        cy.viewport(1000, 1250)
                        cy.visit('https://fuse-order-entry-dev.devapp.paas.fedex.com/oe/login')
                        cy.wait(5000);
                        cy.addLocation(data.sposRequest.locationId).then(() => {
                            ranvalue++;
                        })
                        // cy.wait(3000)
                        cy.final_Shipment_Pickup_Toggle(data.sposRequest.locationtype)
                        // cy.wait(10000)
                        cy.get('body').then(($body) => {
                            if ($body.find('div[class="badge low-purple normal show-count"]:visible').length > 0) {
                                cy.gotoCheckout().then(() => {
                                    cy.Action_Remove_all_clk().then(() => {
                                        ranvalue++;
                                    })

                                })

                            }
                            else {
                                cy.log('Item is zero')
                                ranvalue++;
                            }
                        })

                        if (data.sposRequest.hasOwnProperty('shipmentrequest')) {
                            // cy.reload()
                            cy.selectCreateShipment().then(() => {
                                cy.select_Payment(tc.jsonname).then(() => {
                                    ranvalue++;
                                    cy.select_Recipientinfo(tc.jsonname).then(() => {
                                        ranvalue++;
                                        cy.select_Packaging(tc.jsonname).then(() => {
                                            ranvalue++;
                                            cy.select_Deliveryservice(tc.jsonname).then(() => {
                                                ranvalue++;
                                                cy.select_Customerinfo(tc.jsonname).then(() => {
                                                    ranvalue++;
                                                    cy.select_Shipperinfo(tc.jsonname).then(() => {
                                                        ranvalue++;
                                                        // cy.shipment_Final_Payment(tc.jsonname).then(() =>{
                                                        //     ranvalue++;
                                                        // cy.Receipt_Modal_Print_clk(tc.jsonname).then(() => {
                                                        //     ranvalue++;
                                                        // })
                                                        //})
                                                        /*cy.gotoCheckout().then(() => {
                                                           //cy.wait(100000)
                                                           cy.get('edl-table-column.item-description', { timeout: 7000 }).eq(1).invoke('text').then((transactionid) => {
                                                               cy.log("transaction id is: " + transactionid)
                                                           });
                                                          
                                                       })*/
                                                        // cy.verify_shipmentdetails(tc.jsonname);
                                                    })
                                                })
                                            })
                                        })
                                    })
                                })

                            })
                        }
                        else {
                            ranvalue = 10
                            cy.gotoCheckout()
                        }

                        cy.Add_Multiple_Merchandise_Items(tc.jsonname).then(() => {
                            cy.log("Retail ranval is: " + ranvalue)
                            ranvalue++
                            cy.enter_Discount(tc.jsonname).then(() => {
                                ranvalue++
                                cy.shipment_Final_Payment(tc, todaysDate).then(() => {
                                    ranvalue++
                                })
                            })
                            //cy.logout()

                        })
                        // cy.logout()
                    })


                }
                else if (testingType == "E2E" && level == "L6") {

                    cy.fixture('/rtship/jsons/' + tc.jsonname).then((data) => {
                        cy.log("Currently executing testcase: " + tc.jsonname)
                        //Here You have to copy
                        cy.loginOktaApiFuse()
                        cy.viewport(1000, 1250)
                        cy.visit('https://fuse-order-entry-staging.app.paas.fedex.com/oe/')
                        cy.wait(5000);
                        cy.addLocation(data.sposRequest.locationId).then(() => {
                            ranvalue++;
                        })
                        // cy.wait(3000)
                        cy.final_Shipment_Pickup_Toggle(data.sposRequest.locationtype)
                        // cy.wait(10000)
                        cy.get('body').then(($body) => {
                            if ($body.find('div[class="badge low-purple normal show-count"]:visible').length > 0) {
                                cy.gotoCheckout().then(() => {
                                    cy.Action_Remove_all_clk().then(() => {
                                        ranvalue++;
                                    })

                                })

                            }
                            else {
                                cy.log('Item is zero')
                                ranvalue++;
                            }
                        })

                        if (data.sposRequest.hasOwnProperty('shipmentrequest')) {
                            // cy.reload()
                            cy.selectCreateShipment().then(() => {
                                cy.select_Payment(tc.jsonname).then(() => {
                                    ranvalue++;
                                    cy.select_Recipientinfo(tc.jsonname).then(() => {
                                        ranvalue++;
                                        cy.select_Packaging(tc.jsonname).then(() => {
                                            ranvalue++;
                                            cy.select_Deliveryservice(tc.jsonname).then(() => {
                                                ranvalue++;
                                                cy.select_Customerinfo(tc.jsonname).then(() => {
                                                    ranvalue++;
                                                    cy.select_Shipperinfo(tc.jsonname).then(() => {
                                                        ranvalue++;
                                                        // cy.shipment_Final_Payment(tc.jsonname).then(() =>{
                                                        //     ranvalue++;
                                                        // cy.Receipt_Modal_Print_clk(tc.jsonname).then(() => {
                                                        //     ranvalue++;
                                                        // })
                                                        //})
                                                        /*cy.gotoCheckout().then(() => {
                                                           //cy.wait(100000)
                                                           cy.get('edl-table-column.item-description', { timeout: 7000 }).eq(1).invoke('text').then((transactionid) => {
                                                               cy.log("transaction id is: " + transactionid)
                                                           });
                                                          
                                                       })*/
                                                        // cy.verify_shipmentdetails(tc.jsonname);
                                                    })
                                                })
                                            })
                                        })
                                    })
                                })

                            })
                        } else {
                            ranvalue = 10
                            cy.gotoCheckout()
                        }

                        cy.Add_Multiple_Merchandise_Items(tc.jsonname).then(() => {
                            cy.log("Retail ranval is: " + ranvalue)
                            ranvalue++
                            cy.enter_Discount(tc.jsonname).then(() => {
                                ranvalue++
                                cy.shipment_Final_Payment(tc, todaysDate).then(() => {
                                    ranvalue++
                                })
                            })
                            //cy.logout()

                        })
                        // cy.logout()
                    })


                }

                else {
                    cy.fixture('/rtship/jsons/' + tc.jsonname).then((data) => {
                        //iterate through action
                        for (let action of data.action.split(',')) {

                            // for (let action of data.action.split(',')) {
                        cy.log("The action going to execute is: " + action);

                            switch (action) {
                                case "Testdata":
                                    cy.createAPIShipment(data.shipment)
                                    break;

                                case "login":
                                    //cy.launchUrl()
                                    cy.login();
                                    cy.log("Login done");
                                    break;

                                case "new_login":
                                    cy.loginOktaApiFuse();  
                                    cy.viewport(1024, 768)                                  
                                    cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/login')
                                    cy.wait(3000);
                                    cy.log("Login completed");
                                    break;
                                case "Billable_Stamp":
                                    //cy.checkStatusTwoHundred('validationforgroundTeam.xml')
                                    cy.Billable_Stamp()                                    
                                    break;

                                case "Accept_EXpress_Shipment":
                                    //cy.checkStatusTwoHundred('validationforgroundTeam.xml')
                                    cy.Accept_Express_Shipment()                                    
                                    break;

                                case "Accept_Ground_Shipment":                                        
                                    cy.Accept_Ground_Shipment()
                                    break;
                                case "Accept_EXP&Ground_Shipment":
                                    //cy.checkStatusTwoHundred('validationforgroundTeam.xml')
                                    cy.Accept_Express_Shipment()
                                    cy.wait(4000)
                                    cy.Accept_Ground_Shipment()
                                    break;
                                case "HalEntry_E2E_Flow":
                                    cy.Accept_Express_Shipment()
                                    cy.wait(10000)
                                    cy.HalEntry_E2E_Flow() 
                                    cy.inventoryLog_Validation()  //--for demo added this methiod                                 
                                    break;

                                case "HalEntry_E2E_Flow_Error_Validation":                                    
                                    cy.Error_Validation_HalEntry()
                                    break;

                                case "Hal_DailyScan_Flow":                                    
                                    cy.daily_Scan_Flow()                                    
                                    break;
                                
                                case "DailyScan_Add_Multiple_Shipments":
                                    cy.GenerateBothBarcodes_mulitpleTimes()
                                    cy.addMultiple_shipment_DailyScan()                                                                        
                                    break;

                                case "HalEntry_InventoryLogValidation_ExtendExpiryDate":                                                                      
                                     cy.Accept_Express_Shipment()
                                     cy.wait(14000)                                     
                                     cy.inventoryLog_Validation()
                                     cy.goTo_DashBoard()                                                                       
                                     break;
                                
                                case "InventoryLog_Validation":
                                    cy.Validate_trkNo_EditShelf_then_AddToReleaseTable_Delete()
                                     cy.goTo_DashBoard()
                                    break;

                                case "addMultiple_shipments_validateMaxLimit_acceptPreFlow":
                                    cy.Generate_Multi_GroundShipment('DOM_EXP_ASR.xml')
                                    //cy.Generate_Multi_GroundShipment('Ground_DSR.xml') 
                                    cy.addGroundTrackingno_Api()
                                    break;

                                case "ReleaseFlow_Validation":
                                    // cy.GenerateBothBarcodes_mulitpleTimes()
                                    cy.ReleaseShipmentValidation()
                                   // cy.Generate_Multi_GroundShipment('DOMEXP_Fedex2D.xml')
                                    break;

                                case "GenerateMixed_Barcode":
                                    cy.GenerateBothBarcodes_mulitpleTimes()                                    
                                    break;

                                case "Print_Mobile_flow":
                                    cy.Go_to_PrintMobileLabel()                   // FRT feature covered
                                    break;    
                                    
                                    case "verify_deleteshipment_PreMeteredFlow":  // accept premetered flow  
                                    cy.click_shipmentLog()
                                    cy.delete_AcceptPremetered_FirstTrkNo();                                    
                                    break;
                                case "verify_deleteshipment":                      // Domestic Shipment
                                    cy.click_shipmentLog()                                    
                                    cy.verify_deleteshipmentlog()
                                    break;

                                case "Modify_Domestic_Shipment":                  // Modify FLow for Domestic Shipment
                                    cy.click_shipmentLog()                                    
                                    cy.Modify_Domestic_Shipment_Flow()
                                    break;
                                case "add_Location":
                                    cy.log("Add location done " +data.locationid)
                                 //    const location= data.locationId;
                                    cy.addLocation(data.locationid)
                                   // cy.addLocation();
                                    
                                    break;

                                case "print_Order":
                                    cy.Select_CreateOrder()
                                    break;

                                case "upload_File":
                                    cy.Upload_File()
                                    break;

                                case "add_Barcode":
                                    cy.addTrackingno();
                                    cy.log("Premetered done");
                                    break;

                                case "validate_invalidtracking":
                                    cy.gotoAcceptPremetered()
                                    cy.invalid_Trackinginput()
                                    cy.wrong_Trackinginput()
                                    break;

                                case "validate_packedby":
                                    cy.gotoAcceptPremetered()
                                    cy.verify_packedby_diffloc()
                                    break;

                                case "validate_labeltoprint":
                                    cy.gotoAcceptPremetered()
                                    cy.verify_grdlabeltoprint()
                                    cy.verify_explabeltoprint()
                                    cy.verify_expgndcombinelabeltoprint()
                                    break;

                                case "validate_ElementsUI":
                                    cy.gotoAcceptPremetered();
                                    cy.validate_Premetered_UItext();
                                    cy.validate_actionsdropdownUItext()
                                    break;

                                case "validate_pckgacceptedErrormsg":
                                    cy.gotoAcceptPremetered();
                                    cy.validate_PckgAccepted_Already()
                                    break;

                                case "validate_removeundo":
                                    cy.gotoAcceptPremetered();
                                    cy.verify_removeundo()
                                    break;

                                case "verify_searchtracking":
                                    cy.click_shipmentLog()
                                    cy.search_rowcountchange()
                                    cy.incorrect_trackingsearch()
                                    // cy.validate_ascdescorder();
                                    //cy.logout()
                                    break;

                                case "validate_ascdec":
                                    cy.click_shipmentLog()
                                    cy.validate_ascdescorder();
                                    // cy.logout()
                                    break;

                                case "verify_diffpckglog":   // API ----------------
                                    cy.click_shipmentLog()
                                    cy.grdpckg_options()
                                    cy.exppckg_options()
                                    cy.logout()
                                    break;
                                
                                case "verify_pagination":
                                    cy.click_shipmentLog()
                                    cy.pagination_dropdown()
                                    cy.verify_nextprevpageicon()
                                    cy.logout()
                                    break;

                                case "verify_datetimelog":
                                    cy.click_shipmentLog()
                                    cy.verify_4daysrecord()
                                    //cy.verify_pckgaddedtime()
                                    //cy.logout()
                                    break;

                                /*case "create_MutlipleShipment":
                                    cy.createMultipleShipment(data.createOpenShipment.shipment, data.createOpenShipment.count);
                                    break;*/

                                case "add_MultipleBarcode":
                                    // cy.addMultiple_Tracking(data.count);
                                    break;

                                case "validate_AcceptPackage_Scenarios":
                                    cy.validate_AcceptPackage_Scenarios(data);
                                    cy.logout();
                                    break;

                                case "verify_HAL_Popup_Errormsgs":
                                    cy.verify_HAL_Popup_Errormsgs();
                                    break;

                                case "verify_US_Domestic_HAL":
                                    cy.verify_US_Domestic_HAL();
                                    break;

                                case "verify_International_HAL":
                                    cy.verify_International_HAL();
                                    break;

                                case "verify_International_Half_Astra":
                                    cy.verify_International_Half_Astra();
                                    break;

                                case "validate_Receipt_Options":
                                    cy.receipt_Options_Validations();
                                    break;

                                case "validate_Print_Receipt":
                                    cy.check_PrintReceipt();
                                    break;

                                case 'validate_Dashboard':
                                    cy.Validate_Dashboard(tc.jsonname, data)

                                    break;
                                case "Verify_startshipmentpayment_UItext":
                                    cy.selectCreateShipment()
                                    cy.VerifyStartShipment_paymentUItext(tc.jsonname)
                                    // cy.select_payment(tc.jsonname)
                                    break;

                                case "Verify_startshipmentrecpinfo_UItext":
                                    cy.selectCreateShipment()
                                    cy.select_Payment(tc.jsonname)
                                    cy.VerifyStartShipment_recipientUItext(tc.jsonname)
                                    break;

                                case "Verify_startshipmentpackaging_UItext":
                                    cy.selectCreateShipment()
                                    cy.select_Payment(tc.jsonname)
                                    cy.select_Recipientinfo(tc.jsonname)
                                    cy.verifyStartShipment_packagingUItext(tc.jsonname)
                                    break;

                                case "Verify_startshipmentdelivery_UItext":
                                    cy.selectCreateShipment()
                                    cy.select_Payment(tc.jsonname)
                                    cy.select_Recipientinfo(tc.jsonname)
                                    cy.select_Packaging(tc.jsonname)
                                    cy.verifyStartShipment_deliveryUItext(tc.jsonname)
                                    break;

                                case "Verify_startshipmentcustomer_UItext":
                                    cy.selectCreateShipment()
                                    cy.select_payment(tc.jsonname)
                                    cy.select_Recipientinfo(tc.jsonname)
                                    cy.select_packaging(tc.jsonname)
                                    cy.select_Deliveryservice(tc.jsonname)
                                    cy.verifyStartShipment_customerUItext(tc.jsonname)
                                    break


                            }
                        }
                    })

                }
            })



        }
        /* afterEach(function () {
             a.push(ranvalue)
             cy.clearCookies()
         })*/
        after(function () {
            cy.log("index values: " + a)
            let i = 0
            for (let tc of jsonfile.testcases) {
                cy.updateStatus(testingType, todaysDate, tc, a[i++])
            }
        })


    }
    returnUItext(jsonvalue) {
        var jsondata = ["SHIPPER", "RECIPIENT", "THIRD PARTY", "CASH", "CHECK", "Customer Packed/Prepacked", "FedEx FIRST OVERNIGHT", "FedEx STANDARD OVERNIGHT", "FedEx PRIORITY OVERNIGHT", "FedEx 2DAY", "FedEx 2DAY AM", "FedEx EXPRESS SAVER"]
        var UIdata = ["Shipper", "Recipient", "Third Party", "Cash", "Check", "Customer packed/ Prepacked ", "FedEx First Overnight", "FedEx Standard Overnight", "FedEx Priority Overnight", "FedEx 2Day", "FedEx 2Day AM", "FedEx Express Saver"]
        var uitext;
        for (var i = 0; i < jsondata.length; i++) {
            if (jsondata[i] == jsonvalue) {
                cy.log("UI matched value is " + UIdata[i])
                uitext = UIdata[i];
            }
        }
        return uitext;
    }

}


