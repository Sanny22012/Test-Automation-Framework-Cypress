/*
Read Checkout_TC.json for tc need to be run
Read corresponding tc json matching with tc id
This class will iterate all tc need to be executed in Checkout application
*/

import Checkout_TC from "../../fixtures/checkout/Checkout_TC.json";
import Checkout_FR from "../../fixtures/checkout/Checkout_TC_FR.json";
import Checkout_Smoke from "../../fixtures/checkout/Checkout_TC_Smoke.json";
import "cypress-localstorage-commands"
export default class CheckoutDriver {
  checkoutAppDriver(testingType, todaysDate) {
    var jsonfile, ranvalue;
    var a = [];
    ranvalue = 0;
    if (testingType == "Functional") {
      jsonfile = Checkout_TC;
    } else if (testingType == "FR") {
      jsonfile = Checkout_FR;
    } else if (testingType == "Smoke") {
      jsonfile = Checkout_Smoke;
    }
    beforeEach(() => {
      cy.restoreLocalStorage();
       cy.clearCookies()
       //cy.viewport(768,768)
       Cypress.Cookies.defaults({ preserve: ["Bearer"] })
       ranvalue = 0
   });
   afterEach(() => {
       cy.saveLocalStorage();
   });


   it("LoginOkta", () => {
       cy.loginOktaApiFuse()

       //cy.viewport(1900, 1600)

       cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/login')
       cy.wait(100000)

   })

    for (let tc of jsonfile.testcases) {
      beforeEach("it runs before starting of each testcase", function () {
        //cy.clearCookies();
        // cy.launchUrl();
        //cy.log("The testcase currently executing: " + tc.testcaseid);
      });

      it(tc.testname, function () {
        cy.log(tc.jsonname);
        cy.fixture("/checkout/" + tc.jsonname).then((data) => {
          for (let action of data.sposRequest.action.split(",")) {
            cy.log(
              "The action going to execute is: " + action + "_" + tc.jsonname
            );

            switch (action) {
              case "login":
                cy.launchUrl();
                // cy.visit('https://testsso.secure.fedex.com/oe/')
                cy.login();
                cy.log("Login done");
                break;
              case "New_login":
                //cy.LoginOkta();
                cy.loginOktaApiFuse();
                cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/login')
                cy.wait(90000);

                cy.log("Login Done");
                break;

              case "add_Location":
                cy.fixture("/checkout/" + tc.jsonname).then((data) => {
                  cy.addLocation(data.sposRequest.locationId);
                  cy.log("Add location done");
                  cy.wait(50000);
                });
                break;

              case "Verify_UItext":
                cy.gotoCheckout();
                cy.all_object_assert_validation();
                break;

              case "Clk_Checkout_assrt":
                cy.gotoCheckout();
                cy.all_object_assert_validation();
                break;

              case "sku_add_valdn":
                cy.gotoCheckout();
                cy.SKU_Modal_assertion();
                cy.Action_Additem_clk();
                cy.sku_enter(data.sposRequest.merchandiseRequest[0].skuCd);
                cy.Add_to_cart_btn_clk();
              //  cy.Validate_afterskuadded(data.merchandiseRequest[0].skuCd)

              case "Sku_Close":
                cy.gotoCheckout();
                cy.SKU_Modal_assertion();
                cy.Action_Additem_clk();
                cy.sku_enter(data.sposRequest.merchandiseRequest[0].skuCd);
                cy.Sku_modal_close();
                break;

              case "sku_add":
                cy.Action_Additem_clk();
                cy.sku_enter(data.sposRequest.merchandiseRequest[0].skuCd);
                cy.Add_to_cart_btn_clk();
                break;
              case "payoption_validation":
                cy.gotoCheckout();
                cy.Payment_modal_assertion();
                break;

              case "verify_cardaddress":
                cy.gotoCheckout();
                cy.verify_cardaddrvalidation(
                  data.sposRequest.merchandiseRequest[0].skuCd
                );
                cy.AVM_Ctry_Drpdwn_clk_canada();
                cy.AVM_Ctry_Drpdwn_clk_US();
                break;

              case "verify_discount":
                cy.gotoCheckout();
                cy.Customer_Sat_tab_assertion(
                  data.sposRequest.merchandiseRequest[0].skuCd
                );
                cy.Discoutn_tab_assertion(
                  data.sposRequest.merchandiseRequest[0].skuCd
                );
                break;

              case "shipment":
                cy.create_Shipment();
                cy.verify_itemcarddetailsUItext();
                cy.verify_shipmentdetails();
                break;

              case "add_MutlipleRetailitem":
                cy.gotoCheckout();
                cy.Add_Multiple_Merchandise_Items_chkot(tc.jsonname);
                cy.log("Adding multiple items to cart is successful");
                break;

             case "mps_cart_vald":
                  cy.mps_cart_vald(tc.jsonname);
                  break;

            

              case "Action_ViewCart":
                cy.click_viewcart();
                //cy.verify_viewcartUItext();
                //cy.Add_and_View_item_detail();
               // cy.Action_ViewCart();
                break;
              case "viewitemdetails":
                cy.Action_ViewCart();
                break;
              case "verify_viewcartUItext_MPS":
                cy.verify_viewcartUItext_MPS(tc.jsonname);
                break;

              case "Additem_disable_check":
                cy.Additem_disable_check();
                break;

              case "transaction_Summary_CASH_Flow_singleitem":

                cy.log("Reached transaction history summaryansaction History");
                //  cy.Transaction_Summ_val(tc.jsonname,todaysDate)
                cy.Transaction_History_Validation(tc.jsonname);
                cy.Refund_partial_1_item(tc.jsonname);
                cy.Cash_Refund_Drawer_assrtn();
                cy._MReceiptodal_skip(tc.jsonname);
                cy.verify_Refund_transactionSummaryUItext(
                  tc.jsonname,
                  todaysDate
                );

                cy.log("Transaction History validation successful");
                break;
              case "transaction_Summary_CASH_Flow":
                cy.log("Reached transaction history summaryansaction History");
                //  cy.Transaction_Summ_val(tc.jsonname,todaysDate)
                cy.Transaction_History_Validation(tc.jsonname);
                cy.Refund_partial(tc.jsonname);
                cy.Cash_Refund_Drawer_assrtn();
                cy.Receipt_Modal_skip(tc.jsonname);
                cy.verify_Refund_transactionSummaryUItext(
                  tc.jsonname,
                  todaysDate
                );

                cy.log("Transaction History validation successful");
                break;
              case "Trans_Detail_Validation_mps":
                cy.log("Reached transaction history summary Transaction History");
                cy.Trans_Detail_Validation_mps(tc.jsonname);
                break;
              case "Refund_Trans_Detail_Validation_mps":
                cy.Refund_Trans_Detail_Validation_mps(tc.jsonname);
                break;
            

              case "pay_clk_modal_assrt":
                cy.Pay_btn_click(tc.jsonname);
                cy.Payment_modal_assertion();
                cy.log("Payment Modal assertion successful");
                break;
              case "Payby_Cash":
                cy.Payby_Cash();
                break;
              case "Pay_btn_click":
                cy.Pay_btn_click(tc.jsonname);
                break;
              case "Transaction_sum_chkot":
                cy.Transaction_Summ_val(tc.jsonname, todaysDate);
                //cy.Get_trackingno_serv_name(tc.jsonname)
                break;
               /* case "Transaction_sum_chkot_firstovernight":
                cy.Transaction_Summ_val_firstovernight(tc.jsonname, todaysDate);
                break;*/
                case "Transaction_History_Banner_Click":
                cy.Transaction_History_Banner_Click(tc.jsonname);
                break;
              case "Testing":
                //cy.gotoCheckout()
                // cy.add_single_item_edt_qty(tc.jsonname)
                // cy.remove_single_item()
                // cy.Add_and_View_item_detail()
                //cy.Action_Remove_all_clk()
                cy.Fetch_Write_Price_val(tc.jsonname);
                // cy.checkout_badge_validation()
                break;
              case "Empty_cart":
                cy.Empty_Cart_after_login();
                break;
              case "edit_qty":
                cy.Edit_Quantity(data.sposRequest.merchandiseRequest[0].skuQty);
                break;
              case "Cash_modal_drawer_asert":
                cy.Tender_Cash(tc.jsonname);
                //cy.Cash_Drawer_assrtn()
                break;
              case "Cash_modal_drawer_asert_change":
                cy.Tender_Cash_round_amt(tc.jsonname);
                break;

              case "transaction_Summary_Check_Flow":
                cy.log("Reached transaction history summaryansaction History");
                cy.Transaction_History_Validation(tc.jsonname);
                cy.Refund_all(tc.jsonname);
                // cy.Cash_Refund_Drawer_assrtn()

                cy.Receipt_Modal_skip(tc.jsonname);
                cy.verify_Refund_transactionSummaryUItext(
                  tc.jsonname,
                  todaysDate
                );
                cy.total_refund_assert(tc.jsonname);
                cy.log("Transaction History validation successful");
                break;

              case "Remove_single_item":
                cy.remove_single_item();
                break;
              case "Remove_all_item_cart":
                // cy.Action_Remove_all_clk()
                cy.Action_Remove_all_clk_toast_msg();
                break;
              case "Discount_assert":
                cy.Discount_Btn_Clk();
                cy.Discoutn_tab_assertion();
                break;
              case "Cust_Sat_assrt":
                cy.Discount_Btn_Clk();
                cy.Customer_Sat_tab_assertion_chk();
                break;

              case "Payment_modal_assertion":
                cy.Payment_modal_assertion();
                break;
              case "Enter_Multiple_promo":
                cy.enter_Multiple_Discount(tc.jsonname);
                cy.Multiple_Discount_assert(tc.jsonname);
                break;
              case "Enter_Single_promo":
                cy.enter_single_promo_Discount(tc.jsonname);
                cy.Single_promo_disc_assert(tc.jsonname);
                cy.delete_promo_toast_msg_close();
                break;
              case "Enter_Cust_sat":
                cy.enter_single_cust_sat_Discount(tc.jsonname);
                cy.Single_Cust_sat_assert(tc.jsonname);
                break;
              case "Payby_Check":
                cy.Tender_Check(tc.jsonname);
                break;
              case "Payby_Check_shp":
                cy.Tender_Check_shp(tc.jsonname);
                break;
              case "Check_Prnt_Rcpt":
                cy.Receipt_Modal_Print_clk();
                // cy.Receipt_Modal_skip()
                cy.Receipt_Check_valdn();
                break;
              case "Check_No_Prnt_Rcpt":
                cy.Receipt_Modal_NO_Print_clk();
                // cy.Receipt_Check_valdn()
                break;

              case "reciept_skip":
                
                //cy.Receipt_Modal_Print_clk(tc.jsonname);
                cy.Receipt_Modal_skip(tc.jsonname);
                break;
                case "reciept_skip_mps":
                
                  //cy.Receipt_Modal_Print_clk(tc.jsonname);
                  cy.Receipt_Modal_skip_mps(tc.jsonname);
                  break;
  
              case "temp_ship":
                cy.create_shipmentitem(tc.jsonname);
                cy.select_Payment_chk(tc.jsonname);
                cy.select_Recipientinfo_chk(tc.jsonname);
                cy.select_Packaging_chk(tc.jsonname);
                cy.select_Deliveryservice_chk(tc.jsonname);
                cy.select_Customerinfo_chk(tc.jsonname);
                cy.select_Shipperinfo_chk(tc.jsonname);
                cy.Get_trackingno_serv_name(tc.jsonname);
                break;
            
            
                case "temp_ship_mps_mixed":
                  cy.create_shipmentitem("MPS_.json");
                  cy.select_Payment_chk(tc.jsonname);
                  cy.select_Recipientinfo_chk(tc.jsonname);
                  cy.select_Packaging_chk(tc.jsonname);
                  cy.select_Deliveryservice_chk(tc.jsonname);
                  cy.select_Customerinfo_chk(tc.jsonname);
                  cy.select_Shipperinfo_chk(tc.jsonname);
                  cy.Get_trackingno_serv_name(tc.jsonname);
                  break;
               
                  case "temp_ship_mps_mixed":
                    cy.create_shipmentitem("SPS_.json");
                    cy.select_Payment_chk(tc.jsonname);
                    cy.select_Recipientinfo_chk(tc.jsonname);
                    cy.select_Packaging_chk(tc.jsonname);
                    cy.select_Deliveryservice_chk(tc.jsonname);
                    cy.select_Customerinfo_chk(tc.jsonname);
                    cy.select_Shipperinfo_chk(tc.jsonname);
                    cy.Get_trackingno_serv_name(tc.jsonname);
                    break;
               
                    case "label_alert":
                cy.Lable_Err_excptn();

                break;
              case "T-log":
                cy.Adv_searc_assrtn(tc.jsonname);
                break;
                case "Adv_searc_assrtn_regression":
                  cy.Adv_searc_assrtn_regression(tc.jsonname);
                  break;
              case "Stop_Shipment":
                cy.Stop_shipment(tc.jsonname, todaysDate);
                break;
              case "Stop_shipment_mps":
                cy.Stop_shipment_mps(tc.jsonname, todaysDate);
                break;

              case "Add_cart_dsable":
                cy.delete_maxitem_promo_toast_msg_close();
                cy.Add_to_cart_btn_disable();
                cy.remove_single_item(tc.jsonname);
                cy.add_single_item(tc.jsonname);
                cy.delete_maxitem_promo_toast_msg_close();
                cy.Add_to_cart_btn_disable();

                break;

              case "Add_cart_dsable_shp":
                cy.Add_to_cart_btn_disable();
                break;
              case "Suggestion_Modal":
                cy.Suggestion_Modal(tc.jsonname);
                break;
              case "Remove_demo":
                cy.log('Remove action is executing');
                cy.Remove_demo();
              break;
              case "pay_gpay":
                cy.paym(tc.jsonnme);
                break;
                case "Accept_Premeter":
                  cy.grdpckg_options(tc.jsonnme);
                  break;
                  
            }
          }
        });
      });
    }
  }
}
