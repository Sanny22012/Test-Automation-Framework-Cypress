//import { debug } from "console";
//import { SSL_OP_CRYPTOPRO_TLSEXT_BUG } from "constants";
import { exists } from "fs";
//import _ from "lodash";
import RTShipDriver from "./drivers/RTShipDriver";

Cypress.Commands.add("gotoCheckout", () => {
  cy.get("edl-side-nav-item> button[routerlink='/cart']").click({ force: true });
      //.then(() => {*/
      cy.log("It is clicked on checkout or cart");

  cy.url().then((currenturl) => {
    cy.log("This is current url: " + currenturl);

    if (currenturl.includes("dashboard")) {
      var newurl = currenturl.replace("dashboard", "cart/cart");
      cy.log("after modified url: " + newurl);
      //add {failOnStatusCode: false} will ignore the status because Cypress will stop the the run by any 40X status so with {failOnStatusCode: false} will told cypress to continue
     
     // cy.visit(newurl, { failOnStatusCode: true});
    //  cy.url().should("include", "/cart");
      /*cy.task('getUserId').then((userId) => {
        cy.log(userId);
     });*/
    }
  });
  //});
  // cy.get('edl-icon[icon="cart"]').trigger('mouseover').click()
  //cy.contains('Checkout').click()
  //cy.get('edl-side-nav-item a[href="/oe/cart"]').click()
  //cy.focused().click()
});
Cypress.Commands.add("click_viewcart", () => {
  cy.wait(1000);
  cy.get("edl-menu button")
    .click()

    .then(function () {
      cy.get("edl-menu-item a").eq(1).click();
      cy.wait(2000);
      //cy.get('.chevron-icon > edl-icon')
      //cy.get('.chevron-icon > edl-icon')
      //cy.get("edl-table-column.item-tracking > button > edl-icon")
      //cy.get("edl-table-column.table-content__toggle_button.mps-chevron_button.ng-star-inserted > button")
      //.should("be.visible")
      //.should("be.enabled")
      //.click();
    });
});
Cypress.Commands.add("Action_Additem_clk", () => {
  cy.get("edl-menu button")
    .click({ multiple: true, force: true })
    .then(function () {
      cy.get("edl-menu-item:nth-child(1) > a ")
        .should("contain.text", "Add Item/Enter SKU")
        .should("not.be.disabled")
        .click();
    });
  /*Cypress.Commands.add("View_Cart_detail_demo", () => {
      cy.get("edl-menu button")
        .click()
        .then(function () {
          cy.get(':nth-child(2) > a')
            .should("contain.text", "VIEW CART DETAILS")
            .should("not.be.disabled")
            .click();
        });*/
  //cy.get('button').contains(' ADD ITEMS / ENTER SKU ').click({ force: true })
});
Cypress.Commands.add("Action_ViewCart", () => {
  cy.get("edl-menu > div > div > edl-icon")
    .click()
    .then(function () {
      cy.get(
        "edl-table-column.item-value__actions.ng-star-inserted > edl-menu > div > popper-content > div > div.ngxp__inner.ng-star-inserted > div > edl-menu-item:nth-child(1)"
      )
        .should("contain.text", "View Item Details")
        .should("not.be.disabled")
        .click();
      cy.get(
        "div.collapsible-content.ng-trigger.ng-trigger-heightChange > div > div > div"
      ).should("contain.text", "Tax Not Included");
      cy.log("Tax is not included");
    });
    cy.get("div.modal.col.modal--fullscreen.col-12.col-m-12.col-l-8.col-xl-6 > div.header > button > edl-icon").click();
});
Cypress.Commands.add("Action_Shipper_ViewCart", () => {
  cy.get("edl-menu > div > div > edl-icon")
    .click()
    .then(function () {
      cy.get(
        "edl-table-column.item-value__actions.ng-star-inserted > edl-menu > div > popper-content > div > div.ngxp__inner.ng-star-inserted > div > edl-menu-item:nth-child(1)"
      )
        .should("contain.text", "View Item Details")
        .should("not.be.disabled")
        .click();
      cy.get(
        "div.collapsible-content.ng-trigger.ng-trigger-heightChange > div > div > div"
      ).should("contain.text", "Tax Not Included");
      cy.log("Tax is not included");
    });
  cy.get(".chevron-icon > edl-icon").should("not.be.disabled").click();
  cy(".visible > .modal > .header > .close-container > edl-icon").click();
});
Cypress.Commands.add("Action_ThirdParty_Receipt_ViewCart", () => {
  cy.get("edl-menu > div > div > edl-icon")
    .click()
    .then(function () {
      cy.get(
        "edl-table-column.item-value__actions.ng-star-inserted > edl-menu > div > popper-content > div > div.ngxp__inner.ng-star-inserted > div > edl-menu-item:nth-child(1)"
      )
        .should("contain.text", "View Item Details")
        .should("not.be.disabled")
        .click();
      cy.get(
        "div.collapsible-content.ng-trigger.ng-trigger-heightChange > div > div > div"
      ).should(
        "contain.text",
        "*Pricing not available for Recipient FedEx Shipping accounts."
      );
      cy.log("*Pricing not available for Recipient FedEx Shipping accounts.");
    });
});
Cypress.Commands.add("Additem_disable_check", () => {
  cy.get("edl-menu button").click();
  cy.get("edl-menu-item:nth-child(1) > a ")
    .should("contain.text", "Add Item/Enter SKU")
    .should("be.disabled");
});
//add sku no
Cypress.Commands.add("sku_enter", (sku_upc_no) => {
  console.log(sku_upc_no);
  cy.get('input[placeholder="Enter SKU or UPC"]').clear().type(sku_upc_no, {
    force: true,
  });
  console.log("Printed SKU");
  cy.get("div.modal-content > div.button-group > button:nth-child(1)").should(
    "not.be.disabled"
  );
  cy.get("div.modal-content > div.button-group > button:nth-child(2)").should(
    "not.be.disabled"
  );
});
//click add to cart btn in sku add pop up
Cypress.Commands.add("Add_to_cart_btn_clk", () => {
  cy.get("button.cart-btn")
    .should("not.be.disabled")
    .should("text", "ADD TO CART")
    .click();
});

Cypress.Commands.add("Add_to_cart_btn_disable", () => {
  cy.log("Add to sku disable function");
  cy.wait(1000);
  cy.get("edl-menu button").click();
  cy.get("button.cart-btn").should("be.disabled");
  // cy.get('edl-menu-item.button-designer-lineup__menu-item.disabled').should('be.disabled')
});

Cypress.Commands.add("delete_maxitem_promo_toast_msg_close", () => {
  cy.get("div.message-content > p").should(
    "contain.text",
    "Maximum number of items reached (10), unable to add additional items to cart."
  );
  //Toast message close button
  cy.get(
    "app-alerts > div > edl-message-block > div > div.message-actions"
  ).click();
});
Cypress.Commands.add("verify_viewcartUItext", () => {
  cy.get("div.header span")
    .invoke("text")
    .then(function (title) {
      expect(title).to.eq("Cart Details");
    });
  cy.get("div.collapsible-content button")
    //cy.get("div.modal-content > div > div:nth-child(1) > button")
    //cy.get('.collapse-expand-btn')
    .invoke("text")
    .then(function (content) {
      expect(content).to.eq(" COLLAPSE ALL ");
    });
  cy.get("div.collapsible-content button").click();
  //cy.get("div.modal-content > div > div:nth-child(1) > button").click();
  //cy.get('.collapse-expand-btn').click();

  cy.get("div.collapsible-content button")
    // cy.get("div.modal-content > div > div:nth-child(1) > button")
    //cy.get('.collapse-expand-btn')
    .invoke("text")
    .then(function (content) {
      expect(content).to.eq(" EXPAND ALL ");
      cy.get("div.collapsible-content button").click();
      //cy.get("div.modal-content > div > div:nth-child(1) > button").click();
      // cy.get('.collapse-expand-btn').click();
    });
  //check table headers
  // var headervalue=[" ITEM "," SKU "," QTY "," UNIT PRICE "," SAVINGS "," TOTAL "]
  var headervalue = [
    " TOTAL ",
    " SAVINGS ",
    " UNIT PRICE ",
    " QTY ",
    " SKU ",
    " ITEM ",
  ];
  // var classnames=[item-heading,sku-heading,qty-heading,price-heading,savings-heading,total-heading]
  /*for(var i=0;i<headervalue.length;i++)
    {
        var actual=headervalue[i];
        cy.log("val"+headervalue[i])
        var count=i+5;
        cy.get('div[role="columnheader"] edl-table-column').eq(count).invoke('text').then(function(text)
        {
            cy.log("the res is"+headervalue[i])
            expect(text).to.eq(actual)
        })
    }*/
});
Cypress.Commands.add("verify_viewcartUItext_MPS", (jsonname) => {
  
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    var shipment_type = data.sposRequest.shipmentrequest[0].shipment_type;
    var pay_type = data.sposRequest.payment[0].payor;
 
  
  cy.get("div.header span")
    .invoke("text")
    .then(function (title) {
      expect(title).to.eq("Cart Details");
    });
   cy.get("div > div.columns > edl-table-column.qty-heading")
      .invoke("text")
      .then(function (title) {
        expect(title).to.contains("1");
      });
      cy.get("div > div.columns > edl-table-column.savings-heading.ng-star-inserted")
      .invoke("text")
      .then(function (title) {
        expect(title).to.contains(" -");
      });  
  cy.get("div.modal-content > div > div:nth-child(1) > button")
    .invoke("text")
    .then(function (title) {
      expect(title).to.contains("Expand All");
      cy.get("div.modal-content > div > div:nth-child(1) > button").click();
    });
  
  cy.get("edl-table-column.item-tracking > button > div > div>span>span")
    .invoke("text")
    .then(function (title) {
      expect(title).to.contains("(");
      expect(title).to.contains(")");
    });
  if (pay_type == "CASH"){
  cy.get("div.modal-content > div > edl-table-row > div > div.collapsible-content.ng-trigger.ng-trigger-heightChange > div > div")
   .invoke("text")
    .then(function (title) {
      expect(title).to.contains("Cart Total $");
    });
    cy.get("div.modal-content > div > edl-table-row > div > div.collapsible-content.ng-trigger.ng-trigger-heightChange > div > div")
   .invoke("text")
    .then(function (title) {
      expect(title).to.contains("Tax Not Included");
    });
  }
  else if(pay_type == "SHIPPER"){
    cy.get("div.modal-content > div > edl-table-row > div > div.collapsible-content.ng-trigger.ng-trigger-heightChange > div > div")
   .invoke("text")
    .then(function (title) {
      expect(title).to.contains("Cart Total $");
    });
    cy.get("div.modal-content > div > edl-table-row > div > div.collapsible-content.ng-trigger.ng-trigger-heightChange > div > div")
   .invoke("text")
    .then(function (title) {
      expect(title).to.contains("Tax Not Included");
    });
    cy.get("div > div.columns > edl-table-column.total-heading")
   .invoke("text")
    .then(function (title) {
      expect(title).to.contains(" $");
    });

    }
  else if(pay_type=="RECIPIENT"){
    cy.get("div.modal.col.modal--fullscreen.col-12.col-m-12.col-l-8.col-xl-6 > div.modal-content > div > edl-table-row > div > div.collapsible-content.ng-trigger.ng-trigger-heightChange > div > div")
    .invoke("text")
     .then(function (title) {
       expect(title).to.contains("*Pricing not available for Recipient FedEx Shipping accounts.");
     });
     cy.get("div > div > span.cart-ammount")
     .invoke("text")
      .then(function (title) {
        expect(title).to.contains("-");
      });
      //total 
      cy.log("Total validation")
      cy.get("div > div.columns > edl-table-column.total-heading")
     .invoke("text")
      .then(function (title) {
        expect(title).to.contains(" - ");
      });
    }
   cy.wait(1000);
    cy.get("div.modal-content > div > div:nth-child(1) > button")
      .invoke("text")
      .then(function (title) {
        expect(title).to.contains("Collapse All");
        cy.get("div.modal-content > div > div:nth-child(1) > button").click();
      });
      cy.get("edl-table-column.item-tracking > button > div > span")
      .invoke("text")
      .then(function (service) {
        expect(service).to.contains("FedEx Standard Overnight");
      });
      cy.get("edl-table-column.location-address.ng-star-inserted")
      .invoke("text")
      .then(function (hal) {
        expect(hal).to.contains(" HOLD AT LOCATION");
      });
      cy.get("edl-table-column.recipient-name")
      .invoke("text")
      .then(function (title) {
        expect(title).to.contains("RECIPIENT");
});
     cy.get("div.product-info > edl-table-column:nth-child(3)")
      .invoke("text")
      .then(function (title) {
        expect(title).to.contains("WEIGHT ");
      });
      cy.get("div.product-info > edl-table-column:nth-child(4)")
      .invoke("text")
      .then(function (title) {
        expect(title).to.contains(" DECLARED VALUE");
});

  });
});

Cypress.Commands.add("all_object_assert_validation", () => {
  cy.get("button.pay-btn")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Pay");
      console.log("Pay button present");
    });
  cy.Checkout_Price_Summary_assertion();
  cy.get("edl-table-column.item-description")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal(" ITEM ");
      console.log("Items text present");
    });
  cy.get("edl-table-column.item-value__qty")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal(" QTY ");
      console.log("Quantity text present");
    });
  cy.get("edl-table-column.item-value__unit")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal(" UNIT PRICE ");
      console.log("Unit Prict Text present");
    });
  cy.get("edl-table-column.item-value__total")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal(" TOTAL ");
      console.log("Total Text present");
    });
  /*cy.get('edl-table-column.item-value__actions').eq(0).invoke('text').then((txt) => {
        expect(txt).to.equal(' ACTIONS ')
        console.log('Action Text present')
    })*/
  cy.get("div.no-items-container--header")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("NO ITEMS IN CART");
    });
  cy.get("div.no-items-container--note")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Scan or add items to the cart to checkout");
    });
  cy.get("div.header__title-container.header__title-container-title-only > h2")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Checkout");
    });
  cy.get("span.item-title")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal(" 0 item ");
    });
  for (var i = 1; i < 3; i++) {
    cy.get("div.summary-value")
      .eq(i)
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("$0.00");
      });
  }
  /*  cy.get('div.row>div.button-designer-lineup>button').eq(0).invoke('text').then((txt)=>
        {
         expect(txt).to.equal(' REMOVE ALL ')  
         console.log('Remove all present')
        })
        cy.get('div.row>div.button-designer-lineup>button').eq(1).invoke('text').then((txt)=>
        {
         expect(txt).to.equal(' VIEW PRICE DETAILS ')  
         console.log('View price Text present')
        })
        cy.get('div.row>div.button-designer-lineup>button').eq(2).invoke('text').then((txt)=>
        {
         expect(txt).to.equal(' ADD ITEM / ENTER SKU ')  
         console.log('Add item and Enter SKU option present')
        })*/
  //   cy.Pay_btn_click()
});
Cypress.Commands.add("Pay_btn_click", (jsonname) => {
  //cy.get('button.pay-btn').eq(0).click({ force: true })
  cy.fixture("/rtship/jsons/" + jsonname).then(function (data) {
    var pay_type = data.sposRequest.payment[0].type;
    if (pay_type == "NON_ACCOUNT") {
      cy.get("div.btn-container button.pay-btn")
        .should("be.enabled", {
          timeout: 3000,
        })
        .click({
          force: true,
        });
    } else {
      cy.get("div.btn-container button.pay-btn")
        .should("be.enabled", {
          timeout: 3000,
        })
        .click({
          force: true,
        });
    }
  });
});
Cypress.Commands.add("Checkout_Price_Summary_assertion", () => {
  cy.get("div.checkout-title")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Checkout Summary");
      console.log("Checkout summaryy present");
    });
  cy.get(":nth-child(1) > .summary-value");
  cy.get("div.summary-name")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Subtotal");
      console.log("Subtotal present");
    });
  cy.get("div.summary-value").eq(0).should("contain.text", "$");
  cy.get("div.summary-value").eq(1).should("contain.text", "$");
  cy.get("div.summary-value").eq(2).should("contain.text", "$");
  cy.get("div.summary-name")
    .eq(1)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Tax");
      console.log("Tax object text present");
    });
  cy.get("div.summary-name")
    .eq(2)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Total");
      console.log("Tax Total present");
    });
  cy.get("div.summary-name")
    .eq(3)
    .invoke("text")
    .then((txt) => {
      if (txt == "Amount Due") {
        expect(txt).to.equal("Amount Due");
        console.log("Amount due present");
      } else {
        cy.get("div.summary-name")
          .eq(4)
          .invoke("text")
          .then((txt) => {
            expect(txt).to.equal("Amount Due");
            console.log("Amount due present");
          });
      }
    });
});
Cypress.Commands.add("Discoutn_exist_not", () => {
  cy.get("div.summary-name")
    .eq(3)
    .invoke("text")
    .then((txt) => {
      if (txt == "Total Savings") {
        expect(txt).to.equal("Total Savings");
        console.log("Total Savings present");
        cy.get("div.summary-value").eq(3).should("contain.text", "($");
        cy.get("div.summary-value")
          .eq(3)
          .should("have.css", "color", "rgb(0, 130, 0)");
      } else {
        cy.get("div.summary-name")
          .eq(4)
          .invoke("text")
          .then((txt) => {
            expect(txt).to.equal("Total Savings");
            cy.get("div.summary-value").eq(4).should("contain.text", "($");
            cy.get("div.summary-value")
              .eq(4)
              .should("have.css", "color", "rgb(0, 130, 0)");
            console.log("Total Savings present");
          });
      }
    });
});
Cypress.Commands.add("Payment_modal_assertion_1", () => {
  cy.get("#edl-tab-header-generated-0")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Card");
    });
  cy.get("#edl-tab-header-generated-1")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Cash");
    });
  cy.get("#edl-tab-header-generated-2")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Check");
    });
  cy.get("#edl-tab-body-generated-0 > button")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Tender Payment");
    });
  cy.get(" div.center-content>p.content")
    .eq(1)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal(" Select Payment Method ");
    });
  cy.get('edl-icon[icon="close"]').eq(6).click();
  Cy.Action_Remove_all_clk();
});
Cypress.Commands.add("Validate_afterskuadded", (sku) => {
  cy.get("edl-table-row edl-table-column.item-description").should(
    "have.text",
    " BW 1S Copy/Print "
  );
  cy.get("edl-table-column.list-group-item__unit-price").should(
    "contain.text",
    " $0.1500"
  );
  cy.get("edl-table-column.list-group-item__total-price").should(
    "contain.text",
    "$0.15"
  );
  cy.get('edl-table-row input[type="number"]').clear().type("2");
  cy.get('edl-icon[icon="actions"]')
    .click()
    .then(function () {
      cy.get("edl-table-column edl-menu-item").eq(0).click();
    });
  //validate inside view cart details
  cy.get("edl-table-column.item-heading p").should(
    "have.text",
    "BW 1S Copy/Print"
  );
  cy.get("edl-table-column.sku-heading")
    .eq(1)
    .invoke("text")
    .then(function (val) {
      expect(val).to.contain(sku);
      cy.wait(1000);
    });
  cy.get("edl-table-column.qty-heading")
    .eq(1)
    .invoke("text")
    .then(function (val) {
      expect(val).to.contain(2);
    });
  cy.get("edl-table-column.price-heading")
    .eq(1)
    .invoke("text")
    .then(function (val) {
      expect(val).to.contain(" $0.1500 ");
    });
  cy.get("edl-table-column.savings-heading")
    .eq(1)
    .invoke("text")
    .then(function (val) {
      expect(val).to.contain(" $0.00 ");
    });
  cy.get("edl-table-column.savings-heading")
    .eq(1)
    .invoke("text")
    .then(function (val) {
      expect(val).to.contain(" $0.00 ");
    });
  cy.get("edl-table-column.total-heading ")
    .eq(1)
    .invoke("text")
    .then(function (val) {
      expect(val).to.contain(" $0.30 ");
    });
  cy.get("span.items-number").should("have.text", " 1 item ");
  cy.get("div.total-label").should("contain.text", "Cart Total $0.30");
  cy.get("div.header  edl-icon").eq(1).click();
  cy.get('edl-icon[icon="actions"]')
    .click()
    .then(function () {
      cy.get("edl-table-column edl-menu-item").eq(1).click();
    });
  cy.get("div.alerts__container").should("be.visible");
  cy.wait(1000);
  // cy.get('.alerts__description').should('contain.text','BW 1S Copy/Print was successfully removed from the cart.')
  cy.get("div.no-items-container--header")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("NO ITEMS IN CART");
    });
});
Cypress.Commands.add("SKU_Modal_assertion", () => {
  cy.Action_Additem_clk();
  cy.get("div.modal-content > div.button-group > button:nth-child(1)").should(
    "not.be.disabled"
  );
  cy.get("div.modal-content > div.button-group > button:nth-child(2)").should(
    "be.disabled"
  );
  cy.get("div.main-container.ng-star-inserted > h2").should(
    "contain.text",
    "Enter SKU or UPC"
  );
  cy.get("div.main-container.ng-star-inserted > p").should(
    "contain.text",
    "Type in the item's SKU or barcode UPC to add it to the cart."
  );
  cy.get("div.close-icon > edl-icon").eq(1).should("not.be.disabled");
  cy.get('input[placeholder="Enter SKU or UPC"]').click();
  cy.get("div.main-container.ng-star-inserted > h2")
    .should("contain.text", "Enter SKU or UPC")
    .click();
  cy.get("edl-input-subtext > div")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.contains("Please enter a value");
    });
  cy.get('input[placeholder="Enter SKU or UPC"]').type("000");
  cy.get("edl-input-subtext > div")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.contains(
        "Invalid SKU or UPC, please enter a valid SKU or UPC."
      );
    });
  cy.get("div.modal-content > div.button-group > button:nth-child(1)").should(
    "not.be.disabled"
  );
  cy.get("div.modal-content > div.button-group > button:nth-child(2)").should(
    "be.disabled"
  );
  cy.get('div.modal-content > div.close-icon > edl-icon[icon="close"]')
    .eq(0)
    .click({
      force: true,
    });
});
Cypress.Commands.add("Payment_modal_assertion", (sku) => {
  // cy.Action_Additem_clk()
  //cy.sku_enter(sku)
  //cy.Add_to_cart_btn_clk()
  //cy.Pay_btn_click()
  cy.get("#edl-tab-header-generated-0")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Card");
    });
  cy.get("#edl-tab-header-generated-1")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Cash");
    });
  cy.get("#edl-tab-header-generated-2")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Check");
    });
  cy.get("edl-tab-body button.pay-btn")
    .eq(1)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal("Tender Payment");
    });
  cy.get("div.center-content p")
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal(" Select Payment Method ");
      //  cy.Payby_Cash()
    });
  
    cy.get('edl-tab-body button.pay-btn').eq(1).click({ force: true })
    cy.wait(10000)
    cy.get('h2.col').eq(2).invoke('text').then(function (success) {
        expect(success).to.equal(' Payment Success ')
    })
    cy.get('p.label-header').eq(0).invoke('text').then(function (header) {
        expect(header).to.equal('Select Receipt Option')
    })
    cy.get('div.button-div ').eq(0).invoke('text').then(function (success) {
        expect(success).to.equal(' NO RECEIPT PRINT RECEIPT')
    })
    // cy.get('div.button-div ').eq(1).invoke('text').then(function(success)
    // {
    //     expect(success).to.equal('PRINT RECEIPT')
    // })
    cy.get('edl-icon[icon="close"]').eq(4).click()

});
Cypress.Commands.add("Enter_Manuall_clk", () => {
  cy.get("div.payment-section button").click();
  console.log("Clicked on Enter Manually Button");
});
Cypress.Commands.add("AVM_Ctry_Drpdwn_clk_canada", () => {
  var canada_zipvalid = "A1B2C3";
  var canada_zip_invalid = "A1B2";
  cy.Enter_Manuall_clk();
  cy.get("input#custom-dropdown-0")
    .click()
    .then(function () {
      cy.get("div.item-container").eq(2).click();
    });
  cy.get("form div.button-group button").eq(1).should("be.disabled");
  cy.get("button.cancel-payment").eq(0).should("not.be.disabled");
  cy.get("input#zipcode").type(canada_zip_invalid);
  cy.get("form div.button-group button").eq(1).should("be.disabled");
  cy.get("button.cancel-payment").eq(0).should("not.be.disabled");
  cy.get("input#zipcode").clear();
  cy.get("form div.button-group button").eq(1).should("be.disabled");
  cy.get("button.cancel-payment").eq(0).should("not.be.disabled");
  cy.get("h2.title-header").eq(0).click();
  cy.get("edl-input-subtext > div")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal(
        " Please enter six alphanumeric ex:(1A2B3C) for Canada. "
      );
    });
  cy.get("input#zipcode").type(canada_zipvalid);
  cy.get("form div.button-group button").eq(1).should("not.be.disabled");
  cy.get("button.cancel-payment").eq(0).should("not.be.disabled");
  cy.get(".cancel-payment").eq(0).click();
});
Cypress.Commands.add("AVM_Ctry_Drpdwn_clk_US", () => {
  var us_zipcode = "38017";
  var us_invalid_zip = "123";
  cy.Enter_Manuall_clk();
  cy.get("input#custom-dropdown-0")
    .click()
    .then(function () {
      cy.get("div.item-container").eq(1).click();
    });
  cy.get("form div.button-group button").eq(1).should("be.disabled");
  cy.get("button.cancel-payment").eq(0).should("not.be.disabled");
  cy.get("input#zipcode").type(us_invalid_zip);
  cy.get("form div.button-group button").eq(1).should("be.disabled");
  cy.get("button.cancel-payment").eq(0).should("not.be.disabled");
  cy.get("input#zipcode").clear();
  cy.get("form div.button-group button").eq(1).should("be.disabled");
  cy.get("button.cancel-payment").eq(0).should("not.be.disabled");
  cy.get("h2.title-header").eq(0).click();
  cy.get("edl-input-subtext > div")
    .eq(0)
    .invoke("text")
    .then((txt) => {
      expect(txt).to.equal(
        " Please enter five numeric digits ex:(12345) for United States. "
      );
    });
  cy.get("input#zipcode").type(us_zipcode);
  cy.get("form div.button-group button").eq(1).should("not.be.disabled");
  cy.get("button.cancel-payment").eq(0).should("not.be.disabled");
  cy.get(".cancel-payment").eq(0).click();
  cy.get("edl-icon.cross-icon").eq(1).click();
  cy.Action_Remove_all_clk();
});
Cypress.Commands.add("verify_cardaddrvalidation", (sku) => {
  cy.Action_Additem_clk();
  cy.sku_enter(sku);
  cy.Add_to_cart_btn_clk();
  cy.Pay_btn_click();
  cy.Enter_Manuall_clk();
  cy.get("h2.title-header")
    .eq(0)
    .invoke("text")
    .then(function (val) {
      expect(val).to.eq(" Card Address Verification");
    });
  cy.get("p.content")
    .eq(1)
    .invoke("text")
    .then(function (val) {
      expect(val).to.eq(
        " Enter country and ZIP or postal code to verify card before entering card information on pin pad. "
      );
    });
  cy.get("edl-dropdown.country-dropdown label").should("have.text", "Country");
  cy.get("div.input-group label")
    .eq(0)
    .invoke("text")
    .then(function (val) {
      expect(val).to.eq("ZIP / Postal Code");
    });
  cy.get("input#zipcode")
    .invoke("attr", "placeholder")
    .should("contain", "Enter card billing ZIP / postal code");
  cy.get(".cancel-payment").eq(0).click();
});
Cypress.Commands.add("create_Shipment", () => {
  cy.get('div.flyout-menu-container edl-icon[icon="ship"]')
    .click()
    .then(() => {
      cy.get("edl-flyout-menu-item").contains("Start Shipment").click({
        force: true,
      });
    });
  cy.get("button.recipient-info-btn ").click();
  cy.get(
    '.recipient-container edl-input[formcontrolname="fullName"]:visible input'
  )
    .clear()
    .type("FFirstname");
  cy.get(
    '.recipient-container edl-input[formcontrolname="organization"]:visible input'
  )
    .clear()
    .type("fedex");
  cy.get('.recipient-container input[name="address"]:visible')
    .clear()
    .type("7900 Legacy Dr");
  cy.get('.recipient-container input[name="zipcode"]:visible')
    .clear()
    .type("75024");
  cy.get(".recipient-container .input.single-city").click({
    force: true,
  });

  cy.get(
    '.recipient-container edl-email[formcontrolname="email"]:visible input'
  )
    .clear()
    .type("3643173.osv@fedex.com");
  cy.get(
    '.recipient-container edl-phone-number[formcontrolname="phoneNumber"]:visible input'
  )
    .clear()
    .type("4699804371");
  // cy.get('.recipient-container edl-input[formcontrolname="phoneExt"]:visible input').clear().type('12345')
  cy.get("div.checkbox-label:visible").click({
    force: true,
  });
  cy.get('edl-checkbox[formcontrolname="residence"]>label>div')
    .eq(0)
    .should("have.class", "visual-checkbox checked");
  // cy.get('div.proceed .recipient-info-btn:visible').invoke('text').then((txt)=>{
  //     expect(txt).to.equal(' CONTINUE TO PACKAGING ')
  // })
  cy.get("button.recipient-info-btn").click();
  // cy.wait(3000)
  cy.get("button.address-button").eq(0).click({
    force: true,
  });
  // cy.wait(5000)
  cy.get('img[src="assets/packaging_images/Fedex_Pak.png"]').click({
    force: true,
  });
  cy.wait(1000);
  cy.get("input#weight").clear().type("10.00");
  cy.get("input#declaredValue").clear().type("5");
  cy.get('input[placeholder="Select an option"]')
    .click()
    .then(function () {
      cy.get("edl-dropdown-item div").eq(1).click({
        force: true,
      });
    });
  cy.get("button.action-btn span").click({
    force: true,
  });
  //cy.wait(2000);
  cy.get("div.outer-circle").eq(0).click({
    force: true,
  });
  cy.get("div.proceed button.action-btn ").click({
    force: true,
  });
  cy.wait(500);
  cy.get("edl-radio-button.radio-style").eq(1).click();
  cy.get("div.proceed button").click({
    force: true,
  });
  cy.get("div.customer-checkbox edl-checkbox div.visual-checkbox").click({
    force: true,
  });
  cy.wait(500);
  cy.get("div.proceed button").click();
  cy.wait(1000);
  cy.get("button.checkout-btn ").click({
    force: true,
  });
});
Cypress.Commands.add("verify_shipmentdetails", (jsonname) => {
  cy.click_viewcart();
  cy.get("div.chevron-icon edl-icon").click();
  cy.fixture("/checkout/" + jsonname).then(function (value) {
    var data = value.sposRequest.shipmentrequest[0];
    var reci = data.recipient[0];
    let rtship = new RTShipDriver();
    var service = rtship.returnUItext(data.serviceRateOption.serviceType);
    cy.log("Service type going to check is" + service);
    cy.get("div.product-description")
      .eq(1)
      .invoke("text")
      .then(function (value) {
        expect(value).to.contain(reci.name);
        expect(value).to.contain(reci.address1);
        if (reci.address2 != "") {
          expect(value).to.contain(reci.address2);
        }
        expect(value).to.contain(reci.city.toUpperCase());
        expect(value).to.contain(reci.postalCode);
        expect(value).to.contain(reci.state);
      });
    cy.get("div.weight-heading")
      .eq(1)
      .invoke("text")
      .then(function (un) {
        expect(un).to.contain(data.packaging.wt);
      });
    var tracking;
    cy.get("span.product-name")
      .invoke("text")
      .then(function (val) {
        tracking = val.replace(/\D/g, "");
        expect(val).to.contain(service);
        cy.log("the tracking no is" + tracking);
      });
    if (data.packaging.type == "YOUR") {
      // 5  x 5  x 5 in
      var dimension = data.packaging.dim;
      cy.get("edl-table-column.dimensions div")
        .eq(1)
        .invoke("text")
        .then(function (val) {
          expect(val).to.contain(dimension.length);
          expect(val).to.contain(dimension.width);
          expect(val).to.contain(dimension.height);
        });
    }
    cy.get("div.product-description")
      .eq(3)
      .invoke("text")
      .then(function (value) {
        expect(value).to.contain(data.packaging.declVal);
      });
    if (
      data.hal.halFlg == "RATE_HAL_FLG" ||
      data.hal.halFlg == "RECP_HAL_FLG"
    ) {
      var halname;
      cy.fixture("/checkout/temp.json").then(function (temp) {
        // var value=temp;
        halname = temp.hal.replace(".", "");
        halname = halname.replace(",", "");
        cy.log("Chnaged hal name is" + halname);
        cy.get("edl-table-column.location-address")
          .invoke("text")
          .then(function (loc) {
            expect(loc).to.contain(halname);
          });
      });
      cy.get(".header edl-icon[icon='close']").eq(1).click();
    } else {
      cy.get(".header edl-icon[icon='close']").eq(1).click();
    }
  });
});
Cypress.Commands.add(
  "verify_Refund_transactionSummaryUItext",
  (jsonname, todaysDate) => {
    cy.wait(1000);
    cy.fixture("/checkout/" + jsonname).then(function (data) {
      if (data.sposRequest.payment[0].payor.hasOwnProperty("CASH")) {
        cy.get(
          ".inner-panel-payment > :nth-child(1) > .ng-star-inserted"
        ).should("contain.text", "Refunded as Cash");
      } else if (data.sposRequest.payment[0].payor.hasOwnProperty("CHECK")) {
        cy.get(
          ".inner-panel-payment > :nth-child(1) > .ng-star-inserted"
        ).should("contain.text", "Refunded as Check");
      }
    });
    cy.get(".header__title")
      .invoke("text")
      .then((header) => {
        expect(header).to.contain("Transaction Summary");
      });
    cy.get("edl-table-column").contains(" ITEMS ").should("be.visible");
    cy.get("edl-table-column").contains(" QTY ").should("be.visible");
    cy.get("edl-table-column").contains(" UNIT PRICE ").should("be.visible");
    cy.get("edl-table-column").contains(" SAVINGS ").should("be.visible");
    cy.get("edl-table-column").contains(" TOTAL ").should("be.visible");
    cy.get("div.checkout-title")
      .invoke("text")
      .then((val) => {
        expect(val).to.contain("Total Refunded");
      });
    /*var labels = ["Subtotal", "Tax", "Total"];
  //cy.get(':nth-child(1) > .summary-name')
  // for (var i = 1; i < labels.length; i++) {
  cy.get(":nth-child(1) > .summary-name").should("contain.text", "Subtotal");
  cy.get(":nth-child(2) > .summary-name").should("contain.text", "Tax");
  cy.get(".inner-panel-payment > :nth-child(1) > :nth-child(1)").should(
    "contain.text",
    "Total"
  );
  */
    cy.get("button").contains(" RECEIPT OPTIONS ").should("be.visible");
    cy.get("button").contains(" DONE ").should("be.visible");
    cy.Refund_Transaction_details_fetch(jsonname, todaysDate);
  }
);
//sale transaction summary validations
Cypress.Commands.add("verify_transactionSummaryUItext", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    if (data.sposRequest.hasOwnProperty("shipmentrequest")) {
      if (data.sposRequest.shipmentrequest[0].hasOwnProperty("shipment_type")) {
        var pay_type = data.sposRequest.payment[0].payor;
        var shipment_type = data.sposRequest.shipmentrequest[0].shipment_type;
        var req_packline_item =
          data.sposRequest.shipmentrequest[0].requestedPackageLineItems;

        cy.debug;
        cy.log(pay_type);
        if (shipment_type == "MPS_SHIPMENT") {
          var pack_count = req_packline_item.packageCount;

          cy.get("edl-table-column.display-chevron.ng-star-inserted > button")
            .should("be.visible")
            .should("be.enabled")
            .click();
            cy.get(" edl-table-column.display-chevron.ng-star-inserted > button > edl-icon").click();
          cy.get(
            "lib-transaction-summary > div > div > div > div.container-items.padding-bar > edl-table-element > div > edl-table-row > div > div.columns > edl-table-column:nth-child(2) > span:nth-child(2)"
          )
            .invoke("text")
            .then((val) => {
              expect(val).to.contain(pack_count);
            });
            cy.get("span.item-sub-title.ng-star-inserted")
              .invoke("text")
              .then((val) => {
                expect(val).to.contain("FedEx Express Saver");
              });
              cy.get("span.mps-qty.ng-star-inserted").invoke("text")
                .then((val) => {
                  expect(val).to.contain(" 1 ");
                });
                cy.get("span.mps-saving.ng-star-inserted").invoke("text")
                .then((val) => {
                  expect(val).to.contain(" - ");
                });
                cy.get("edl-table-column.receipt-option > button:nth-child(2)").invoke("text")
                .then((val) => {
                  expect(val).to.contain(" RECEIPT OPTIONS ");
                  cy.get("edl-table-column.receipt-option > button:nth-child(2)").click();
                });
                cy.get("div.button-div > button:nth-child(1)").invoke("text")
                .then((val) => {
                  expect(val).to.contain(" NO RECEIPT ");
                  cy.get("div.button-div > button:nth-child(1)").click();
                });
                cy.get("button:nth-child(4)").invoke("text")
                .then((val) => {
                  expect(val).to.contain(" DONE ");
                });
                
                

        } else {
          cy.log("SPS Shipment");

        }
      }
    }

    if (pay_type == "CASH") {
      cy.get(
        "body > app-root > app-navigation-container > div > lib-transaction-summary > div > div > div > div.charge-summary > div.inner-panel-payment.ng-star-inserted > div:nth-child(1) > div.summary-item.ng-star-inserted"
      ).should(
        "contain.text",

        "Paid with Cash"
      );
      //cy.get('div.cart-heading')
      cy.get("edl-table-column").contains(" ITEMS ").should("be.visible");
      cy.get("edl-table-column").contains(" QTY ").should("be.visible");
      cy.get("edl-table-column").contains(" UNIT PRICE ").should("be.visible");
      cy.get("edl-table-column").contains(" SAVINGS ").should("be.visible");
      cy.get("edl-table-column").contains(" TOTAL ").should("be.visible");
      cy.get("div.checkout-title")
        .invoke("text")
        .then((val) => {
          expect(val).to.contain("Total Charged");
        });
    } else if (pay_type == "CHECK") {
      cy.get(".inner-panel-payment > :nth-child(1) > .ng-star-inserted").should(
        "contain.text",
        "Paid with Check"
      );
      //cy.get('div.cart-heading')
      cy.get("edl-table-column").contains(" ITEMS ").should("be.visible");
      cy.get("edl-table-column").contains(" QTY ").should("be.visible");
      cy.get("edl-table-column").contains(" UNIT PRICE ").should("be.visible");
      cy.get("edl-table-column").contains(" SAVINGS ").should("be.visible");
      cy.get("edl-table-column").contains(" TOTAL ").should("be.visible");
      cy.get("div.checkout-title")
        .invoke("text")
        .then((val) => {
          expect(val).to.contain("Total Charged");
        });
    } else if (pay_type == "SHIPPPER") {
      cy.log("Shipper");
    } else if (pay_type == "RECIPIENT") {
      cy.log("Recipient");
      cy.xpath('(//span[@class="heading"])[6]')
        .invoke("text")
        .then((header) => {
          cy.log(header);
        });
    } else if (pay_type == "THIRD PARTY") {
      cy.log("THIRD PARTY");
    }
  });
  cy.get(".header__title")
    .invoke("text")
    .then((header) => {
      expect(header).to.contain("Transaction Summary");
    });
});

Cypress.Commands.add("verify_summaryshipmentdetails", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (value) {
    var loc = value.sposRequest.locationId;
    cy.get("div.transaction-id")
      .invoke("text")
      .then((transaction) => {
        expect(transaction).to.contain("Transaction #");
        expect(transaction).to.contain(loc);
      });
  });
  cy.fixture("/checkout/temp.json").then(function (value) {
    cy.get("div[role='row'] edl-table-column")
      .eq(0)
      .invoke("text")
      .then((tracking) => {
        expect(tracking).to.contain(value.trackingid);
        //   expect().to.contain(loc)
        //add code for checking delivery service
      });
  });
});
Cypress.Commands.add("Payby_Card", () => {
  cy.get("edl-tab-header").contains("Card").click();
  cy.TenderPayment_Clk();
});
Cypress.Commands.add("Transaction_Summ_val", (jsonname, todaysDate) => {
  cy.wait(500);
  cy.verify_transactionSummaryUItext(jsonname);
  cy.Transaction_details_fetch(jsonname, todaysDate);
});
Cypress.Commands.add("Transaction_details_fetch", (jsonname, todaysDate) => {
  var element = {},
    cart = [];

  cy.fixture("/checkout/" + jsonname).then((data) => {
    var paymentinfo = data.sposRequest.payment[0];
    if (paymentinfo.type == "ACCOUNT") {
      //cy.get(":nth-child(4) > :nth-child(1) > .summary-value")
      cy.get("div > div.charge-summary > div.inner-panel-payment.ng-star-inserted > div > div:nth-child(1) > div.summary-value")
        .invoke("text")
        .then((totprice) => {
          cy.log("Total Price: " + totprice);
          element.total_price = totprice;

          cy.log(element.trx_no);
          cy.wrap(element.trx_no).as("global_trx");

          cy.log(element.total_price);
          cy.wrap(element.total_price).as("global_total_price");
        });
    } else {
      cy.get(
        "div.inner-panel-payment.ng-star-inserted > div > div:nth-child(1) > span"
      )
        .invoke("text")
        .then((totprice) => {
          cy.log("Total Price: " + totprice);
          element.total_price = totprice;

          cy.log(element.trx_no);
          cy.wrap(element.trx_no).as("global_trx");

          cy.log(element.total_price);
          cy.wrap(element.total_price).as("global_total_price");
        });
    }

    cy.fixture("/checkout/" + jsonname).then((data) => {
      cy.get("div.transaction-id")
        .invoke("text")
        .as("retailTransactionId")
        .then((retailTransactionId) => {
          cy.log("Transaction id: " + retailTransactionId);
          element.trx_no = retailTransactionId.substring(13).trim();

          //cy.log("Transaction id got from UI" + data.sposRequest.retailTransactionId)
          if (data.sposRequest.hasOwnProperty("shipmentrequest")) 
          {
            if (data.sposRequest.shipmentrequest[0].hasOwnProperty("shipment_type")) 
            {
              if ( data.sposRequest.shipmentrequest[0].shipment_type == "MPS_SHIPMENT") 
              {
                cy.log("MPS Transaction detail fetch need to be implemented");
              } 
              
              else {
                cy.log("SPS Trakcin it fetch")
                cy.get(
                  "edl-table-row > div > div.columns > edl-table-column:nth-child(1)"
                )
                  .invoke("text")
                  .then((tracking_number) => {
                    cy.log("######");
                    cy.log("Tracking Number id: " + tracking_number);
                    element.track_no = tracking_number.substring(1, 13);
                    cy.writeFile(
                      "cypress/output/CheckoutResults_" + todaysDate + ".csv",
                      data.sposRequest.testcase.testcasename +
                        "," +
                        "SALE" +
                        "," +
                        element.track_no +
                        "," +
                        element.trx_no +
                        "," +
                        element.total_price +
                        "\r\n",
                      { flag: "a+" }
                    );

                    cy.log(
                      "Tracking Number id got from UI" +
                        data.sposRequest.trackingnumber
                    );
                  });
              }
            }
            //}
          } else {
            cy.writeFile(
              "cypress/output/CheckoutResults_" + todaysDate + ".csv",
              data.sposRequest.testcase.testcasename +
                "," +
                "SALE" +
                "," +
                element.trx_no +
                "," +
                element.total_price +
                "\r\n",
              { flag: "a+" }
            );
          }
          cart.push(element);
          data.sposRequest.Tracking_details = cart;
          cy.log(data.sposRequest.Tracking_details);
          cy.writeFile("cypress/fixtures/checkout/temp.json", { cart });
         // cy.writeFile("cypress/fixtures/checkout/" + jsonname, data);
        });
    });
  });
});
Cypress.Commands.add(
  "Refund_Transaction_details_fetch",
  (jsonname, todaysDate) => {
    var element = {},
      cart = [];

    cy.fixture("/checkout/" + jsonname).then((data) => {
      var paymentinfo = data.sposRequest.payment[0];

      if (paymentinfo.type == "ACCOUNT") {
        cy.get(":nth-child(4) > :nth-child(1) > .summary-value")
          .invoke("text")
          .then((totprice) => {
            cy.log("Total Price: " + totprice);
            element.total_price = totprice;

            cy.log(element.trx_no);
            cy.wrap(element.trx_no).as("global_trx");

            cy.log(element.total_price);
            cy.wrap(element.total_price).as("global_total_price");
          });
      } else {
        cy.get(
          "div.inner-panel-payment.ng-star-inserted > div > div:nth-child(1) > span"
        )
          .invoke("text")
          .then((totprice) => {
            cy.log("Total Price: " + totprice);
            element.total_price = totprice;

            cy.log(element.trx_no);
            cy.wrap(element.trx_no).as("global_trx");

            cy.log(element.total_price);
            cy.wrap(element.total_price).as("global_total_price");
          });
      }

      cy.fixture("/checkout/" + jsonname).then((data) => {
        cy.get("div.transaction-id")
          .invoke("text")
          .then((retailTransactionId) => {
            cy.log("Transaction id: " + retailTransactionId);
            //retailTransactionId
            element.trx_no = retailTransactionId.substring(13, 34);
            cy.log(element.trx_no);
            //cy.log("Transaction id got from UI" + data.sposRequest.retailTransactionId)
            if (data.sposRequest.hasOwnProperty("shipmentrequest")) {
              cy.get(
                "edl-table-row > div > div.columns > edl-table-column:nth-child(1)"
              )
                .invoke("text")
                .then((tracking_number) => {
                  cy.log("######");
                  cy.log("Tracking Number id: " + tracking_number);
                  element.track_no = tracking_number.substring(1, 13);

                  cy.log(
                    "Tracking Number id got from UI" +
                      data.sposRequest.trackingnumber
                  );
                  cy.writeFile(
                    "cypress/output/CheckoutResults_" + todaysDate + ".csv",
                    data.sposRequest.testcase.testcasename +
                      "," +
                      "REFUND" +
                      "," +
                      element.track_no +
                      "," +
                      element.trx_no +
                      "," +
                      element.total_price +
                      "\r\n",
                    { flag: "a+" }
                  );
                });
            } else {
              cy.writeFile(
                "cypress/output/CheckoutResults_" + todaysDate + ".csv",
                data.sposRequest.testcase.testcasename +
                  "," +
                  "REFUND" +
                  "," +
                  element.trx_no +
                  "," +
                  element.total_price +
                  "\r\n",
                { flag: "a+" }
              );
            }
            cart.push(element);
            data.sposRequest.Tracking_details = cart;
            cy.log(data.sposRequest.Tracking_details);
            cy.writeFile("cypress/fixtures/checkout/" + jsonname, data);
            // cy.writeFile('cypress/output/CheckoutResults_' + todaysDate + '.csv',  data.sposRequest.testcase.testcasename+ "," + element.track_no + "," + element.trx_no +'\r\n', { flag: 'a+' })
          });
      });
    });
  }
);

Cypress.Commands.add(
  "Refund_Transaction_details_fetch",
  (jsonname, todaysDate) => {
    var element = {},
      cart = [];

    cy.fixture("/checkout/" + jsonname).then((data) => {
      var paymentinfo = data.sposRequest.payment[0];

      if (paymentinfo.type == "ACCOUNT") {
        cy.get(":nth-child(4) > :nth-child(1) > .summary-value")
          .invoke("text")
          .then((totprice) => {
            cy.log("Total Price: " + totprice);
            element.total_price = totprice;

            cy.log(element.trx_no);
            cy.wrap(element.trx_no).as("global_trx");

            cy.log(element.total_price);
            cy.wrap(element.total_price).as("global_total_price");
          });
      } else {
        cy.get(
          "div.inner-panel-payment.ng-star-inserted > div > div:nth-child(1) > span"
        )
          .invoke("text")
          .then((totprice) => {
            cy.log("Total Price: " + totprice);
            element.total_price = totprice;

            cy.log(element.trx_no);
            cy.wrap(element.trx_no).as("global_trx");

            cy.log(element.total_price);
            cy.wrap(element.total_price).as("global_total_price");
          });
      }

      cy.fixture("/checkout/" + jsonname).then((data) => {
        cy.get("div.transaction-id")
          .invoke("text")
          .then((retailTransactionId) => {
            cy.log("Transaction id: " + retailTransactionId);
            //retailTransactionId
            element.trx_no = retailTransactionId.substring(13, 34);
            cy.log(element.trx_no);
            //cy.log("Transaction id got from UI" + data.sposRequest.retailTransactionId)
            if (data.sposRequest.hasOwnProperty("shipmentrequest")) {
              cy.get(
                "edl-table-row > div > div.columns > edl-table-column:nth-child(1)"
              )
                .invoke("text")
                .then((tracking_number) => {
                  cy.log("######");
                  cy.log("Tracking Number id: " + tracking_number);
                  element.track_no = tracking_number.substring(1, 13);

                  cy.log(
                    "Tracking Number id got from UI" +
                      data.sposRequest.trackingnumber
                  );
                  cy.writeFile(
                    "cypress/output/CheckoutResults_" + todaysDate + ".csv",
                    data.sposRequest.testcase.testcasename +
                      "," +
                      "REFUND" +
                      "," +
                      element.track_no +
                      "," +
                      element.trx_no +
                      "," +
                      element.total_price +
                      "\r\n",
                    { flag: "a+" }
                  );
                });
            } else {
              cy.writeFile(
                "cypress/output/CheckoutResults_" + todaysDate + ".csv",
                data.sposRequest.testcase.testcasename +
                  "," +
                  "REFUND" +
                  "," +
                  element.trx_no +
                  "," +
                  element.total_price +
                  "\r\n",
                { flag: "a+" }
              );
            }
            cart.push(element);
            data.sposRequest.Tracking_details = cart;
            cy.log(data.sposRequest.Tracking_details);
            cy.writeFile("cypress/fixtures/checkout/" + jsonname, data);
            // cy.writeFile('cypress/output/CheckoutResults_' + todaysDate + '.csv',  data.sposRequest.testcase.testcasename+ "," + element.track_no + "," + element.trx_no +'\r\n', { flag: 'a+' })
          });
      });
    });
  }
);
Cypress.Commands.add("Tender_Cash", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.get("edl-tab-header").contains("Cash").click();
    cy.Payby_Cash_Assertion();
    // cy.rounded_amt_clk()
    cy.actual_amt_clk();
    cy.TenderPayment_Clk();
    cy.Waiting_for_Till();
    cy.Cash_Drawer_assrtn();
    cy.Payment_Success_Msg(data);
    // cy.Receipt_Modal_skip()
  });
});
Cypress.Commands.add("Cash_Select", () => {
  cy.get("edl-tab-header").contains("Cash").click();
});

Cypress.Commands.add("Tender_Cash_round_amt", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.get("edl-tab-header").contains("Cash").click();
    // cy.Payby_Cash_Assertion();
    cy.rounded_amt_clk();
    cy.TenderPayment_Clk();
    cy.Waiting_for_Till();
    cy.Cash_Drawer_assrtn();
    cy.Payment_Success_Msg(data);
    // cy.Receipt_Modal_skip()
  });
});
Cypress.Commands.add("Receipt_Modal_skip", () => {
  cy.wait(1500);
  cy.get(
    "body > div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-7.col-xl-5 > div.modal-content > div.button-div > button:nth-child(2)"
  ).click();
  cy.get("p.label-header")
    .eq(0)
    .invoke("text")
    .then(function (header) {
      expect(header).to.equal("Select Receipt Option");
    });

  cy.get("div.modal-content > div.button-div > button:nth-child(1)")
    .eq(0)
    .invoke("text")
    .then(function (success) {
      expect(success).contains("NO RECEIPT");
    });
  cy.get("div.button-div > button:nth-child(2)")
    .eq(0)
    .invoke("text")
    .then(function (success) {
      expect(success).contains("PRINT RECEIPT");
    });
  cy.wait(500);
  cy.get(".visible > .modal > .header > .close-container > edl-icon").click();
  //cy.get(":nth-child(16) > .modal > .header > .close-container > edl-icon").click();
});


Cypress.Commands.add("Receipt_Modal_skip_mps", () => {
  //First Receipt modal
  cy.get(
    "body > div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-7.col-xl-5 > div.modal-content > div.button-div > button:nth-child(2)"
  ).click();
  cy.wait(500);
  cy.get(
    "body > div:nth-child(19) > div.modal.col.col-12.col-m-11.col-l-7.col-xl-5 > div.modal-content > div.button-div > button:nth-child(2)"
  ).click();
  //cy.get("div.modal-content > div.button-div > button:nth-child(1)");
  cy.wait(1500);
  cy.get(
    ':nth-child(19) > .modal > .modal-content > .button-div > [tertiary=""]'
  ).click();
})

Cypress.Commands.add("Receipt_Modal_Print_clk", () => {
  cy.get("p.label-header")
    .eq(0)
    .invoke("text")
    .then(function (header) {
      expect(header).to.equal("Select Receipt Option");
    });
  cy.get("div.modal-content > div.button-div > button:nth-child(1)")
    .eq(0)
    .invoke("text")
    .then(function (success) {
      expect(success).contains("NO RECEIPT");
    });
  cy.get("div.button-div > button:nth-child(2)")
    .eq(0)
    .invoke("text")
    .then((success) => {
      expect(success).contains("PRINT RECEIPT");
    });
  cy.get("div.button-div > button:nth-child(2)").eq(0).click();
  cy.Receipt_Check_valdn();
});
Cypress.Commands.add("Receipt_Modal_NO_Print_clk", () => {
  cy.wait(1500);
  //Label
  cy.get(
    "body > div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-7.col-xl-5 > div.modal-content > div.button-div > button:nth-child(2)"
  ).click();

  cy.get("p.label-header").should("contain.text", "Select Receipt Option");
  cy.get("div.modal-content > div.button-div > button:nth-child(1)")
    .eq(0)
    .should("contain.text", "NO RECEIPT")
    .click({
      force: true,
    });
  cy.get("div.button-div > button:nth-child(2)")
    .eq(0)
    .invoke("text")
    .then(function (success) {
      expect(success).contains("PRINT RECEIPT");
    });
  cy.No_Receipt_Check_valdn();
});
Cypress.Commands.add("TenderPayment_Clk", () => {
  cy.get(".tender-cash > .pay-btn").contains("Tender Payment").click({
    force: true,
  });
});
Cypress.Commands.add("TenderPayment_check_Clk", () => {
  cy.wait(250);
  cy.get("#edl-tab-body-generated-2 > button")
    .contains("Tender Payment")
    .click();
  cy.wait(100);
});
Cypress.Commands.add("TenderPayment_check_Clk_shp", () => {
  cy.wait(250);
  cy.get("#edl-tab-body-generated-7 > button")
    .contains("Tender Payment")
    .click();
  cy.wait(100);
});
Cypress.Commands.add("Waiting_for_Till", () => {
  cy.wait(250);
  cy.get(
    "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
  ).contains("Waiting for Till");
  cy.get(1500);
});
Cypress.Commands.add("Cash_Drawer_assrtn", () => {
  cy.get(
    ".visible > .modal > .modal-content > .container > .container__icon-large"
  ).should("be.visible");
  cy.get(
    ".visible > .modal > .modal-content > .button-group > :nth-child(1)"
  ).should("contain.text", "RETRY");
  cy.get(
    ".visible > .modal > .modal-content > .container > .container__sub-title"
  ).should("contain.text", "change due");
  // cy.get(
  //   '.visible > .modal > .modal-content > .button-group > [primary=""]'
  // ).should("contain.text", "CONTINUE");
  cy.get(
    ".visible > .modal > .modal-content > .container > .container__note-panel > .container__note"
  ).should(
    "contain.text",
    "Check the device and press Retry to attempt to use the  drawer again. Press Continue to finalize the transaction."
  );
  cy.get(".visible > .modal > .modal-content > .container > h2").should(
    "contain.text",
    "Cash drawer is offline."
  );
  //cy.get('.visible > .modal > .modal-content > .button-group > :nth-child(1)').should('contain.text', 'RETRY').click()
  // cy.wait(2000)
  cy.get('.visible > .modal > .modal-content > .button-group > [primary=""]')
    .should("contain.text", "CONTINUE")
    .click();
});
Cypress.Commands.add("Cash_Refund_Drawer_assrtn", () => {
  cy.get(
    ".visible > .modal > .modal-content > .container > .container__icon-large"
  ).should("be.visible");
  cy.get(
    ".visible > .modal > .modal-content > .button-group > :nth-child(1)"
  ).should("contain.text", "RETRY");
  cy.get(
    ".visible > .modal > .modal-content > .container > .container__sub-title"
  ).should("contain.text", "refund due");
  // cy.get(
  //   '.visible > .modal > .modal-content > .button-group > [primary=""]'
  // ).should("contain.text", "CONTINUE");
  //cy.get('.visible > .modal > .modal-content > .container > .container__note-panel > .container__note').should('contain.text', 'Press Retry to attempt to open the drawer again.')
  cy.get(".visible > .modal > .modal-content > .container > h2").should(
    "contain.text",
    "Cash drawer is offline."
  );
  //cy.get('.visible > .modal > .modal-content > .button-group > :nth-child(1)').should('contain.text', 'RETRY').click()
  //cy.wait(2000)
  cy.get('.visible > .modal > .modal-content > .button-group > [primary=""]')
    .should("contain.text", "CONTINUE")
    .click();
});
Cypress.Commands.add("Payby_Cash_Assertion", () => {
  // cy.get('#custom-input-2').should('be.enabled')
  cy.get("button.btn-ammount").should("contain.text", "$");
  cy.get("button.btn-incrementammount.ng-star-inserted").should(
    "contain.text",
    "$"
  );
  cy.get('input[placeholder="0.00"]').should("be.visible");
  //cy.get('#edl-tab-body-generated-1 > h3').should('contain.text', 'Amount Received')
  cy.get("edl-currency > div > label").should("contain.text", "Enter Amount");
  cy.get('edl-icon[icon="currency"]').should("be.visible");
  cy.get("div.center-content > h2").should("be.visible");
  cy.get("div.center-content > p").should(
    "contain.text",
    "Select Payment Method"
  );
  //cy.get('button.btn-incrementammount.ng-star-inserted').click()
});
Cypress.Commands.add("rounded_amt_clk", () => {
  cy.get("button.btn-ammount.ng-star-inserted")
    .should("contain.text", "$")
    .should("contain.text", ".00")
    .click();
});
Cypress.Commands.add("Tender_Check", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.get("edl-tab-header").contains("Check").click();
    cy.wait(1000);
    cy.TenderPayment_check_Clk();
    cy.Check_Processing_Modals(jsonname);
  });
});
Cypress.Commands.add("Tender_Check_shp", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.get("edl-tab-header").contains("Check").click();
    cy.wait(1000);
    cy.TenderPayment_check_Clk_shp();
    cy.Check_Processing_Modals(jsonname);
  });
});
Cypress.Commands.add("Check_Processing_Modals", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.get(
      "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
    ).should("contains.text", "Pay With Check");
    cy.get(
      "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div.row.modal-container__content > p"
    ).should("contains.text", "Payment processing, please wait.");
    if (data.sposRequest.hasOwnProperty("shipmentrequest")) {
      cy.Lable_Err_excptn();
    }
    cy.get(
      "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
    ).should("contains.text", "Payment Success");
    //cy.get('div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(2) > p').should('contains.text', '$').should('contains.text', 'paid with CHECK')
    cy.get(
      "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > edl-icon"
    ).should("be.visible");
  });
});
Cypress.Commands.add("actual_amt_clk", () => {
  cy.get("button.btn-ammount").eq(0).click();
});
Cypress.Commands.add("Chkout_cartaction_cvrn_list_icon_clk", () => {
  cy.get("edl-menu > div > button>edl-icon").click();
});
Cypress.Commands.add("Action_View_cart_clk", () => {
  cy.get("edl-menu-item:nth-child(2)>a")
    .should("contain.text", "View Cart Details")
    .click();
});
Cypress.Commands.add("Action_Remove_all_clk", () => {
  cy.get("edl-menu button")
    .should("be.enabled")
    .click()
    .then(function () {
      cy.get("edl-menu-item a").eq(2).click();
    });
  cy.get("div.no-items-container--header").should("be.visible");
});
Cypress.Commands.add("Discount_Btn_Clk", () => {
  cy.get("div.discount-button>button")
    .should("contain.text", "ADD DISCOUNT")
    .click();
});
Cypress.Commands.add("Discount_tab_selection", () => {
  //cy.get('div.tab-list>#edl-tab-header-generated-3').should('contain.text', 'Discounts').click()
  cy.get('div.div-discount div.tab-list[role="tablist"] edl-tab-header')
    .eq(0)
    .should("contain.text", "Discounts")
    .click();
});
Cypress.Commands.add("Customer_Satisfaction_tab_selection", () => {
  //cy.get('div.tab-list>#edl-tab-header-generated-4').should('contain.text', 'Customer Satisfaction').click()
  cy.get('div.div-discount div.tab-list[role="tablist"] edl-tab-header')
    .eq(1)
    .should("contain.text", "Customer Satisfaction")
    .click();
});
Cypress.Commands.add("Discoutn_tab_assertion", (sku) => {
  /*cy.Action_Additem_clk()
    cy.sku_enter(sku)
    cy.Add_to_cart_btn_clk()
    cy.Discount_Btn_Clk()*/
  cy.Discount_tab_selection();
  cy.get("#edl-tab-body-generated-3 > form > div > button").should(
    "be.disabled"
  );
  cy.get(
    ".visible > .modal > .modal-content > .main-container > .title-header"
  ).should("contain.text", "Discounts and Promos");
  cy.get("#edl-tab-body-generated-3 > p").should(
    "contain.text",
    "Enter Promo Code"
  );
  cy.get("#promo > div > label").should("contain.text", "Promo Code");
  //check for empty promo code error
  cy.get("div.input-wrapper>#promo").click();
  cy.get(".visible > .modal > .modal-content > .main-container > .title-header")
    .should("contain.text", "Discounts and Promos")
    .click();
  cy.get("div.subtext").should("contain.text", " Please Enter Promo Code ");
  cy.get("div.input-wrapper>#promo").type("FXO220");
  cy.get("#edl-tab-body-generated-3 > form > div > button").should(
    "not.be.disabled"
  );
  cy.get("div.close-modal>edl-icon").eq(4).click();
});
Cypress.Commands.add("enter_Discount", (jsonname) => {
  //cy.fixture('/checkout/' + jsonname).then(function (data) {
  cy.fixture("/rtship/jsons/" + jsonname).then(function (data) {
    if (data.sposRequest.hasOwnProperty("discount")) {
      var discount = data.sposRequest.discount;
      if (discount.hasOwnProperty("promoCd")) {
        cy.Discount_Btn_Clk();
        cy.Discount_tab_selection();
        cy.get("div.input-wrapper>#promo").type(discount.promoCd.trim());
        cy.get("button.apply-btn")
          .contains("Apply")
          .should("not.be.disabled")
          .click();
      }
      if (discount.hasOwnProperty("custSatisfaction")) {
        if (
          discount.custSatisfaction.hasOwnProperty("percentOff") ||
          discount.custSatisfaction.hasOwnProperty("dollarsOff")
        ) {
          cy.Discount_Btn_Clk();
          cy.Customer_Satisfaction_tab_selection();
          if (discount.custSatisfaction.hasOwnProperty("percentOff")) {
            //   div.percent-off > edl-input>div>div>input
            cy.get("div.percent-off > edl-input>div>div>input").type(
              discount.custSatisfaction.percentOff
            );
          } else if (discount.custSatisfaction.hasOwnProperty("dollarsOff")) {
            cy.get("input#dollarsoff").type(
              discount.custSatisfaction.dollarsOff
            );
          }
          cy.get("div.discount-reason")
            .find(".discount-reason edl-dropdown-item div")
            .each((el, index, $list) => {
              const txt = el.text();
              if (
                txt
                  .trim()
                  .toLowerCase()
                  .includes(
                    discount.custSatisfaction.discountReason
                      .trim()
                      .toLowerCase()
                  )
              ) {
                cy.get(
                  'input[placeholder="Select reason for Discount"]'
                ).click();
                cy.get(".discount-reason edl-dropdown-item div")
                  .eq(index)
                  .click();
              }
            });
          //  cy.get('edl-dropdown.discount-reason edl-dropdown-item div').contains(discount.custSatisfaction.discountReason).click()
          if (discount.custSatisfaction.discountReason.includes("Other")) {
            cy.get('textarea[aria-label="Enter Discount Reason"]')
              .should("not.be.disabled")
              .type(discount.custSatisfaction.discountReasonText);
          }
          cy.get("button.customersatisfaction-apply")
            .contains("Apply")
            .should("not.be.disabled")
            .click();
        }
      }
    }
  });
});
Cypress.Commands.add("enter_Discount_chk", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    //cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
    var discount;
    if (data.hasOwnProperty("sposRequest")) {
      discount = data.sposRequest.discount;
    } else {
      discount = data.discount;
    }
    //  if (data.sposRequest.hasOwnProperty('discount')) {
    //    var discount = data.sposRequest.discount;
    if (discount.hasOwnProperty("promoCd")) {
      cy.Discount_Btn_Clk();
      cy.Discount_tab_selection();
      cy.get("div.input-wrapper>#promo").type(discount.promoCd);
      cy.wait(200);
      cy.get("button.apply-btn")
        .contains("Apply")
        .should("not.be.disabled")
        .click({
          force: true,
        });
      //cy.get('.apply-btn')
    }
    if (discount.hasOwnProperty("custSatisfaction")) {
      if (
        discount.custSatisfaction.hasOwnProperty("percentOff") ||
        discount.custSatisfaction.hasOwnProperty("dollarsOff")
      ) {
        cy.Discount_Btn_Clk();
        cy.Customer_Satisfaction_tab_selection();
        if (discount.custSatisfaction.hasOwnProperty("percentOff")) {
          cy.get("div.percent-off > edl-input>div>div>input").type(
            discount.custSatisfaction.percentOff
          );
        } else if (discount.custSatisfaction.hasOwnProperty("dollarsOff")) {
          cy.get("input#dollarsoff").type(discount.custSatisfaction.dollarsOff);
        }
        cy.get("div.discount-reason")
          .find(".discount-reason edl-dropdown-item div")
          .each((el, index, $list) => {
            const txt = el.text();
            if (
              txt
                .trim()
                .toLowerCase()
                .includes(
                  discount.custSatisfaction.discountReason.trim().toLowerCase()
                )
            ) {
              cy.get('input[placeholder="Select reason for Discount"]').click();
              cy.get(".discount-reason edl-dropdown-item div")
                .eq(index)
                .click();
            }
          });
        //  cy.get('edl-dropdown.discount-reason edl-dropdown-item div').contains(discount.custSatisfaction.discountReason).click()
        if (discount.custSatisfaction.discountReason.includes("Other")) {
          cy.get('textarea[aria-label="Enter Discount Reason"]')
            .should("not.be.disabled")
            .type(discount.custSatisfaction.discountReasonText);
        }
        cy.get("button.customersatisfaction-apply")
          .contains("Apply")
          .should("not.be.disabled")
          .click();
      }
    }
    //}
  });
});
Cypress.Commands.add("enter_Multiple_Discount", (jsonname) => {
  //cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    var discount;
    if (data.hasOwnProperty("sposRequest")) {
      discount = data.sposRequest.discount;
    } else {
      discount = data.discount;
    }
    //  if (data.sposRequest.hasOwnProperty('discount')) {
    //    var discount = data.sposRequest.discount;
    if (discount.hasOwnProperty("promoCd")) {
      cy.Discount_Btn_Clk();
      cy.Discount_tab_selection();
      cy.get("div.input-wrapper>#promo").type(discount.promoCd);
      cy.wait(200);
      cy.get("button.apply-btn")
        .contains("Apply")
        .should("not.be.disabled")
        .click({
          force: true,
        });
      //cy.get('.apply-btn')
    }
    if (discount.hasOwnProperty("promoCd_1")) {
      cy.Discount_Btn_Clk();
      cy.Discount_tab_selection();
      cy.get("div.input-wrapper>#promo").type(discount.promoCd_1);
      cy.wait(200);
      cy.get("button.apply-btn")
        .contains("Apply")
        .should("not.be.disabled")
        .click({
          force: true,
        });
      //cy.get('.apply-btn')
    }
    if (discount.hasOwnProperty("custSatisfaction")) {
      if (
        discount.custSatisfaction.hasOwnProperty("percentOff") ||
        discount.custSatisfaction.hasOwnProperty("dollarsOff")
      ) {
        cy.Discount_Btn_Clk();
        cy.Customer_Satisfaction_tab_selection();
        if (discount.custSatisfaction.hasOwnProperty("percentOff")) {
          cy.get("div.percent-off > edl-input>div>div>input").type(
            discount.custSatisfaction.percentOff
          );
        } else if (discount.custSatisfaction.hasOwnProperty("dollarsOff")) {
          cy.get("input#dollarsoff").type(discount.custSatisfaction.dollarsOff);
        }
        cy.get("div.discount-reason")
          .find(".discount-reason edl-dropdown-item div")
          .each((el, index, $list) => {
            const txt = el.text();
            if (
              txt
                .trim()
                .toLowerCase()
                .includes(
                  discount.custSatisfaction.discountReason.trim().toLowerCase()
                )
            ) {
              cy.get('input[placeholder="Select reason for Discount"]').click();
              cy.get(".discount-reason edl-dropdown-item div")
                .eq(index)
                .click();
            }
          });
        //  cy.get('edl-dropdown.discount-reason edl-dropdown-item div').contains(discount.custSatisfaction.discountReason).click()
        if (discount.custSatisfaction.discountReason.includes("Other")) {
          cy.get('textarea[aria-label="Enter Discount Reason"]')
            .should("not.be.disabled")
            .type(discount.custSatisfaction.discountReasonText);
        }
        cy.get("button.customersatisfaction-apply")
          .contains("Apply")
          .should("not.be.disabled")
          .click();
      }
    }
    //}
  });
});
Cypress.Commands.add("enter_single_promo_Discount", (jsonname) => {
  //cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    var discount;
    if (data.hasOwnProperty("sposRequest")) {
      discount = data.sposRequest.discount;
    } else {
      discount = data.discount;
    }
    //  if (data.sposRequest.hasOwnProperty('discount')) {
    //    var discount = data.sposRequest.discount;
    if (discount.hasOwnProperty("promoCd")) {
      cy.Discount_Btn_Clk();
      cy.Discount_tab_selection();
      cy.get("div.input-wrapper>#promo").type(discount.promoCd);
      cy.wait(200);
      cy.get("button.apply-btn")
        .contains("Apply")
        .should("not.be.disabled")
        .click({
          force: true,
        });
      //cy.get('.apply-btn')
    }
  });
});
Cypress.Commands.add("enter_single_cust_sat_Discount", (jsonname) => {
  //cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    var discount;
    if (data.hasOwnProperty("sposRequest")) {
      discount = data.sposRequest.discount;
    } else {
      discount = data.discount;
    }
    //  if (data.sposRequest.hasOwnProperty('discount')) {
    //    var discount = data.sposRequest.discount;
    if (discount.hasOwnProperty("custSatisfaction")) {
      if (
        discount.custSatisfaction.hasOwnProperty("percentOff") ||
        discount.custSatisfaction.hasOwnProperty("dollarsOff")
      ) {
        cy.Discount_Btn_Clk();
        cy.Customer_Satisfaction_tab_selection();
        if (discount.custSatisfaction.hasOwnProperty("percentOff")) {
          cy.get("div.percent-off > edl-input>div>div>input").type(
            discount.custSatisfaction.percentOff
          );
        } else if (discount.custSatisfaction.hasOwnProperty("dollarsOff")) {
          cy.get("input#dollarsoff").type(discount.custSatisfaction.dollarsOff);
        }
        cy.get("div.discount-reason")
          .find(".discount-reason edl-dropdown-item div")
          .each((el, index, $list) => {
            const txt = el.text();
            if (
              txt
                .trim()
                .toLowerCase()
                .includes(
                  discount.custSatisfaction.discountReason.trim().toLowerCase()
                )
            ) {
              cy.get('input[placeholder="Select reason for Discount"]').click();
              cy.get(".discount-reason edl-dropdown-item div")
                .eq(index)
                .click();
            }
          });
        //  cy.get('edl-dropdown.discount-reason edl-dropdown-item div').contains(discount.custSatisfaction.discountReason).click()
        if (discount.custSatisfaction.discountReason.includes("Other")) {
          cy.get('textarea[aria-label="Enter Discount Reason"]')
            .should("not.be.disabled")
            .type(discount.custSatisfaction.discountReasonText);
        }
        cy.get("button.customersatisfaction-apply")
          .contains("Apply")
          .should("not.be.disabled")
          .click();
      }
    }
    //}
  });
});
Cypress.Commands.add("Multiple_Discount_assert", (jsonname) => {
  //cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    var discount_1;
    if (data.hasOwnProperty("sposRequest")) {
      discount_1 = data.sposRequest.discount;
    } else {
      discount_1 = data.discount;
    }
    //  if (data.sposRequest.hasOwnProperty('discount')) {
    //    var discount = data.sposRequest.discount;
    if (discount_1.hasOwnProperty("promoCd")) {
      //for (var i = 2; i < =discount_1.disc_no; i++) {
      cy.get(
        "div.column.right > lib-checkout-summary > form > div.discount-button.ng-star-inserted > div:nth-child(2) > div > label"
      ).should("contain.text", discount_1.promoCd);
      cy.get(
        "div.discount-button.ng-star-inserted > div:nth-child(2) > div > span"
      ).should("contain.text", "($");
      //cy.get('div.discount-button.ng-star-inserted > div:nth-child(2) > div > span').should('
      //}
    }
    if (discount_1.hasOwnProperty("promoCd_1")) {
      //for (var i = 2; i < =discount_1.disc_no; i++) {
      cy.get(
        "div.column.right > lib-checkout-summary > form > div.discount-button.ng-star-inserted > div:nth-child(3) > div > label"
      ).should("contain.text", discount_1.promoCd_1);
      cy.get(
        "div.discount-button.ng-star-inserted > div:nth-child(3) > div > span"
      ).should("contain.text", "($");
      //}
    }
    if (discount_1.hasOwnProperty("custSatisfaction")) {
      // for (var j = 2; j < discount_1.disc_no + 2;j++) {
      cy.get(
        "div.discount-button.ng-star-inserted > div:nth-child(4) > div > label"
      ).should("contain.text", "Customer Satisfaction");
      cy.get(
        "div.discount-button.ng-star-inserted > div:nth-child(4) > div > span"
      ).should("contain.text", "($");
      //}
    }
  });
});
Cypress.Commands.add("Single_Cust_sat_assert", (jsonname) => {
  //cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    var discount_1;
    if (data.hasOwnProperty("sposRequest")) {
      discount_1 = data.sposRequest.discount;
    } else {
      discount_1 = data.discount;
    }
    //  if (data.sposRequest.hasOwnProperty('discount')) {
    //    var discount = data.sposRequest.discount;
    if (discount_1.hasOwnProperty("custSatisfaction")) {
      // for (var j = 2; j < discount_1.disc_no + 2;j++) {
      cy.get(
        "div.discount-button.ng-star-inserted > div:nth-child(2) > div > label"
      ).should("contain.text", "Customer Satisfaction");
      //}
    }
  });
});
Cypress.Commands.add("Single_promo_disc_assert", (jsonname) => {
  //cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    var discount_1;
    if (data.hasOwnProperty("sposRequest")) {
      discount_1 = data.sposRequest.discount;
    } else {
      discount_1 = data.discount;
    }
    //  if (data.sposRequest.hasOwnProperty('discount')) {
    //    var discount = data.sposRequest.discount;
    if (discount_1.hasOwnProperty("promoCd")) {
      //for (var i = 2; i < =discount_1.disc_no; i++) {
      cy.get(
        "div.column.right > lib-checkout-summary > form > div.discount-button.ng-star-inserted > div:nth-child(2) > div > label"
      ).should("contain.text", discount_1.promoCd);
      cy.get(
        "div.discount-button.ng-star-inserted > div:nth-child(2) > div > span"
      ).should("contain.text", "($");
      //cy.get('div.discount-button.ng-star-inserted > div:nth-child(2) > div > span').should('
      //}
    }
  });
});
Cypress.Commands.add("Edit_Quantity", (edit_qty) => {
  // cy.get('div.columns > edl-table-column.item-value__qty').eq(0).clear().type(edit_qty)
  cy.get(".item-value__qty__input > .input-group > input")
    .clear({
      force: true,
    })
    .type(edit_qty, {
      force: true,
    });
});
Cypress.Commands.add("Customer_Sat_tab_assertion_chk", (sku) => {
  /*cy.Action_Additem_clk()
    cy.sku_enter(sku)
    cy.Add_to_cart_btn_clk()
    cy.Discount_Btn_Clk()*/
  cy.Customer_Satisfaction_tab_selection();
  //label:
  cy.get("#edl-tab-body-generated-4 > p").should(
    "contain.text",
    "Enter either percent or dollar off total transaction"
  );
  cy.get("div.percent-off > edl-input").should("contain.text", "Percent Off");
  cy.get('label[for="dollarsoff"]').should("contain.text", "Dollars Off");
  //percentage_off
  cy.get("div.percent-off > edl-input>div>div>input").type("10");
  //UP
  //cy.get("button.button-top").should("be.enabled").click();
  //cy.get("button.button-bottom").should("be.enabled").click();
  /*cy.get('div.percent-off > edl-input>div>div>input#custom-input-4').invoke('text').then((txt) => {
        expect(txt).to.equal('10')
    })*/
  cy.get(
    "#edl-tab-body-generated-4 > form > div.button-group > button.cancel-payment"
  ).should("not.be.disabled");
  cy.get(
    "#edl-tab-body-generated-4 > form > div.button-group > button.customersatisfaction-apply"
  ).should("be.disabled");
  cy.get("div.discount-reason > edl-dropdown > label").should(
    "contain.text",
    "Discount reason"
  );
  //cy.get('div.discount-reason > edl-dropdown > div > edl-icon').click()
});
Cypress.Commands.add("Customer_Sat_tab_assertion", (sku) => {
  cy.Action_Additem_clk();
  cy.sku_enter(sku);
  cy.Add_to_cart_btn_clk();
  cy.Discount_Btn_Clk();
  cy.Customer_Satisfaction_tab_selection();
  //label:
  cy.get("#edl-tab-body-generated-4 > p").should(
    "contain.text",
    "Enter either percent or dollar off total transaction"
  );
  cy.get("div.percent-off > edl-input").should("contain.text", "Percent Off");
  cy.get('label[for="dollarsoff"]').should("contain.text", "Dollars Off");
  //percentage_off
  cy.get("div.percent-off > edl-input>div>div>input").type("10");
  //UP
  //cy.get("button.button-top").should("be.enabled").click();
  //cy.get("button.button-bottom").should("be.enabled").click();
  /*cy.get('div.percent-off > edl-input>div>div>input#custom-input-4').invoke('text').then((txt) => {
        expect(txt).to.equal('10')
    })*/
  cy.get(
    "#edl-tab-body-generated-4 > form > div.button-group > button.cancel-payment"
  ).should("not.be.disabled");
  cy.get(
    "#edl-tab-body-generated-4 > form > div.button-group > button.customersatisfaction-apply"
  ).should("be.disabled");
  cy.get("div.discount-reason > edl-dropdown > label").should(
    "contain.text",
    "Discount reason"
  );
  //cy.get('div.discount-reason > edl-dropdown > div > edl-icon').click()
});
Cypress.Commands.add("verify_itemcarddetailsUItext", () => {
  cy.click_viewcart();
  cy.get("edl-table-row.shipping-container edl-icon").click();
  cy.get("div.product-description")
    .eq(0)
    .invoke("text")
    .then(function (val) {
      expect(val).to.eq("RECIPIENT");
    });
  cy.get("div.product-description")
    .eq(2)
    .invoke("text")
    .then(function (val) {
      expect(val).to.eq(" DECLARED VALUE");
    });
  cy.get("edl-table-column.recipient-address  div")
    .eq(0)
    .invoke("text")
    .then(function (val) {
      expect(val).to.eq(" ADDRESS ");
    });
  cy.get("edl-table-column.recipient-address  div")
    .eq(1)
    .invoke("text")
    .then(function (val) {
      expect(val).to.eq(" SIGNATURE OPTIONS");
    });
  cy.get("edl-table-column.location-address div").should(
    "have.text",
    " HOLD AT LOCATION"
  );
  cy.get("edl-table-column.weight div.font-style").should(
    "have.text",
    " WEIGHT "
  );
  cy.get("edl-table-column.dimensions div.font-style").should(
    "have.text",
    " DIMENSIONS"
  );
  cy.get("edl-table-column.total-shipping div.font-style").should(
    "have.text",
    " TOTAL "
  );
});
Cypress.Commands.add("Multiple_retailitems", (jsonname) => {
  //cy.fixture('/checkout/Checkout_07.json').then((data) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    // cy.Chkout_cartaction_cvrn_list_icon_clk();
    // cy.get('edl-menu-item:nth-child(3)>a').should('contain.text', 'Remove All').click()
    cy.Action_Remove_all_clk();
    for (let retailitem of data.skucode.split(",")) {
      cy.log("Retail item that going to be added: " + retailitem);
      cy.Action_Additem_clk();
      cy.sku_enter(retailitem);
      cy.Add_to_cart_btn_clk();
      // cy.get('input[placeholder="Enter SKU or UPC"]').type(retailitem, { force: true })
      // cy.Add_to_cart_btn_clk();
    }
    cy.wait(2000);
    cy.get("edl-menu button")
      .click()
      .then(function () {
        cy.get(
          "edl-menu-item.button-designer-lineup__menu-item.disabled"
        ).should("be.visible");
      });
  });
});
Cypress.Commands.add("Add_Multiple_Merchandise_Items", (jsonname) => {
  cy.fixture("/rtship/jsons/" + jsonname).then(function (data) {
    if (data.sposRequest.hasOwnProperty("merchandiseRequest")) {
      var sku_count = data.sposRequest.merchandiseRequest.length;
      cy.log(sku_count + " Retail items going to add");
      for (var i = 0; i < sku_count; i++) {
        var merchandiseItem = data.sposRequest.merchandiseRequest[i];
        cy.log("SKU going to add is " + merchandiseItem.skuCd);
        cy.Action_Additem_clk();
        cy.sku_enter(merchandiseItem.skuCd);
        cy.Add_to_cart_btn_clk();
        cy.wait(2500);
        cy.get("div.columns > edl-table-column.item-value__qty input")
          .eq(i)
          .clear()
          .type(merchandiseItem.skuQty);
        cy.get("div.button-item").click({
          force: true,
        });
      }
      cy.wait(1500);
    }
  });
});
Cypress.Commands.add("Fetch_Write_Price_val", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    if (data.sposRequest.hasOwnProperty("merchandiseRequest")) {
      var sku_count = data.sposRequest.merchandiseRequest.length;
      var unit_price_array = [];
      cy.log(sku_count + " Retail items going to add");
      for (var i = 0; i < sku_count; i++) {
        var merchandiseItem = data.sposRequest.merchandiseRequest[i];
        console.log(i);
        //cy.get('div.columns > edl-table-column.item-value__qty input').eq(i).clear().type(merchandiseItem.skuQty)
        //cy.get('div.transaction-id').invoke('text').then((retailTransactionId) => {
        cy.get(
          "edl-table-column.list-group-item__unit-price.item-value__unit > div > div > span"
        )
          .eq(i)
          .invoke("text")
          .then((unit_price_1) => {
            //const unit_price_array={data.sposRequest.merchandiseRequest[i].unit_price};
            //  var unit_price_array={"unit_price":data.sposRequest.merchandiseRequest[i].unit_price}
            //var myObj={"xyz": jsonname }
            //var unit_price_array=data.sposRequest.merchandiseRequest[0].
            cy.log("Unit price" + unit_price_1);
            //unit_price_array.push(unit_price_1)
            var unit_obj = {
              unit_price: unit_price_1,
            };
            //unit_price=unit_price_1
            // unit_price_array = unit_price_1
            merchandiseItem.push(unit_obj);
            cy.writeFile("cypress/fixtures/checkout/" + jsonname, data);
          });
      }
      /*
            for(let j=0;j<sku_count;j++)
            {
          //  merchandiseItem = data.sposRequest.merchandiseRequest[j]
          data.sposRequest.merchandiseRequest[j].unit_price=unit_price_array[j]
            //merchandiseItem.unit_price=unit_price_array[j]
            }
            cy.wait(2000)
//            cy.writeFile('cypress/fixtures/checkout/' + jsonname, data,{ flag: 'a+' })
*/
    }
  });
});
Cypress.Commands.add("Add_Multiple_Merchandise_Items_chkot", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    if (data.sposRequest.hasOwnProperty("merchandiseRequest")) {
      var sku_count = data.sposRequest.merchandiseRequest.length;
      cy.log(sku_count + " Retail items going to add");
      for (var i = 0; i < sku_count; i++) {
        var merchandiseItem = data.sposRequest.merchandiseRequest[i];
        cy.log("SKU going to add is " + merchandiseItem.skuCd);
        cy.Action_Additem_clk();
        cy.sku_enter(merchandiseItem.skuCd);
        cy.Add_to_cart_btn_clk();
        cy.wait(3000);
        cy.get("div.columns > edl-table-column.item-value__qty input")
          // cy.get(".item-value__qty__input > .input-group > input")
          .eq(i)
          .clear()
          .type(merchandiseItem.skuQty);
        cy.get("div.button-item").click({
          force: true,
        });
      }
      cy.wait(2000);
    }
  });
});

Cypress.Commands.add("Prompt_SKU", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    var Pfp_SKU = data.sposRequest.merchandiseRequest[0].skuCd;
    cy.get("div.modal-content > div:nth-child(3) > h2").contains(
      "Prompt for price SKU"
    );
    cy.get("div.modal-content > div:nth-child(3) > p").contains(
      "Enter the price of SKU"
    );
    cy.get("div.modal-content > div:nth-child(3) > p").should(
      "contain.text",
      Pfp_SKU
    );
    cy.get("div.modal-content > div:nth-child(3) > p").contains(
      "in the field below to add it to the cart."
    );
    //cy.get("form > edl-number-input > div > input[type=number]").attribute('placeholder').should('contain', '$0.0000');
    cy.get(".input-style-currency > .input-group > input").type("100");
    cy.get("div.button-group > button.cart-btn").click();
  });
});

Cypress.Commands.add("Transaction_History_Banner_Click", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.wait(1500);
    cy.get("edl-flyout-menu-item")
      .contains("Transaction History")
      .click({ force: true });
    //.then(() => {
    cy.log("It is clicked on Transaction summary or cart");
    cy.url().then((currenturl) => {
      cy.log("This is current url: " + currenturl);

      if (currenturl.includes("dashboard")) {
        var newurl = currenturl.replace(
          "dashboard",
          "transaction-history/transaction-history"
        );
        cy.log("after modified url: " + newurl);
        //add {failOnStatusCode: false} will ignore the status because Cypress will stop the the run by any 40X status so with {failOnStatusCode: false} will told cypress to continue
        cy.visit(newurl, { failOnStatusCode: false });
        cy.url().should("include", "transaction-history/transaction-history");
      } else if (currenturl.includes("cart/transaction-summary")) {
        var newurl = currenturl.replace(
          "cart/transaction-summary",
          "transaction-history/transaction-history"
        );
        cy.log("after modified url: " + newurl);
        //add {failOnStatusCode: false} will ignore the status because Cypress will stop the the run by any 40X status so with {failOnStatusCode: false} will told cypress to continue
        cy.visit(newurl, { failOnStatusCode: false });
        cy.url().should("include", "transaction-history/transaction-history");
      }
    });
    cy.get(
      "lib-transaction-history > edl-local-header > header > div.header__nav-container > div.header__title-container.header__title-container-title-only > h2"
    )
      .invoke("text")
      .then(function (title) {
        if (title.trim() == "Transaction History") {
          cy.log("Navigated to Transaction History");
        } else {
          cy.wait(1000);
          //        cy.get('span').contains('Transaction History').click()
        }
      });
  });
});

Cypress.Commands.add("total_refund_assert", (jsonname) => {
  //cy.fixture("/checkout/temp.json").then(function (temp) {
  //cy.fixture("/checkout/temp.json").then((data) => {
  cy.Transaction_History_Banner_Click(jsonname);
  /*  var trx_no = data.cart[0].trx_no;
    cy.get('input[placeholder="Scan receipt or enter receipt/transaction #')
      .clear()
      .type(trx_no);*/
  cy.trans_search();
  cy.get("div.columns > edl-table-column:nth-child(3) > div > span").should(
    "contain.text",
    "This item has been fully refunded"
  );
});
//});
Cypress.Commands.add("Transaction_History_Validation", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.Transaction_History_Banner_Click(jsonname);

    cy.get(
      'input[placeholder="Scan receipt or enter receipt/transaction #"]'
    ).should("exist");
    cy.log(data.sposRequest.locationId);
    //Uncomment after FR execution
    /*    cy.get("lib-search-results > div.row > div > div > h3").should(
      "contain.text",
      "Store " + data.sposRequest.locationId
    );
    cy.log(
      "Location is matching with entered location" + data.sposRequest.locationId
    );*/
    /*cy.get('.store > span.store-item-count').should('contain.text', 'items')
        cy.get('edl-table-column:nth-child(1)>span').eq(2).should('contain.text', 'ITEM')*/
    cy.get("edl-table-column:nth-child(2)").should(
      "contain.text",
      "DATE & TIME"
    );
    cy.get("edl-table-column:nth-child(3)").should(
      "contain.text",
      "PAYMENT TYPE"
    );
    cy.get("edl-table-column:nth-child(4)").should("contain.text", "TOTAL");
    cy.get("div.no-results-header.ng-star-inserted").should(
      "contain.text",
      "TRANSACTION SEARCH RESULTS"
    );
    cy.get("div.input-suggestion.ng-star-inserted").should(
      "contain.text",
      "Search by receipt or transaction # or use advanced search criteria to locate a transaction"
    );
    cy.log("Empty Transaction history screen validation Done");
    cy.trans_search();
    cy.get("h4.title")
      .eq(0)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal(" Transaction Information ");
      });
    cy.get("span.info-title")
      .eq(0)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal(" TRANSACTION TYPE ");
      });
    cy.get("span.info-title")
      .eq(1)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal(" TRANSACTION DATE & TIME ");
      });
    cy.get("span.info-title")
      .eq(2)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal("PAYMENT TYPE");
      });
    cy.get("h4.title")
      .eq(1)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal(" Store Information ");
      });
    /* 
     cy.get("span.info-title")
      .eq(3)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.contains("RELATED TRANSACTIONS");
      });
   
      var i = 0;
        for (let information of data.informations.split(',')) {
                cy.get('div.transaction-items').eq(i).invoke('text').then((txt) => {
                    expect(txt).to.equal(information) })
                    i=i+1;
                    cy.log('refund product present')     
                cy.log('refund product present')     
                    cy.log('refund product present')     
                cy.log('refund product present')     
                    cy.log('refund product present')     
                } */
    cy.get("div.transaction-items")
      .eq(0)
      .invoke("text")
      .then((title) => {
        expect(title).contains(" SALE ");
      });
    //cy.get('div.transaction-items').eq(1).invoke('text').then((title) => {
    //    expect(title).to.be.equal(' Nov 18, 2020, 5:18:56 AM ')
    //})
    /*cy.get('div.transaction-items').eq(2).invoke('text').then((title) => {
            expect(title).contains(data.sposRequest.payment_type)
        })*/
    // cy.get('div.transaction-items').eq(3).invoke('text').then((title) => {
    //    expect(title).to.be.equal(' Center 9768 ')
    // })
    //cy.log(credentials.username)
    /* cy.fixture('/checkout/Env_Checkout.json').then(function (credentials) {
             cy.get('div.transaction-items').eq(4).invoke('text').then((title) => {
                 expect(title.trim()).to.be.equal(credentials.username)
             })
         })*/
    /*checkout summary*/
    cy.get("div.checkout-title")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("Total Charged");
        console.log("Checkout summary present");
      });
    cy.get("div.summary-name")
      .eq(0)
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("Subtotal");
        console.log(" Subtotal present ");
      });
    cy.get("div.summary-name")
      .eq(1)
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("Tax");
        console.log(" Tax object text present ");
      });
    cy.get("div.summary-name")
      .eq(2)
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("Total");
        console.log(" Tax Total present ");
      });
    /* 
         cy.get('div.summary-name').eq(3).invoke('text').then((txt) => {
             expect(txt).to.equal('Savings')
             cy.log(' Total Savings present ')
         })
          var i = 0;
          for (let summaryvalues of data.price.split(',')) {
              cy.get('div.summary-value').eq(i).invoke('text').then((txt) => {
                  expect(txt).to.equal(summaryvalues)
              })
              i = i + 1;
              cy.log('Summary value present')
          }
          */
    /*Refund part*/
    cy.get("span.refund-title")
      .eq(0)
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal(" Select Items to Refund ");
        cy.log(" Select items to refund present");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(3)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("ITEM");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(4)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("SKU");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(5)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("QTY");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(6)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("UNIT PRICE");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(7)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("SAVINGS");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(8)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("TOTAL");
      });
  });
});
Cypress.Commands.add("Refund_Trans_Detail_Validation_mps", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.Transaction_History_Banner_Click(jsonname);

    cy.get(
      'input[placeholder="Scan receipt or enter receipt/transaction #"]'
    ).should("exist");
    cy.log(data.sposRequest.locationId);
    
    cy.get("edl-table-column:nth-child(2)").should(
      "contain.text",
      "DATE & TIME"
    );
    cy.get("edl-table-column:nth-child(3)").should(
      "contain.text",
      "PAYMENT TYPE"
    );
    cy.get("edl-table-column:nth-child(4)").should("contain.text", "TOTAL");
    cy.get("div.no-results-header.ng-star-inserted").should(
      "contain.text",
      "TRANSACTION SEARCH RESULTS"
    );
    cy.get("div.input-suggestion.ng-star-inserted").should(
      "contain.text",
      "Search by receipt or transaction # or use advanced search criteria to locate a transaction"
    );
    cy.log("Empty Transaction history screen validation Done");
    cy.trans_search();
  });
});
Cypress.Commands.add("Trans_Detail_Validation_mps", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.Transaction_History_Banner_Click(jsonname);

    cy.get(
      'input[placeholder="Scan receipt or enter receipt/transaction #"]'
    ).should("exist");
    cy.log(data.sposRequest.locationId);
    
    cy.get("edl-table-column:nth-child(2)").should(
      "contain.text",
      "DATE & TIME"
    );
    cy.get("edl-table-column:nth-child(3)").should(
      "contain.text",
      "PAYMENT TYPE"
    );
    cy.get("edl-table-column:nth-child(4)").should("contain.text", "TOTAL");
    cy.get("div.no-results-header.ng-star-inserted").should(
      "contain.text",
      "TRANSACTION SEARCH RESULTS"
    );
    cy.get("div.input-suggestion.ng-star-inserted").should(
      "contain.text",
      "Search by receipt or transaction # or use advanced search criteria to locate a transaction"
    );
    cy.log("Empty Transaction history screen validation Done");
    cy.trans_search();
    cy.get("h4.title")
      .eq(0)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal(" Transaction Information ");
      });
    cy.get("span.info-title")
      .eq(0)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal(" TRANSACTION TYPE ");
      });
    cy.get("span.info-title")
      .eq(1)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal(" TRANSACTION DATE & TIME ");
      });
    cy.get("span.info-title")
      .eq(2)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal("PAYMENT TYPE");
      });
    cy.get("h4.title")
      .eq(1)
      .invoke("text")
      .then((title) => {
        expect(title).to.be.equal(" Store Information ");
      });
    
    cy.get("div.transaction-items")
      .eq(0)
      .invoke("text")
      .then((title) => {
        expect(title).contains(" SALE ");
      });
    
    cy.get("div.checkout-title")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("Total Charged");
        console.log("Checkout summary present");
      });
    cy.get("div.summary-name")
      .eq(0)
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("Subtotal");
        console.log(" Subtotal present ");
      });
    cy.get("div.summary-name")
      .eq(1)
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("Tax");
        console.log(" Tax object text present ");
      });
    cy.get("div.summary-name")
      .eq(2)
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("Total");
        console.log(" Tax Total present ");
      });
    
    /*Refund part*/
    cy.get("span.refund-title")
      .eq(0)
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal(" Select Items to Refund ");
        cy.log(" Select items to refund present");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(3)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("ITEM");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(4)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("SKU");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(5)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("QTY");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(6)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("UNIT PRICE");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(7)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("SAVINGS");
      });
    cy.get("edl-table-heading>div>edl-table-column:nth-child(8)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("TOTAL");
      });
      //QTY
      cy.get("edl-table-column.table-content__qty > span.ng-star-inserted")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal(" 1 ");
      });
      cy.get("span.ng-star-inserted > strong")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal("-");
      });
      cy.get("span.table-content__item-sub.ng-star-inserted")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal(" FedEx Standard Overnight ");
      });
  
  
  

      cy.get("div.buttons-row > button:nth-child(1)")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.equal(" RECEIPT OPTIONS ");
        cy.get("div.buttons-row > button:nth-child(1)").click();
      });
      cy.wait(500);
      //No receipt click
      cy.get("div.button-div > button:nth-child(1)").click();
        
        
      cy.get("edl-table-element > div > form > edl-table-row > div > div.columns > edl-table-column.ng-star-inserted > button > edl-icon").click();
      cy.wait(100);
      cy.get("div.items-container.padding-bar > edl-table-element > div > form > edl-table-row > div > div.columns > edl-table-column.ng-star-inserted > button > edl-icon").click();
      cy.get("edl-table-row > div > div.columns > edl-table-column.table-content__checkbox-heading > edl-checkbox > label > div.visual-checkbox > edl-icon").click();
      cy.get("edl-table-column.table-content__item-heading > div > span")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.contains("Shipment must be stopped in the shipment log and then refunded");
      });
      //shipment details
      cy.get("div:nth-child(1) > span > span > edl-icon").click();
      cy.wait(500);
      cy.get("div.modal-content > div.main-container > h2")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.contains("Shipment Details");
      });
      cy.get("div.shipment-details.ng-star-inserted")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.contains("RECIPIENT");
      });
      cy.get("div:nth-child(3) > div:nth-child(3) > div.ng-star-inserted > div")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.contains("HOLD AT LOCATION");
      });
      cy.get(" div.outer-shipment > div.shipment-details.total-weight > span")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.contains(" Weight");
      });
      cy.get("div.modal-content > div.cancel-shipment > button")
      .invoke("text")
      .then((txt) => {
        expect(txt).to.contains("CLOSE");
        cy.get("div.modal-content > div.cancel-shipment > button").click();
      });
      
  });
});

Cypress.Commands.add("Refund_all", (jsonname) => {
  cy.wait(1000);
  cy.get("div.button-designer-row > button.button-width.refund-btn").should(
    "not.be.enabled"
  );
  cy.get("div.visual-checkbox > edl-icon").eq(1).click();
  //cy.get('edl-table-column.table-content__qty > edl-number-input > div>input').eq(1).click()
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    //cy.get('edl-table-column.table-content__qty > edl-number-input > div>input').eq(0).invoke('text').then((qty) => {
    var qty = data.sposRequest.merchandiseRequest[0].skuQty;
    cy.log(qty);
    /*     var trimqty = qty.trimEnd()
                cy.log(trimqty)
                var substr_qty = trimqty.substring(10)
                cy.log(substr_qty)
                var qty_num = new Number(substr_qty)
                var half_qty_num = qty_num / 2
                var string_qty = new String(half_qty_num)
                cy.log(string_qty)
                */
    var qty_num = new Number(qty);
    /* cy.get('edl-table-column.table-content__qty > edl-number-input > div>input').eq(0).invoke('text').then((qty) => {
             cy.log(qty)
             var trimqty = qty.trimEnd()
             cy.log(trimqty)
             var substr_qty = trimqty.substring(10)
             cy.log(substr_qty)
             var qty_num = new Number(substr_qty)
             */
    var add_1_tynum = qty_num + 1;
    var string_qty = new String(add_1_tynum);
    cy.log(string_qty);
    cy.get("edl-table-column.table-content__qty > edl-number-input > div>input")
      .eq(0)
      .clear()
      .type(string_qty);
    cy.get("span.refund-title").eq(0).click();
    cy.get("span.validate-quantity").should(
      "contain.text",
      "Cannot exceed available quantity"
    );
    cy.get("edl-table-column.table-content__qty > edl-number-input > div>input")
      .eq(0)
      .clear()
      .type(qty);
  });
  cy.wait(1000);
  cy.get("button.button-width.refund-btn").should("be.enabled").click({
    force: true,
  });
  //Edit Refund items click
  cy.get(".button-designer-lineup > button").click({
    force: true,
  });
  // cy.fixture("/checkout/temp.json").then((data) => {

  cy.readFile("cypress/fixtures/checkout/temp.json").then(function (data) {
    var trx_no = data.cart[0].trx_no;
    cy.get(
      "div.header__title-container.header__title-container-title-only > h2"
    ).should("contain.text", "Transaction #" + trx_no);
  });
  //Refund item click
  cy.get(".refund-btn").click();
  //Refund titls
  cy.get(".header__title").should("contain.text", "Refund");
  cy.get("form>button:nth-child(6)").should("not.be.enabled");
  cy.fixture("/checkout/" + jsonname).then((data) => {
    if (data.sposRequest.payment[0].payor.hasOwnProperty("CASH")) {
      //payment mode confirmation
      cy.get(".refund-label > .ng-star-inserted").should(
        "contain.text",
        "Refunded as CASH"
      );
    } else if (data.sposRequest.payment[0].payor.hasOwnProperty("CHECK")) {
      //Refund summary title
      cy.get(".refund-label > .ng-star-inserted").should(
        "contain.text",
        "Return Customer's Original Voided Check "
      );
    }
  });
  cy.get(".refund-summary").should("contain.text", "Refund Summary");
  //Refund reason dropdown select
  // cy.get('div>edl-icon.no-click').eq(1).click({ force: true })
  cy.get('input[placeholder="Please select a reason code"]').click({
    force: true,
  });
  cy.get("div.dropdown-item-container").contains("Returned Item").click();
  cy.get("form>button:nth-child(6)").should("be.enabled");
  cy.get("form>button:nth-child(6)").should("be.enabled").click();
});
Cypress.Commands.add("Refund_partial", (jsonname) => {
  cy.wait(1000);
  cy.get("div.button-designer-row > button.button-width.refund-btn").should(
    "not.be.enabled"
  );
  cy.get("div.visual-checkbox > edl-icon").eq(1).click();
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    //cy.get('edl-table-column.table-content__qty > edl-number-input > div>input').eq(0).invoke('text').then((qty) => {
    var qty = data.sposRequest.merchandiseRequest[0].skuQty;
    cy.log(qty);
    /*     var trimqty = qty.trimEnd()
                cy.log(trimqty)
                var substr_qty = trimqty.substring(10)
                cy.log(substr_qty)
                var qty_num = new Number(substr_qty)
                var half_qty_num = qty_num / 2
                var string_qty = new String(half_qty_num)
                cy.log(string_qty)
                */
    var qty_num = new Number(qty);
    var half_qty_num = qty_num / 2;
    var string_qty = new String(half_qty_num);
    cy.log(string_qty);
    cy.get("edl-table-column.table-content__qty > edl-number-input")
      .clear()
      .type(string_qty);
  });

  cy.get("button.button-width.refund-btn").should("be.enabled").click({
    force: true,
  });
  //Edit Refund items click
  cy.get(".button-designer-lineup > button").click({
    force: true,
  });
  //cy.fixture("/checkout/").then((data) => {
  // cy.fixture("/checkout/temp.json").then((data) => {
  cy.readFile("cypress/fixtures/checkout/temp.json").then(function (data) {
    // var trx_no = data.sposRequest.Tracking_details[0].trx_no;
    var trx_no = data.cart[0].trx_no;
    cy.get(
      "div.header__title-container.header__title-container-title-only > h2"
    ).should("contain.text", "Transaction #" + trx_no);
  });
  //Refund item click
  cy.get(".refund-btn").click();
  //Refund titls
  cy.get(".header__title").should("contain.text", "Refund");
  cy.get("form>button:nth-child(5)").should("not.be.enabled");
  cy.fixture("/checkout/" + jsonname).then((data) => {
    if (data.sposRequest.payment[0].payor.hasOwnProperty("CASH")) {
      //payment mode confirmation
      cy.get(".refund-label > .ng-star-inserted").should(
        "contain.text",
        "Refunded as CASH"
      );
    } else if (data.sposRequest.payment[0].payor.hasOwnProperty("CHECK")) {
      //Refund summary title
      cy.get(".refund-label > .ng-star-inserted").should(
        "contain.text",
        "Return Customer's Original Voided Check "
      );
    }
  });
  cy.get(".refund-summary").should("contain.text", "Refund Summary");
  //Refund reason dropdown select
  // cy.get('div>edl-icon.no-click').eq(1).click({ force: true })
  cy.get('input[placeholder="Please select a reason code"]').click({
    force: true,
  });
  cy.get("div.dropdown-item-container").contains("Returned Item").click();
  cy.get("form>button:nth-child(6)").should("be.enabled");
  cy.get("form>button:nth-child(6)").should("be.enabled").click();
});

Cypress.Commands.add("Refund_partial_1_item", (jsonname) => {
  cy.wait(1000);
  cy.get("div.button-designer-row > button.button-width.refund-btn").should(
    "not.be.enabled"
  );
  cy.get("div.visual-checkbox > edl-icon").eq(1).click();

  cy.get("button.button-width.refund-btn").should("be.enabled").click({
    force: true,
  });
  //Edit Refund items click
  cy.get(".button-designer-lineup > button").click({
    force: true,
  });
  //cy.fixture("/checkout/").then((data) => {
  // cy.fixture("/checkout/temp.json").then((data) => {
  cy.readFile("cypress/fixtures/checkout/temp.json").then(function (data) {
    // var trx_no = data.sposRequest.Tracking_details[0].trx_no;
    var trx_no = data.cart[0].trx_no;
    cy.get(
      "div.header__title-container.header__title-container-title-only > h2"
    ).should("contain.text", "Transaction #" + trx_no);
  });
  //Refund item click
  cy.get(".refund-btn").click();
  //Refund titls
  cy.get(".header__title").should("contain.text", "Refund");
  cy.get("form>button:nth-child(5)").should("not.be.enabled");
  cy.fixture("/checkout/" + jsonname).then((data) => {
    if (data.sposRequest.payment[0].payor.hasOwnProperty("CASH")) {
      //payment mode confirmation
      cy.get(".refund-label > .ng-star-inserted").should(
        "contain.text",
        "Refunded as CASH"
      );
    } else if (data.sposRequest.payment[0].payor.hasOwnProperty("CHECK")) {
      //Refund summary title
      cy.get(".refund-label > .ng-star-inserted").should(
        "contain.text",
        "Return Customer's Original Voided Check "
      );
    }
  });
  cy.get(".refund-summary").should("contain.text", "Refund Summary");
  //Refund reason dropdown select
  // cy.get('div>edl-icon.no-click').eq(1).click({ force: true })
  cy.get('input[placeholder="Please select a reason code"]').click({
    force: true,
  });
  cy.get("div.dropdown-item-container").contains("Returned Item").click();
  cy.get("form>button:nth-child(6)").should("be.enabled");
  cy.get("form>button:nth-child(6)").should("be.enabled").click();
});
Cypress.Commands.add("Payby_Check", () => {
  cy.get("edl-tab-header").contains("Check").click();
  cy.wait(1000);
});
Cypress.Commands.add("Payby_Cash", () => {
  cy.get("edl-tab-header").contains("Cash").click();
});
Cypress.Commands.add("delete_promo_toast_msg_close", () => {
  //promo delete icon click
  cy.get(".discount-automatic > edl-icon").click();
  //cy.get('div.discount-button.ng-star-inserted > div:nth-child(3) > div > edl-icon').click()
  //Discount Toast message
  cy.get("div.message-content > p").should(
    "contain.text",
    "Discount was successfully removed from the cart."
  );
  //Toast message close button
  cy.get(
    "app-alerts > div > edl-message-block > div > div.message-actions"
  ).click();
});
Cypress.Commands.add("Action_btn_clk", () => {
  cy.get("edl-menu > div > div > edl-icon").eq(0).click();
});
Cypress.Commands.add("add_single_item_edt_qty", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    cy.Action_Additem_clk();
    cy.sku_enter(data.sposRequest.merchandiseRequest[0].skuCd);
    cy.Add_to_cart_btn_clk();
    cy.Edit_Quantity(data.sposRequest.merchandiseRequest[0].skuQty);
  });
});

Cypress.Commands.add("add_single_item_edt_qty", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    cy.Action_Additem_clk();
    cy.sku_enter(data.sposRequest.merchandiseRequest[0].skuCd);
    cy.Add_to_cart_btn_clk();
    cy.Edit_Quantity(data.sposRequest.merchandiseRequest[0].skuQty);
  });
});

Cypress.Commands.add("add_single_item", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    cy.Action_Additem_clk();
    cy.sku_enter(data.sposRequest.merchandiseRequest[0].skuCd);
    cy.Add_to_cart_btn_clk();
  });
});

Cypress.Commands.add("View_Item_detail_clk", (jsonname) => {
  cy.get("div.ngxp__inner.ng-star-inserted > div > edl-menu-item:nth-child(1)")
    .eq(1)
    .click();
});
Cypress.Commands.add("remove_single_item", (jsonname) => {
  cy.Action_btn_clk();
  cy.Remove_item_btn();
});
Cypress.Commands.add("Remove_item_btn", (jsonname) => {
  cy.get("div.ngxp__inner.ng-star-inserted > div > edl-menu-item:nth-child(2)")
    .eq(1)
    .click();
  cy.get("edl-message-block > div > div.message-content > p").should(
    "contain.text",
    "was successfully removed from the cart."
  );
});
Cypress.Commands.add("Add_and_View_item_detail", () => {
  cy.log("Sowndarya and sameera");
  cy.Action_btn_clk();
  cy.View_Item_detail_clk();
});
Cypress.Commands.add("Action_Remove_all_clk", () => {
  cy.get("edl-menu button")
    .should("be.enabled")
    .click()
    .then(function () {
      cy.get("edl-menu-item a").eq(2).click();
    });
  cy.get("div.no-items-container--header").should("be.visible");
});
Cypress.Commands.add("Action_Remove_all_clk_toast_msg", () => {
  cy.get("edl-menu button")
    .should("be.enabled")
    .click()
    .then(function () {
      cy.get("edl-menu-item a").eq(2).click();
    });
  cy.get("div.no-items-container--header").should("be.visible");
  cy.get("div.message-content > p").should(
    "contain.text",
    "successfully removed from the cart."
  );
});
Cypress.Commands.add("checkout_badge_validation", () => {
  cy.get("div.badge.low-purple.normal")
    .eq(0)
    .invoke("text")
    .then(function (cart_item_count) {
      //.show-count
      cy.log(cart_item_count);
      var cart_item_int = new Number(cart_item_count.trim());
      cy.log(cart_item_int);
      if (cart_item_int > 0) {
        cy.log("Number of items in cart: " + cart_item_int);
      } else {
        cy.log("No Items in Cart");
      }
    });
});
Cypress.Commands.add("Empty_Cart_after_login", () => {
  cy.get("div.badge.low-purple.normal")
    .eq(0)
    .invoke("text")
    .then(function (cart_item_count) {
      // cy.get('div.badge.low-purple.normal.show-count').should('be.visible')
      cy.log("Number of items in cart: " + cart_item_count);
      cy.wait(10000)
      cy.log("execute gotocheckout")
      cy.gotoCheckout();
      var cart_item_int = new Number(cart_item_count.trim());
      if (cart_item_int > 0) {
        cy.get("body").then(($body) => {
          if ($body.find(".refund-summary").length > 0) {
            cy.log("Refund item exist in cart");
            cy.get('.ng-untouched > [tertiary=""]')
              .should("be.enabled")
              .click();
          }
        });
        cy.Action_Remove_all_clk();
      } /*else {
        cy.log("No Items in Cart");
        cy.gotoCheckout();
      }*/
    });
});
Cypress.Commands.add("No_Receipt_Check_valdn", () => {
  //Discount Toast message
  cy.get("div.message-content > p").should(
    "contain.text",
    "Transaction completed successfully. Remember to stamp the check and write the transaction number on it before placing it in the till."
  );
  //Toast message close button
  cy.get(
    "app-alerts > div > edl-message-block > div > div.message-actions"
  ).click();
});
Cypress.Commands.add("Receipt_Check_valdn", () => {
  //Discount Toast message
  cy.get("div.message-content > p").should(
    "contain.text",
    "Transaction completed, receipt was sent to the printer. Remember to stamp the check and write the transaction number on it before placing it in the till."
  );
  //Toast message close button
  cy.get(
    "app-alerts > div > edl-message-block > div > div.message-actions"
  ).click();
});
Cypress.Commands.add("create_shipmentitem", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    //  cy.final_Shipment_Pickup_Toggle(data.locationtype)
    if (data.sposRequest.hasOwnProperty("shipmentrequest")) {
      cy.selectCreateShipment();
    }
  });
});
Cypress.Commands.add("select_Payment_chk", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    if (data.sposRequest.hasOwnProperty("payment")) {
      var paymentinfo = data.sposRequest.payment[0];
      var data_1 = data.sposRequest.shipmentrequest[0];
      var interline = data_1.interlineShippingDetails;
      let rtship = new RTShipDriver();
      // cy.log("sdfysd"+rtship.returnUItext(paymentinfo.payor))
      cy.log("Payment type is " + paymentinfo.type);
      var conver = rtship.returnUItext(paymentinfo.payor);
      cy.log("Payor is " + conver);
      if (paymentinfo.type == "ACCOUNT") {
        cy.get("div.inner-circle").eq(1).click();
        cy.get('edl-dropdown[placeholder="Select an option"]')
          .click()
          .find("edl-dropdown-item")
          .contains(conver)
          .click({
            force: true,
          });
        cy.get(".account-number-section input")
          .clear()
          .type(paymentinfo.accountNumber);
      } else if (data_1.hasOwnProperty("interlineShippingDetails")) {
        cy.get("app-interline > div > form > button > span").click();
        cy.log(interline.interlineName);
        cy.log(interline.employeeId);
        cy.get('input[placeholder="Company Name"]').type(
          interline.interlineName
        );
        cy.get('input[placeholder="Enter Employee ID"]')
          .clear()
          .type(interline.employeeId);
      }
      cy.get("div.proceed>button")
        .invoke("text")
        .then((txt) => {
          expect(txt).to.equal(" CONTINUE TO RECIPIENT INFO ");
        });
      cy.get("div.proceed>button:visible").click();
    }
  });
});
Cypress.Commands.add("select_Recipientinfo_chk", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    var recipientinfo = data.sposRequest.shipmentrequest[0].recipient[0];
    cy.get(
      '.recipient-container edl-input[formcontrolname="fullName"]:visible input'
    )
      .clear()
      .type(recipientinfo.name);
    cy.get(
      '.recipient-container edl-input[formcontrolname="organization"]:visible input'
    )
      .clear()
      .type(recipientinfo.company);
    cy.get('.recipient-container input[name="address"]:visible')
      .clear()
      .type(recipientinfo.address1);
    if (recipientinfo.hasOwnProperty("address2")) {
      cy.get('.recipient-container input[name="address2"]:visible')
        .clear()
        .type(recipientinfo.address2);
    }
    if (recipientinfo.hasOwnProperty("address3")) {
      cy.get("span.label-holder").click();
      cy.get('.recipient-container input[name="address3"]:visible')
        .clear()
        .type(recipientinfo.address3);
    }
    cy.get('.recipient-container input[name="zipcode"]:visible')
      .clear()
      .type(recipientinfo.postalcode);
    cy.get(".recipient-container .input.single-city").click({
      force: true,
    });

    cy.get("body").then(($body) => {
      if (
        $body.find(
          '.recipient-container [formcontrolname="zipcode"] edl-icon:visible'
        ).length > 0
      ) {
        if (
          $body.find(".recipient-container .input.single-city:visible").length >
          0
        ) {
          cy.log("city is default selected");
        } else {
          cy.get('.recipient-container input[aria-label="CITY, STATE"]:visible')
            .clear()
            .type(recipientinfo.city + ",");
          cy.get(
            ".recipient-container edl-menu-item.ng-star-inserted:visible"
          ).click();
        }
      }
    });
    cy.fixture("/checkout/" + jsonname).then(function (data) {
      var serviceinfo = data.sposRequest.shipmentrequest[0].serviceRateOption;
      var serv_Type = serviceinfo.serviceType;
      if (serv_Type == "FedEx Home Delivery") {
        cy.get(".visual-checkbox > .ng-star-inserted").click();
        cy.log("clicked on residence");
      }
    });
    if (recipientinfo.addressType != "BUSINESS") {
      cy.get("div.checkbox-label:visible").click({
        force: true,
      });
      cy.get('edl-checkbox[formcontrolname="residence"]>label>div')
        .eq(0)
        .should("have.class", "visual-checkbox checked");
    }
    if (recipientinfo.hasOwnProperty("email")) {
      cy.get(
        '.recipient-container edl-email[formcontrolname="email"]:visible input'
      )
        .clear()
        .type(recipientinfo.email);
    }
    cy.get(
      '.recipient-container edl-phone-number[formcontrolname="phoneNumber"]:visible input'
    )
      .clear()
      .type(recipientinfo.phoneNumber);
    if (recipientinfo.hasOwnProperty("phoneExtn")) {
      cy.get(
        '.recipient-container edl-input[formcontrolname="phoneExt"]:visible input'
      )
        .clear()
        .type(recipientinfo.phoneExtn);
    }
    if (data.sposRequest.shipmentrequest[0].hasOwnProperty("hal")) {
      var hal = data.sposRequest.shipmentrequest[0].hal;
      if (hal.halflg == "RECP_HAL_FLG") {
        cy.get("button.choose-hal-btn")
          .click()
          .then(() => {
            cy.wait(7000);
            /*cy.get('div.location-details__address-name').eq(0).invoke('text').then(function (loc) {
                        cy.writeFile('cypress/fixtures/rtship/temp.json', { hal: loc })
                    })*/
            cy.verify_Address_Popup_chk(recipientinfo).then(() => {
              cy.wait(4000);
              cy.get("div.hal-sub-title").should("be.visible");
              cy.get("div.proceed>button.recipient-info-btn").click();
            });
          });
      } else {
        cy.get("div.proceed>button.recipient-info-btn")
          .click()
          .then(() => {
            cy.wait(7000);
            cy.verify_Address_Popup_chk(recipientinfo).then(() => {});
          });
      }
    } else {
      cy.get("div.proceed>button.recipient-info-btn")
        .click()
        .then(() => {
          cy.wait(7000);
          cy.verify_Address_Popup_chk(recipientinfo).then(() => {});
        });
    }
  });
});
Cypress.Commands.add("select_Packaging_chk", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    var packageinfo = data.sposRequest.shipmentrequest[0].packaging;
    var shipment_type = data.sposRequest.shipmentrequest[0].shipment_type;
    if (packageinfo.type != "YOUR") {
      // cy.get('div.radio-label span').contains('FedEx Express Packaging').click()
      cy.select_exppackedby(packageinfo.subtype);
      cy.get(
        "#step-three > div > div.body > div > app-packaging-section > div > div.packaging-type.ng-star-inserted > app-custom-radio-group > edl-radio-group > div:nth-child(1) > div > edl-radio-button > label > div.radio-label > span > span"
      )
        .invoke("text")
        .then((txt) => {
          expect(txt).to.equal("FedEx Express Packaging");
        });
      cy.get(".packagesub-title")
        .invoke("text")
        .then((txt) => {
          expect(txt).to.contains(packageinfo.subtype);
        });

      if (shipment_type == "MPS_SHIPMENT") {
        cy.log("MPS SHIPMENT");
        cy.log("MPS SHIPMENT_FedEx Packaging");

        cy.get(
          "#step-three > div > div.body > div > app-packaging-section > div > div.selected-package.ng-star-inserted > app-packaging-details > app-create-multipiece-shipment > div > div.thumbnail-desc > div.create-btn > button"
        )
          .should("be.enabled")
          .click();
        var req_packline_item =
          data.sposRequest.shipmentrequest[0].requestedPackageLineItems;
        var pack_count = req_packline_item.packageCount;
        var pck_dclval = req_packline_item.declared_value;
        var pck_wgt = req_packline_item.weight;
        var specialHandlingDetail = req_packline_item.specialHandlingDetail;
        cy.log(pack_count);
        cy.log("entering package count###");
        cy.wait(2000);
        for (var i = 1; i <= pack_count - 2; i++) {
          cy.get(
            "edl-number-stepper > div > div > div > button.button-top > edl-icon"
          ).click({
            force: true,
          });
          cy.wait(500);
        }
        //cy.get("edl-number-stepper > div > div > input").should('be.enabled').clear().type(pack_count)
        for (var i = 1; i <= pack_count; i++) {
          //weight
          cy.get(
            "div:nth-child(" +
              i +
              ") > edl-table-row > div > div.columns > edl-table-column:nth-child(2) > div > edl-input > div > div"
          )
            .eq(0)
            .type(pck_wgt);
          //declared value
          cy.get("#declaredValue > div").eq(i).type(pck_dclval);
          cy.get("edl-dropdown#packedBy>div")
            .eq(i - 1)
            .contains(specialHandlingDetail, {
              matchCase: false,
            })
            .click({
              force: true,
            });
        }
        /*for (var j = 1; j <= pack_count - 2; j++) {
          cy.get("edl-menu > div > div > button > edl-icon")
            .eq(0)
            .click({
              force: true,
            });
          cy.wait(300);
          cy.get("div.ngxp__inner.ng-star-inserted > div > edl-menu-item")
            .eq(0)
            .contains("Duplicate")
            .click({
              force: true,
            });
          cy.wait(1000);
        }*/
        cy.wait(1000);
        cy.get("button.exp-save-btn").click();
      } else {
        cy.log("SPS SHIPMENT");

        cy.scrollTo("center");
        cy.get(".packageDetails-label")
          .contains(" WEIGHT ")
          .parent()
          .find("input")
          .clear()
          .type(packageinfo.wt);
        cy.get(".packageDetails-label")
          .contains(" DECLARED VALUE ")
          .parent()
          .find("input")
          .clear()
          .type(packageinfo.declVal);
        //let rtship = new RTShipDriver();
        //var pack = rtship.returnUItext(packageinfo.PAA)
        cy.get("edl-dropdown-item div")
          .contains(packageinfo.paa, {
            matchCase: false,
          })
          .click({
            force: true,
          });
      }
    } else {
      cy.get(
        ":nth-child(2) > .ng-star-inserted > .undefined > .radio-button-layout > .radio-container > .inner-circle"
      )
        .click()
        .then(function () {
          cy.select_exppackedby(packageinfo.subtype);
        });
      cy.get(".packagetype-container > .thumbnail-desc > .package-title")
        .invoke("text")
        .then((txt) => {
          expect(txt).to.equal(" Other Packaging ");
        });
      cy.get("div.packagesub-title")
        .invoke("text")
        .then((txt) => {
          expect(txt).to.equal(" " + packageinfo.subtype + " ");
        });
      cy.scrollTo("center");

      if (shipment_type == "MPS_SHIPMENT") {
        cy.log("MPS SHIPMENT_Other Packageing");
        cy.get(
          "#step-three > div > div.body > div > app-packaging-section > div > div.selected-package.ng-star-inserted > app-packaging-details > app-create-multipiece-shipment > div > div.thumbnail-desc > div.create-btn > button"
        )
          .should("be.enabled")
          .click();
        var req_packline_item =
          data.sposRequest.shipmentrequest[0].requestedPackageLineItems;
        var pack_count = req_packline_item.packageCount;
        var pack_hgt = req_packline_item.height;
        var pack_len = req_packline_item.length;
        var pack_wdth = req_packline_item.width;
        var pck_dclval = req_packline_item.declared_value;
        var pck_wgt = req_packline_item.weight;
        var specialHandlingDetail = req_packline_item.specialHandlingDetail;
        cy.log(pack_count);
        cy.log("entering package count###");
        cy.wait(2000);
        cy.get("edl-number-stepper > div > div > input")
          .focused()
          .clear()
          .type("{selectall}{backspace}");
        cy.get("edl-number-stepper > div > div > input").focused().clear();
        /*cy.get("edl-number-stepper > div > div > input").should('be.enabled')
          .click({
              force: true,
            })
        .clear({
          force: true,
        }).type(pack_count)*/
        for (var i = 1; i <= pack_count - 2; i++) {
          cy.get(
            "edl-number-stepper > div > div > div > button.button-top > edl-icon"
          ).click({
            force: true,
          });
          cy.wait(500);
        }
        //for(var i=0;i<pack_count;i++){
        for (var i = 1; i <= pack_count; i++) {
          // length
          cy.get(
            "div:nth-child(" +
              i +
              ") > edl-table-row > div > div.columns>edl-table-column>div edl-number-input>div>input[id='length']"
          ).type(pack_len);
          //cy.get('.dimension-position input#length').eq(i).clear().type(packageinfo.dim(i).length)
          //width
          cy.get(
            "div:nth-child(" +
              i +
              ") > edl-table-row > div > div.columns>edl-table-column>div edl-number-input>div>input[id='width']"
          ).type(pack_wdth);
          //height
          cy.get(
            "div:nth-child(" +
              i +
              ") > edl-table-row > div > div.columns>edl-table-column>div edl-number-input>div>input[id='height']"
          ).type(pack_hgt);
          //weight
          cy.get(
            "div.columns > edl-table-column:nth-child(5) > div > edl-input > div > div"
          )
            .eq(i - 1)
            .type(pck_wgt);
          //declared value
          cy.get(
            "div:nth-child(" +
              i +
              ") > edl-table-row > div > div.columns>edl-table-column>div edl-number-input>div>input[id='declaredValue']"
          ).type(pck_dclval);
          cy.get("edl-dropdown#packedBy>div")
            .eq(i - 1)
            .contains(specialHandlingDetail, {
              matchCase: false,
            })
            .click({
              force: true,
            });
        }
        /*for (var j = 1; j <= pack_count - 2; j++) {
          cy.get("edl-table-column.menu > edl-menu > div > div > button")
            .eq(0)
            .click({
              force: true,
            });
          cy.wait(300);
          cy.get("div.ngxp__inner.ng-star-inserted > div > edl-menu-item")
            .eq(0)
            .contains("Duplicate")
            .click({
              force: true,
            });
          
        }*/
        cy.wait(1000);
        cy.get(".save-btn").click();
      } else {
        cy.get(".dimension-input input")
          .eq(0)
          .clear()
          .type(packageinfo.dim.length);
        cy.get(".dimension-input input")
          .eq(1)

          .clear()
          .type(packageinfo.dim.width);
        cy.get(".dimension-input input")
          .eq(2)
          .clear()
          .type(packageinfo.dim.height);
        cy.scrollTo("center");
        cy.get(".packageDetails-label")
          .contains(" WEIGHT ")
          .parent()
          .find("input")
          .clear()
          .type(packageinfo.wt);
        cy.get(".packageDetails-label")
          .contains(" DECLARED VALUE ")
          .parent()
          .find("input")
          .clear()
          .type(packageinfo.declVal);
        //let rtship = new RTShipDriver();
        //var pack = rtship.returnUItext(packageinfo.PAA)
        cy.get("edl-dropdown-item div")
          .contains(packageinfo.paa, {
            matchCase: false,
          })
          .click({
            force: true,
          });
      } //add special services
      if (
        data.sposRequest.shipmentrequest[0].hasOwnProperty("specialServices")
      ) {
        if (
          data.sposRequest.shipmentrequest[0].specialServices.hasOwnProperty(
            "dryIce"
          )
        ) {
          var specialser = data.sposRequest.shipmentrequest[0].specialServices;
          cy.get(".add-dry-ice").click();
          cy.get("input#dryIceWeight").clear().type(specialser.dryIce.dryIceWt);
        }
      } else {
        cy.log("Dry Ice is not there");
      }
    }
    cy.get("div.proceed>button").click();
    // cy.get('div.proceed>button').click()
  });
});
Cypress.Commands.add("select_Deliveryservice_chk", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    var serviceinfo = data.sposRequest.shipmentrequest[0].serviceRateOption;
    var specialser = data.sposRequest.shipmentrequest[0].specialServices;
    var rateType = serviceinfo.serviceRateType;
    var satDelFlg = specialser.satDelvFlg;
    cy.select_RateSection(
      serviceinfo.serviceType,
      rateType,
      satDelFlg,
      jsonname
    );
    //select HAL
    if (data.sposRequest.shipmentrequest[0].hasOwnProperty("hal")) {
      var hal = data.sposRequest.shipmentrequest[0].hal;
      if (hal.halflg == "RATE_HAL_FLG") {
        cy.wait(2000);
        cy.get("body").then(($body) => {
          if ($body.find("div.switch-to-hal-container:visible").length > 0) {
            cy.get("a.achhor-text").click();
            cy.get("button.location-button", {
              timeout: 40000,
            }).click();
            cy.log("Selected HAL in Rate section");
            cy.get("div.hal-address-details")
              .invoke("text")
              .then(function (loc) {
                cy.writeFile("cypress/fixtures/checkout/temp.json", {
                  hal: loc,
                });
              });
          }
        });
      }
    }
    // Cypress.Commands.add('Deliverytype', (jsonname) => {
    //  cy.fixture('/checkout/' + jsonname).then(function (data) {
    var data_1 = data.sposRequest.shipmentrequest[0];
    if (data_1.hasOwnProperty("homeDeliveryDetail")) {
      var Delivery = data_1.homeDeliveryDetail;
      cy.log("*****");
      cy.log(Delivery);
      var Deliverytype = Delivery.homeDeliveryType;
      cy.log(Deliverytype);
      cy.get(" app-additinal-delivery-options > button > edl-icon").click();
      if (Deliverytype == "EVENING") {
        cy.get(
          '[value="EVENING"] > .radio-button-layout > .radio-container > .inner-circle'
        )
          .should("be.visible")
          .click({
            force: true,
          });
        cy.log("Evening Delivery");
      } else if (Deliverytype == "APPOINTMENT") {
        cy.get(
          "app-additinal-delivery-options edl-radio-button:nth-child(3) > label > div.radio-container > div.inner-circle"
        )
          .should("be.visible")
          .click({
            force: true,
          });
        cy.log("Appointment Delivery");
      } else if (Deliverytype == "DATE_CERTAIN") {
        var today = new Date();
        var dd = today.getDate() + 2;

        var mm = today.getMonth() + 1;
        var yyyy = today.getFullYear();
        if (dd < 10) {
          dd = "0" + dd;
        }

        if (mm < 10) {
          mm = "0" + mm;
        }
        today = mm + "/" + dd + "/" + yyyy;
        cy.log(today);

        cy.get(
          ".date-certain-option > .radio-button-layout > .radio-container > .inner-circle"
        )
          .should("be.visible")
          .click({
            force: true,
          });
        cy.log("Date Appointment Delivery");
        // cy.get("edl-date-picker > div > button > edl-icon")       .should("be.visible")         .click({    force: true,         });
        cy.wait(500);
        cy.get("edl-date-picker > div > input[type=text]").type(today);
        //cy.get('.date_delivery-option').click()
        /*cy.get(
          "div.table-body.ng-star-inserted > table > tr:nth-child(3) > td:nth-child(4) > div"
        )
          .contains()
          .click({
            force: true,
          });
          */
      }
    }

    // })
    //select signature type
    if (serviceinfo.hasOwnProperty("signatureType")) {
      cy.get("edl-dropdown-item")
        .contains(serviceinfo.signatureType)
        .click({
          force: true,
        })
        .then(() => {
          cy.log("It is selecting Signature type");
        });
    }
    if (data.sposRequest.shipmentrequest[0].hasOwnProperty("hal")) {
      var hal = data.sposRequest.shipmentrequest[0].hal;
      if (hal.halflg == "RATE_HAL_FLG") {
        cy.select_RateSection(
          serviceinfo.serviceType,
          rateType,
          satDelFlg,
          jsonname
        );
      }
    }
    cy.get("div.proceed>button").should("be.enabled").click();
    //cy.get("div.proceed>button").click();
    //  cy.get('div.proceed>button').click()
    //  cy.get('div.proceed>button').click()
  });
});
Cypress.Commands.add("select_Customerinfo_chk", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    var customerinfo = data.sposRequest.shipmentrequest[0].customer;
    var paymentinfo = data.sposRequest.payment[0];

    //select same as customer info
    if (
      paymentinfo.type == "NON_ACCOUNT" &&
      customerinfo.customerSameAsRecipient == "Y"
    ) {
      cy.log("Reached Recepient tick mark");
      cy.get(
        ".customer-checkbox > edl-checkbox > label > .visual-checkbox > .ng-star-inserted"
      )
        .eq(0)
        .click();
    } else if (customerinfo.customerSameAsRecipient == "N") {
      //enter customer info
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            cy.get(".customer-checkbox")
              .parent()
              .find('edl-input[formcontrolname="fullName"] input')
              .clear()
              .type(customerinfo.name);
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            cy.get(".customer-checkbox")
              .parent()
              .find('edl-input[formcontrolname="organization"] input')
              .clear()
              .type(customerinfo.company);
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            const name = customerinfo.country.split(" ");
            cy.get(".customer-checkbox")
              .parent()
              .find('edl-icon-input[formcontrolname="country"] input')
              .clear()
              .type(name[0]);
            cy.get("edl-menu-item.ng-star-inserted:visible")
              .contains(customerinfo.country)
              .click();
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            cy.get(".customer-checkbox")
              .parent()
              .find('edl-input[formcontrolname="address"] input')
              .clear()
              .type(customerinfo.address1);
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            if (customerinfo.hasOwnProperty("address2")) {
              cy.get(".customer-checkbox")
                .parent()
                .find('edl-input[formcontrolname="address2"] input')
                .clear()
                .type(customerinfo.address2);
            }
            cy.get(".customer-checkbox")
              .parent()
              .find("button.add-address.ng-star-inserted")
              .click();
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            if (customerinfo.hasOwnProperty("address3")) {
              cy.get(".customer-checkbox")
                .parent()
                .find('edl-input[formcontrolname="address3"] input')
                .clear()
                .type(customerinfo.address3);
            }
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            cy.get(".customer-checkbox")
              .parent()
              .find('edl-input[formcontrolname="zipcode"] input')
              .then((box) => {
                if (box.prop("disabled") == true) {
                  cy.log("Country choosen is non postal aware");
                } else {
                  cy.get(".customer-checkbox")
                    .parent()
                    .find('edl-input[formcontrolname="zipcode"] input')
                    .clear()
                    .type(customerinfo.postalcode);
                  cy.get(".customer-checkbox")
                    .parent()
                    .find(".input.single-city")
                    .click({
                      force: true,
                    });
                  cy.wait(2000);
                }
              });
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            cy.get("body").then(($body) => {
              if (
                $body.find(
                  '.contact-details [formcontrolname="zipcode"] edl-icon'
                ).length > 0
              ) {
                if ($body.find(".input.single-city").length > 0) {
                  cy.log("city is default selected");
                } else {
                  cy.scrollTo("center");
                  cy.get(
                    '.ng-untouched.ng-valid.ng-dirty input[aria-label="CITY, STATE"]'
                  )
                    .clear()
                    .type(customerinfo.city);
                  cy.get("edl-menu-item.ng-star-inserted:visible").click();
                  //   cy.get('.recipient-container edl-menu-item.ng-star-inserted:visible').click()
                  //cy.get('edl-menu-item.ng-star-inserted').click()
                }
              } else {
                cy.get(
                  '.ng-untouched.ng-valid.ng-dirty input[aria-label="CITY, STATE"]'
                )
                  .clear()
                  .type(customerinfo.city);
                cy.get("edl-menu-item.ng-star-inserted span").eq(0).click();
                //cy.get('edl-menu-item.ng-star-inserted span').click()
              }
            });
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            if (customerinfo.hasOwnProperty("email")) {
              cy.get(".customer-checkbox")
                .parent()
                .find('edl-email[formcontrolname="email"] input')
                .clear()
                .type(customerinfo.email);
            }
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            if (customerinfo.hasOwnProperty("additionalEmail")) {
              cy.get(".add-another-email")
                .click()
                .then(() => {
                  cy.get(".another-email-input input").type(
                    customerinfo.additionalEmail
                  );
                });
            }
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            cy.get(".customer-checkbox")
              .parent()
              .find('edl-phone-number[formcontrolname="phoneNumber"] input')
              .clear()
              .type(customerinfo.phoneNumber);
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            if (customerinfo.hasOwnProperty("phoneExtn")) {
              cy.get(".customer-checkbox")
                .parent()
                .find('edl-input[formcontrolname="phoneExt"] input')
                .clear()
                .type(customerinfo.phoneExtn);
            }
          }
        });
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            if (customerinfo.hasOwnProperty("govtIdType")) {
              if (customerinfo.govtIdType.includes("Driver") == false) {
                cy.get(".customer-detail .id-type-section.ng-star-inserted")
                  .find("edl-dropdown-item>div")
                  .contains(" " + customerinfo.govtIdType + " ", {
                    matchCase: false,
                  })
                  .click({
                    force: true,
                  });
              }
            }
          }
        });
    }
  });
});
Cypress.Commands.add("select_Shipperinfo_chk", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    //shipper information
    var shipperinfo = data.sposRequest.shipmentrequest[0].shipper;
    var paymentinfo = data.sposRequest.payment[0];
    var data_1 = data.sposRequest.shipmentrequest[0];
    var interline = data_1.interlineShippingDetails;
    if (
      paymentinfo.type == "ACCOUNT" ||
      shipperinfo.customerDifferentThanShipper == "Y"
    ) {
      // cy.get('body').then(($body) => {
      //   cy.wait(5000)
      //   if ($body.find('div.proceed>button:visible').length > 0) {
      //     cy.log("It dont needs to enter shipper info")
      //  }
      cy.log("It needs to enter shipper info");
      cy.get(".step-body.ng-star-inserted>h2")
        .invoke("text")
        .then((txt) => {
          if (txt.includes("Customer Information")) {
            cy.get(".customer-checkbox")
              .parent()
              .find('edl-icon-input[formcontrolname="country"] input')
              .then((txt) => {
                const Y = "Y";
                const N = "N";
                if (
                  (txt.val() == "United States" || txt.val() == "") &&
                  Y == shipperinfo.customerDifferentThanShipper
                ) {
                  cy.get("div.customer-shipper-label").click();
                }
              });
          }
        });
      if (
        (shipperinfo.country == "United States" &&
          shipperinfo.customerDifferentThanShipper == "Y") ||
        shipperinfo.country !== "United States" ||
        cy.get("#step-five > div > h2").contains("5. Sender Information")
      ) {
        cy.get("#step-five > div > h2")
          .invoke("text")
          .then((txt) => {
            if (txt.includes("Sender Information")) {
              cy.wait(1000);
              cy.log("##Filing Shipper Fullname");
              cy.get(
                'app-contact-details > form > div:nth-child(1) > edl-input > div > div>input[name="fullName"]'
              )
                .clear()
                .type(shipperinfo.name);
              //cy.wait(1000);
            } else {
              //    cy.get('.shipper-detail.ng-star-inserted .contact-details edl-input[formcontrolname="fullName"] input').clear().type(shipperinfo.name)
              cy.get(
                '.contact-details edl-input[formcontrolname="fullName"] input'
              )
                .clear()
                .type(shipperinfo.name);
            }
          });
        cy.get(".step-body.ng-star-inserted>h2")
          .invoke("text")
          .then((txt) => {
            //  if (txt.includes('Shipper Information')) {
            if (txt.includes("Sender Information")) {
              //cy.get('.contact-details edl-input[formcontrolname="organization"] input').clear().type(shipperinfo.company)
              cy.get(
                "app-contact-details > form > div:nth-child(4) > edl-input > div > div>input"
              )
                .clear()
                .type(shipperinfo.company);
            } else {
              cy.get(
                "app-contact-details > form > div:nth-child(4) > edl-input > div > div>input"
              )
                .clear()
                .type(shipperinfo.company);
            }
          });
        cy.get(".step-body.ng-star-inserted>h2")
          .invoke("text")
          .then((txt) => {
            //if (txt.includes('Shipper Information')) {
            if (txt.includes("Sender Information")) {
              //cy.get('.contact-details edl-input[formcontrolname="address"] input').clear().type(shipperinfo.address1)
              cy.get(
                "app-address-section > form > div:nth-child(3) > edl-input > div > div>input"
              )
                .clear()
                .type(shipperinfo.address1);
            } else {
              cy.get(
                "app-customer-info-section > div > app-customer-detail > div > form > div.contact-details > app-contact-details > form > div:nth-child(5) > app-address-section > form > div:nth-child(3) > edl-input > div > div>input"
              )
                .clear()
                .type(shipperinfo.address1);
            }
          });
        cy.get(".step-body.ng-star-inserted>h2")
          .invoke("text")
          .then((txt) => {
            //if (txt.includes('Shipper Information')) {
            if (txt.includes("Sender Information")) {
              if (shipperinfo.hasOwnProperty("address2")) {
                //cy.get('.contact-details edl-input[formcontrolname="address2"] input').clear().type(shipperinfo.address2)
                cy.get(
                  "div.input-block.address2.ng-star-inserted > edl-input > div > div>input"
                )
                  .clear()
                  .type(shipperinfo.address2);
              }
            } else {
              if (shipperinfo.hasOwnProperty("address2")) {
                cy.get(
                  "app-customer-info-section > div > app-customer-detail > div > form > div.contact-details > app-contact-details > form > div:nth-child(5) > app-address-section > form > div.input-block.address2.ng-star-inserted > edl-input > div > div>input"
                )
                  .clear()
                  .type(shipperinfo.address2);
              }
            }
          });
        /*
                                cy.get('.step-body.ng-star-inserted>h2').invoke('text').then((txt) => {
                                    //if (txt.includes('Shipper Information')) {
                                        if (txt.includes('Sender Information')) {
                                        if (shipperinfo.hasOwnProperty('address3')) {
                                            cy.get('.contact-details button.add-address.ng-star-inserted').click()
                                            cy.get('.contact-details edl-input[formcontrolname="address3"] input').clear().type(shipperinfo.address3)
                                        }
                                    }
                                    else {
                                        if (shipperinfo.hasOwnProperty('address3')) {
                                            cy.get('.shipper-detail.ng-star-inserted .contact-details button.add-address.ng-star-inserted').click()
                                            cy.get('.shipper-detail.ng-star-inserted .contact-details edl-input[formcontrolname="address3"] input').clear().type(shipperinfo.address3)
                                        }
                                    }
                                })
                */
        cy.get(".step-body.ng-star-inserted>h2")
          .invoke("text")
          .then((txt) => {
            //if (txt.includes('Shipper Information')) {
            if (txt.includes("Sender Information")) {
              //cy.get('.contact-details edl-input[formcontrolname="zipcode"] input').clear().type(shipperinfo.postalcode)
              cy.get(
                "div.input-block.zipcode-block > edl-input > div > div>input"
              )
                .clear()
                .type(shipperinfo.postalcode);
              cy.get(
                ".contact-details .ng-star-inserted .input.single-city"
              ).click({
                force: true,
              });
            } else {
              cy.get(
                "app-customer-info-section > div > app-customer-detail > div > form > div.contact-details > app-contact-details > form > div:nth-child(5) > app-address-section > form > div.zipcode-container > div.input-block.zipcode-block > edl-input > div > div>input"
              )
                .clear()
                .type(shipperinfo.postalcode);
              cy.get(
                "div.input-block.city-block > edl-autocomplete > edl-menu > div > div > edl-icon-input > div>input"
              ).click({
                force: true,
              });
            }
          });
        cy.get(".step-body.ng-star-inserted>h2")
          .invoke("text")
          .then((txt) => {
            //if (txt.includes('Shipper Information')) {
            if (txt.includes("Sender Information")) {
              cy.get("body").then(($body) => {
                if (
                  $body.find(
                    '.contact-details [formcontrolname="zipcode"] edl-icon'
                  ).length > 0
                ) {
                  if (
                    $body.find(".contact-details .input.single-city").length > 0
                  ) {
                    cy.log("city is default selected");
                  } else {
                    cy.get(
                      '.input single-city city-text-input-wrap[aria-label="CITY, STATE"]'
                    )
                      .clear()
                      .type(shipperinfo.city);
                    cy.get("edl-menu-item.ng-star-inserted").click();
                  }
                }
              });
            } else {
              cy.get("body").then(($body) => {
                if (
                  $body.find(
                    '.shipper-detail.ng-star-inserted .contact-details [formcontrolname="zipcode"] edl-icon'
                  ).length > 0
                ) {
                  if (
                    $body.find(
                      ".shipper-detail.ng-star-inserted .contact-details .input.single-city"
                    ).length > 0
                  ) {
                    cy.log("city is default selected");
                  } else {
                    cy.get(
                      '.input single-city city-text-input-wrap[aria-label="CITY, STATE"]'
                    )
                      .clear()
                      .type(shipperinfo.city);
                    cy.get("edl-menu-item.ng-star-inserted").click();
                  }
                }
              });
            }
          });
        cy.get(".step-body.ng-star-inserted>h2")
          .invoke("text")
          .then((txt) => {
            //if (txt.includes('Shipper Information')) {
            if (txt.includes("Sender Information")) {
              if (shipperinfo.hasOwnProperty("email")) {
                cy.get(
                  '.contact-details edl-email[formcontrolname="email"] input'
                )
                  .clear()
                  .type(shipperinfo.email);
              }
            } else {
              if (shipperinfo.hasOwnProperty("email")) {
                cy.get(
                  "app-contact-details > form > div:nth-child(3) > edl-email > div > div>input"
                )
                  .clear()
                  .type(shipperinfo.email);
              }
            }
          });
        cy.get(".step-body.ng-star-inserted>h2")
          .invoke("text")
          .then((txt) => {
            //if (txt.includes('Shipper Information')) {
            if (txt.includes("Sender Information")) {
              cy.get(
                "div.input-block.phone-number > edl-phone-number > div > div>input"
              )
                .clear()
                .type(shipperinfo.phoneNumber);
            } else {
              cy.get("edl-phone-number > div > div>input")
                .clear()
                .type(shipperinfo.phoneNumber);
            }
          });
        cy.get(".step-body.ng-star-inserted>h2")
          .invoke("text")
          .then((txt) => {
            //if (txt.includes('Shipper Information')) {
            if (txt.includes("Sender Information")) {
              if (shipperinfo.hasOwnProperty("phoneExtn")) {
                cy.get(
                  '.contact-details edl-input[formcontrolname="phoneExt"] input'
                )
                  .clear()
                  .type(shipperinfo.phoneExtn);
              }
            } else {
              if (shipperinfo.hasOwnProperty("phoneExtn")) {
                cy.get(
                  "div.input-block.ext-phone > edl-input > div > div>input"
                )
                  .clear()
                  .type(shipperinfo.phoneExtn);
              }
            }
          });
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
    cy.fixture("/checkout/" + jsonname).then(function (data) {
      if (
        data.sposRequest.shipmentrequest[0].customer.hasOwnProperty(
          "shipperReference"
        )
      ) {
        var shipperref =
          data.sposRequest.shipmentrequest[0].customer.shipperReference;
        if (shipperref.hasOwnProperty("reference")) {
          cy.get(".add-shipper-reference").click();
          cy.get('input[aria-label="shipper’s reference"]:visible')
            .clear()
            .type(shipperref.reference);
          if (shipperref.invoiceNumber !== "") {
            cy.get('input[aria-label="invoice number"]:visible')
              .clear()
              .type(shipperref.invoiceNumber);
          }
          if (shipperref.poNumber !== "") {
            cy.get('input[aria-label="PO number"]:visible')
              .clear()
              .type(shipperref.poNumber);
          }
          if (shipperref.deptNumber !== "") {
            cy.get('input[aria-label="department number"]:visible')
              .clear()
              .type(shipperref.deptNumber);
          }
        }
      }
    });
    cy.get("div.proceed>button")
      .click()
      .then(() => {
        cy.wait(6000);
        cy.verify_Address_Popup_Shipper_chk(shipperinfo).then(() => {});
      });
    cy.fixture("/checkout/" + jsonname).then(function (data) {
      var interline = data_1.interlineShippingDetails;
      cy.log(interline);
      if (data_1.hasOwnProperty("interlineShippingDetails")) {
        // if ( data.sposRequest.shipmentrequest[0].hasOwnProperty('interlineShippingDetails')) {
        //Cypress.Commands.add('interline_assrtn', () => {
        cy.get("div.line-item-label.Interlinediscount-label").should(
          "contain.text",
          "Interline Discount Applied"
        );
        cy.get("div.line-item-price.Interlinediscount").should(
          "contain.text",
          "$"
        );
        cy.get("div.line-item-price.Interlinediscount").should(
          "have.css",
          "color",
          "rgb(0, 130, 0)"
        );
      }
    });
    var data_1 = data.sposRequest.shipmentrequest[0];
    if (data_1.hasOwnProperty("homeDeliveryDetail")) {
      var Delivery = data_1.homeDeliveryDetail;
      //cy.fixture('/checkout/' + jsonname).then(function (data) {
      var data_1 = data.sposRequest.shipmentrequest[0];
      var Delivery = data_1.homeDeliveryDetail;
      cy.log(Delivery);
      var Deliverytype = Delivery.homeDeliveryType;
      cy.log(Deliverytype);
      if (Delivery.hasOwnProperty("homeDeliveryDetail")) {
        if (Deliverytype == "EVENING") {
          cy.get(
            ":nth-child(8) > .line-item-container > .line-item-label"
          ).should("contain.text", "Evening delivery");
          cy.get(
            ":nth-child(8) > .line-item-container > .line-item-price"
          ).should("contain.text", "$");
          //cy.log('Evening Delivery charge is')
        } else if (Deliverytype == "APPOINTMENT") {
          cy.get(" div:nth-child(5) > div > div.line-item-label").should(
            "contain.text",
            "Appointment delivery"
          );
          cy.get("div:nth-child(5) > div > div.line-item-price").should(
            "contain.text",
            "$"
          );
          //cy.log('Appointment Delivery charge is')
        }
      }
    }
    //}
    cy.get(".checkout-btn")
      .click()
      .then(function () {
        cy.log("Start shipment done");
        /*         cy.clock()
                     cy.server()
                     cy.route('POST', '/retailshipping/fedexoffice/v1/openshipments').as('post')
                     //if (paymentinfo.type == "ACCOUNT") {
                     //} else {
                     cy.wait("@post", { timeout: 300000 });
                     cy.get('@post').then(xhr => {
                         expect(xhr.status, 'Successful POST').to.equal(200)
                         expect(xhr.url, 'Post url').to.match(/\/checkouts/)
                         cy.log(JSON.stringify(xhr.response.body))
                         console.log(JSON.stringify(xhr.response.body))
                         var jsonobj = xhr.response.body
                         tracking_number = jsonobj.output.checkout.lineItems[0].confirmShipmentTransactionDetails[0].packageLineItems[0].trackingId.trackingNumber;
                         cy.log("Tracking Number is: " + tracking_number);
                         var data_1 = data.sposRequest.shipmentrequest[0];
                         data_1.serviceRateOption.Tracking_Number = tracking_number
                         cy.log("Tracking number is" + data_1.serviceRateOption.Tracking_Number)
                         cy.writeFile('cypress/fixtures/checkout/' + jsonname, data)
                     })*/
      });
  });
});
Cypress.Commands.add("select_serviceType", (svcType, rateType) => {
  var onerate = [];
  var stdrate = [];
  if (
    cy
      .get(".radio-label strong.ng-star-inserted:visible", {
        timeout: 7000,
      })
      .contains("$")
  ) {
    cy.get('div[role="table"] [role="row"] .service').each(
      (svc, index, $list) => {
        cy.log("service is" + service + " index is " + index);
        const service = svc.text();
        cy.log("index in Delivery Service type: " + index);
        if (service.includes(svcType) && rateType.includes("ONE RATE")) {
          onerate.push(index);
          // cy.get('div[role="table"] [role="row"] .one-rate div.radio-label', { timeout: 5000 }).eq(index).click()
          cy.get('div[role="table"] [role="row"] .one-rate div.radio-label', {
            timeout: 5000,
          })
            .eq(onerate[0])
            .click();
          cy.get('div[role="table"] [role="row"] .service')
            .eq(onerate[0])
            .find("div")
            .then((msg) => {
              cy.log(msg.text());
            });
        }
        if (service.includes(svcType) && rateType.includes("STANDARD RATE")) {
          stdrate.push(index);
          cy.get(
            'div[role="table"] [role="row"] .standard-rate div.radio-label',
            {
              timeout: 5000,
            }
          )
            .eq(stdrate[0])
            .click();
          cy.get('div[role="table"] [role="row"] .service')
            .eq(stdrate[0])
            .find("div")
            .then((msg) => {
              cy.log(msg.text());
            });
        }
      }
    );
  }
});
Cypress.Commands.add("Get_trackingno_serv_name", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    // cy.writeFile('cypress/fixtures/checkout/' + jsonname, data)
    var data_1 = data.sposRequest.shipmentrequest[0];
    var serv_type = data_1.serviceRateOption.serviceType;
    var acc_no = data.sposRequest.payment[0].accountNumber;
    cy.log(acc_no);
    cy.log(serv_type);
    cy.log("######");
    cy.get(".item-value__item-sub-title").should(
      "contain.text",
      serv_type.trim()
    );
    if (
      data.sposRequest.payment[0].payor.hasOwnProperty("CHECK") ||
      data.sposRequest.payment[0].payor.hasOwnProperty("CASH")
    ) {
      cy.log("Shipment with CASH or CHECK flow");
    } else if (data.sposRequest.payment[0].payor.hasOwnProperty("SHIPPPER")) {
      cy.get("div.summary-item.medium-body").should(
        "contain.text",
        "Estimated shipping charges to be"
      );
      //cy.get('div.summary-item.medium-body > br').should('contain.text','invoiced to Account ending in')
      var mask_acc = acc_no.substring(5, 9);
      cy.log(mask_acc);
      //cy.get('div.summary-item.medium-body > br').should('contain.text',mask_acc)
      cy.get("div.summary-value").should("contain.text", "$");
      cy.get("div.summary-name").should("contain.text", "Shipping");
    } else if (
      data.sposRequest.payment[0].payor.hasOwnProperty("THIRD PARTY") ||
      data.sposRequest.payment[0].payor.hasOwnProperty("RECIPIENT")
    ) {
      cy.log("Recipient or Third Party flow");
    }
  });
});
//})
Cypress.Commands.add("Shippper_processing_modal", () => {
  cy.get(
    ".visible > .modal > .modal-content > .modal-container > :nth-child(1) > .col"
  ).should("contains.text", "Invoice account ending in");
});
Cypress.Commands.add("Lable_Err_excptn", () => {
  cy.wait(200);
  cy.xpath('(//h2[text()=" Label Printer Error"])[1]').should("exist");
  //cy.xpath('//div[text()="Unable to print to the label printer. Please check the data and power connections, then try again. "]').should('exist')
  cy.get(
    "body > div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div.main-container > div.button-group > button:nth-child(1)"
  ).should("have.text", "Try Again");
  cy.get(
    "body > div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div.main-container > div.button-group > button.close"
  )
    .should("have.text", "Continue")
    .click();
});
Cypress.Commands.add("Payment_Success_Msg", (data) => {
  //cy.wait(200)
  //  cy.fixture('/checkout/' + jsonname).then((data) => {
  // if (data.sposRequest.hasOwnProperty("shipmentrequest")) {
  //   cy.log("label error excptn");
  //   cy.Lable_Err_excptn();
  // }
  cy.get(
    "div.payment-success>.row>h2"
  ).should("contains.text", "Payment Success");
//  cy.get(
//     " div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > edl-icon"
//   ).should("be.visible");
});
//})

Cypress.Commands.add("Date_picker_past_twodays", () => {
  // cy.fixture("/checkout/" + jsonname).then((data) => {
  cy.get("edl-date-range-picker > div > button > edl-icon").click();

  let current = new Date();
  var dd = current.getDate();
  let from_day = new Date(current);
  from_day.setDate(from_day.getDate() - 2);
  cy.log("from_date_conv" + from_day);
  var from_dd = from_day.getDate();
  cy.log("from_dd" + from_dd);
  cy.log("dd" + dd);
  if (dd <= 2) {
    cy.get("div.prev_month > button > edl-icon").click();
  }

  let from_day_en = from_day.toLocaleDateString("en-US", { weekday: "long" });
  let from_month_en = from_day.toLocaleDateString("en-US", { month: "long" });
  var from_this_year = from_day.getFullYear();
  let from_date_to_pick =
    from_day_en + ", " + from_month_en + " " + from_dd + ", " + from_this_year;
  cy.log("from_date_to_pick" + from_date_to_pick);
  //cy.get("div.popout-calender div.table-body tr td div[aria-label='" + requesteddate + "']").click({ force: true })
  cy.get("div[aria-label='" + from_date_to_pick + "']").click({ force: true });
  //Sunday, July 4, 2021

  cy.log(current);
  let this_day = current.toLocaleDateString("en-US", { weekday: "long" });
  let this_month = current.toLocaleDateString("en-US", { month: "long" });
  var this_year = current.getFullYear();

  cy.log(this_day);
  cy.log(this_year);
  cy.log(this_month);
  cy.log(dd);
  let today_date_en =
    this_day + ", " + this_month + " " + dd + ", " + this_year;
  cy.log(today_date_en);
  cy.get('div[aria-label="' + today_date_en + '"]').click();
  //Clicking on APply button
  cy.get('.button-wrapper > [primary=""]').click();
  //Click on Search button
  //Sunday, July 4, 2021
  //Store:
  //cy.get("lib-advance-search > form > div > edl-input > div > div>input").clear()    .type(data.sposRequest.locationId);});
});
Cypress.Commands.add("Adv_searc_assrtn", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    var acc_no = data.sposRequest.payment[0].accountNumber;
    //Bank Office:
    //cy.get('edl-side-nav-item:nth-child(6) > edl-flyout-menu > div > button > edl-icon').click()
    //Transaction:
    //cy.get('edl-side-nav-item.ng-star-inserted.active-link > edl-flyout-menu > div > button > edl-icon').click()
    cy.get("edl-flyout-menu-item").contains("Transaction History").click({
      force: true,
    });
    //Advanced search:
    cy.get(".search > button")
      .contains("Advanced Search")
      .should("be.enabled")
      .click({
        force: true,
      });
    cy.Date_picker_past_twodays();
    //Check shipment: (Check once)
    cy.get(
      "edl-checkbox.col.col-4.col-m-4.col-l-4.col-xl-4.advanced-search__shipment.ng-untouched.ng-pristine.ng-valid > label > div.visual-checkbox > edl-icon"
    ).click();

    //Search button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Transaction must include==Shipment
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        var adv_srch_trx_id = $el.text();
        adv_srch_trx_id.includes(data.sposRequest.locationId);
        cy.get(
          "edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button"
        )
          .should("contain.text", data.sposRequest.locationId)
          .should("be.enabled");
        cy.get("edl-table-column.content__id > div").should(
          "contain.text",
          "Shipment"
        );
      });
    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();

    cy.Date_picker_past_twodays();
    //Check Retail: (Check once)
    cy.get("edl-checkbox> label > div.checkbox-label")
      .contains("Retail")
      .click();
    //Search button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Transaction must include==Retail
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        var adv_srch_trx_id = $el.text();
        adv_srch_trx_id.includes(data.sposRequest.locationId);
        cy.get(
          "edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button"
        )
          .should("contain.text", data.sposRequest.locationId)
          .should("be.enabled");
        cy.get("edl-table-column.content__id > div").should(
          "contain.text",
          "Retail"
        );
      });

    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();

    cy.Date_picker_past_twodays();
    //PAYMENT TYPE==Account
    var mask_acc_lst_4 = acc_no.substring(5, 9);
    cy.get('input[placeholder="Select payment type"]').click();
    cy.get("div.dropdown-item-container").contains("Account").click();
    cy.get("edl-number-input > div > input[type=number]").type("123");

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("not.be.enabled");

    cy.get("edl-number-input > div > input[type=number]")
      .clear()
      .type(mask_acc_lst_4);

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("be.enabled")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Payment type='ACCOUNT'
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        cy.get("edl-table-column.content__payment-type > div").should(
          "contain.text",
          "Account"
        );
        cy.get(
          "edl-table-column.content__payment-type > div.content__description > span"
        ).should("contain.text", "Ending in *" + mask_acc_lst_4);
      });
    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();

    cy.Date_picker_past_twodays();
    //PAYMENT TYPE==Cash
    cy.get('input[placeholder="Select payment type"]').click();
    cy.get("div.dropdown-item-container").contains("Cash").click();
    //Minimum Total:
    cy.get("input[aria-label='Minimum Total (OPTIONAL)']").type("10");
    //Maximum Total:Maximum Total (OPTIONAL)
    cy.get("input[aria-label='Maximum Total (OPTIONAL)']").type("1000");
    cy.get("edl-currency:nth-child(6) > div > div > edl-icon").should(
      "be.visible"
    );
    //currency symbol for max
    cy.get("edl-currency:nth-child(7) > div > div > edl-icon").should(
      "be.visible"
    );

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("be.enabled")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Payment type='CASH'
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        cy.get("edl-table-column.content__payment-type > div").should(
          "contain.text",
          "Cash"
        );
      });
    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();

    cy.Date_picker_past_twodays();
    //PAYMENT TYPE==CHECK
    cy.get('input[placeholder="Select payment type"]').click();
    cy.get("div.dropdown-item-container").contains("Check").click();

    //Minimum Total:
    cy.get("input[aria-label='Minimum Total (OPTIONAL)']").type("10");
    //Maximum Total:Maximum Total (OPTIONAL)
    cy.get("input[aria-label='Maximum Total (OPTIONAL)']").type("1000");
    cy.get("edl-currency:nth-child(6) > div > div > edl-icon").should(
      "be.visible"
    );
    //currency symbol for max
    cy.get("edl-currency:nth-child(7) > div > div > edl-icon").should(
      "be.visible"
    );

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("be.enabled")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Payment type='CHECK'
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        cy.get("edl-table-column.content__payment-type > div").should(
          "contain.text",
          "Check"
        );
      });
    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();
    //PAYMENT TYPE==Credit Card
    cy.get('input[placeholder="Select payment type"]').click();
    cy.get("div.dropdown-item-container").contains("Credit Card").click();

    //Minimum Total:
    cy.get("input[aria-label='Minimum Total (OPTIONAL)']").type("10");
    //Maximum Total:Maximum Total (OPTIONAL)
    cy.get("input[aria-label='Maximum Total (OPTIONAL)']").type("1000");

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("be.enabled")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Payment type='Credit Card'
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        cy.get("edl-table-column.content__payment-type > div").should(
          "contain.text",
          "Credit Card"
        );
      });
  });
});
Cypress.Commands.add("Adv_searc_assrtn_regression", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    var acc_no = data.sposRequest.payment[0].accountNumber;
    //Bank Office:
    //cy.get('edl-side-nav-item:nth-child(6) > edl-flyout-menu > div > button > edl-icon').click()
    //Transaction:
    //cy.get('edl-side-nav-item.ng-star-inserted.active-link > edl-flyout-menu > div > button > edl-icon').click()
    cy.get("edl-flyout-menu-item").contains("Transaction History").click({
      force: true,
    });
    //Advanced search:
    cy.get(".search > button")
      .contains("Advanced Search")
      .should("be.enabled")
      .click({
        force: true,
      });
    cy.Date_picker_past_twodays();
    //Check shipment: (Check once)
    cy.get(
      "edl-checkbox.col.col-4.col-m-4.col-l-4.col-xl-4.advanced-search__shipment.ng-untouched.ng-pristine.ng-valid > label > div.visual-checkbox > edl-icon"
    ).click();

    //Search button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Transaction must include==Shipment
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        var adv_srch_trx_id = $el.text();
        adv_srch_trx_id.includes(data.sposRequest.locationId);
        cy.get(
          "edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button"
        )
          .should("contain.text", data.sposRequest.locationId)
          .should("be.enabled");
        cy.get("edl-table-column.content__id > div").should(
          "contain.text",
          "Shipment"
        );
      });
    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();

    cy.Date_picker_past_twodays();
    //Check Retail: (Check once)
    cy.get("edl-checkbox> label > div.checkbox-label")
      .contains("Retail")
      .click();
    //Search button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Transaction must include==Retail
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        var adv_srch_trx_id = $el.text();
        adv_srch_trx_id.includes(data.sposRequest.locationId);
        cy.get(
          "edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button"
        )
          .should("contain.text", data.sposRequest.locationId)
          .should("be.enabled");
        cy.get("edl-table-column.content__id > div").should(
          "contain.text",
          "Retail"
        );
      });

    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();

    cy.Date_picker_past_twodays();
    //PAYMENT TYPE==Account
    var mask_acc_lst_4 = acc_no.substring(5, 9);
    cy.get('input[placeholder="Select payment type"]').click();
    cy.get("div.dropdown-item-container").contains("Account").click();
    cy.get("edl-number-input > div > input[type=number]").type("123");

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("not.be.enabled");

    cy.get("edl-number-input > div > input[type=number]")
      .clear()
      .type(mask_acc_lst_4);

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("be.enabled")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Payment type='ACCOUNT'
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        cy.get("edl-table-column.content__payment-type > div").should(
          "contain.text",
          "Account"
        );
        cy.get(
          "edl-table-column.content__payment-type > div.content__description > span"
        ).should("contain.text", "Ending in *" + mask_acc_lst_4);
      });
    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();

    cy.Date_picker_past_twodays();
    //PAYMENT TYPE==Cash
    cy.get('input[placeholder="Select payment type"]').click();
    cy.get("div.dropdown-item-container").contains("Cash").click();
    //Minimum Total:
    cy.get("input[aria-label='Minimum Total (OPTIONAL)']").type("10");
    //Maximum Total:Maximum Total (OPTIONAL)
    cy.get("input[aria-label='Maximum Total (OPTIONAL)']").type("1000");
    cy.get("edl-currency:nth-child(6) > div > div > edl-icon").should(
      "be.visible"
    );
    //currency symbol for max
    cy.get("edl-currency:nth-child(7) > div > div > edl-icon").should(
      "be.visible"
    );

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("be.enabled")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Payment type='CASH'
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        cy.get("edl-table-column.content__payment-type > div").should(
          "contain.text",
          "Cash"
        );
      });
    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();

    cy.Date_picker_past_twodays();
    //PAYMENT TYPE==CHECK
    cy.get('input[placeholder="Select payment type"]').click();
    cy.get("div.dropdown-item-container").contains("Check").click();

    //Minimum Total:
    cy.get("input[aria-label='Minimum Total (OPTIONAL)']").type("10");
    //Maximum Total:Maximum Total (OPTIONAL)
    cy.get("input[aria-label='Maximum Total (OPTIONAL)']").type("1000");
    cy.get("edl-currency:nth-child(6) > div > div > edl-icon").should(
      "be.visible"
    );
    //currency symbol for max
    cy.get("edl-currency:nth-child(7) > div > div > edl-icon").should(
      "be.visible"
    );

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("be.enabled")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Payment type='CHECK'
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        cy.get("edl-table-column.content__payment-type > div").should(
          "contain.text",
          "Check"
        );
      });
    //Reset button:
    cy.get("div.col.advanced-search__button-group>button")
      .contains("Reset")
      .click();
    //PAYMENT TYPE==Credit Card
    cy.get('input[placeholder="Select payment type"]').click();
    cy.get("div.dropdown-item-container").contains("Credit Card").click();

    //Minimum Total:
    cy.get("input[aria-label='Minimum Total (OPTIONAL)']").type("10");
    //Maximum Total:Maximum Total (OPTIONAL)
    cy.get("input[aria-label='Maximum Total (OPTIONAL)']").type("1000");

    cy.get("div.col.advanced-search__button-group>button")
      .contains("Search")
      .should("be.enabled")
      .click();
    //Transaction TYPE==>ALL Transactions STORE==DNEK DATE=PAST tow days; Payment type='Credit Card'
    cy.get("edl-table-element > div > edl-table-row.content> div > div.columns")
      //cy.get('edl-table-element > div > edl-table-row> div > div.columns > edl-table-column.content__id>button')
      .each(($el, index, $list) => {
        //cy.log($el.text(), index, $list)
        cy.get("edl-table-column.content__payment-type > div").should(
          "contain.text",
          "Credit Card"
        );
      });
  });
});
Cypress.Commands.add("Sku_modal_close", (jsonname) => {
  cy.get(
    "body > div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div.close-icon > edl-icon"
  ).click({
    force: true,
  });
});
Cypress.Commands.add("Sku_Multiple_Times", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    // cy.Chkout_cartaction_cvrn_list_icon_clk();
    // cy.get('edl-menu-item:nth-child(3)>a').should('contain.text', 'Remove All').click()
    //cy.Action_Remove_all_clk()
    for (var i = 0; i < sku_count; i++) {
      cy.log("SKU is added: " + skuitem);
      cy.Action_Additem_clk();
      cy.sku_enter(retailitem);
      cy.Add_to_cart_btn_clk();
    }
  });
});
Cypress.Commands.add("gotoShipment_Log", () => {
  /* cy.get("edl-flyout-menu-item").contains("Shipment Log").click({
    force: true,
  });
  cy.log("In Shipment Log page");
*/
  cy.url().then((currenturl) => {
    cy.log("This is current url: " + currenturl);

    if (currenturl.includes("dashboard")) {
      var newurl = currenturl.replace("dashboard", "/shipping/inventory");
      cy.log("after modified url: " + newurl);

      cy.visit(newurl, { failOnStatusCode: false });
      cy.url().should("include", "/shipping/inventory");
    }
  });
});

Cypress.Commands.add("Stop_shipment_mps", (jsonname, todaysDate) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.get("edl-flyout-menu-item").contains("Shipment Log").click({
      force: true,
    });
    cy.log("In Shipment Log page");

    //    cy.gotoShipment_Log();
    if (data.sposRequest.hasOwnProperty("shipmentrequest")) {
      if (data.sposRequest.shipmentrequest[0].hasOwnProperty("shipment_type")) {
        var shipment_type = data.sposRequest.shipmentrequest[0].shipment_type;

        if (shipment_type == "MPS_SHIPMENT") {
          cy.log("MPS Stops shipment flow");
          cy.readFile("cypress/fixtures/checkout/temp_mps_track_no.json").then(
            (data) => {
              var mps_track_no = data.cart_mps[0].master_track_no;
              cy.get(".input-wrapper > #search-input")
                .clear()
                .type(mps_track_no)
                .type("{enter}");
            }
          );
          cy.wait(500);
          cy.get("app-inventory-search > form > button > edl-icon").click();
          cy.get(".search > button > edl-icon")
            .should("not.be.disabled")
            .click({
              force: true,
            });
          cy.wait(1000);
          cy.get("edl-icon.action-menu-icon").eq(0).click();
          cy.get("edl-menu-item.menu-min-delete.ng-star-inserted > a").click();
          cy.get("div.stop-shipment-heading")
            .should("contain.text", "Stop Multi-Piece Shipment")
            .click();
          var data_1 = data.sposRequest.shipmentrequest[0];
          var serv_type = data_1.serviceRateOption.serviceType;
          var reci_ship = data.sposRequest.shipmentrequest[0];
          var reci = reci_ship.recipient[0];
          var name = reci.name;

          cy.get("div.shipment-type-heading").should("contain.text", serv_type);
          cy.get(
            "div.sold-shipment-button.sold-shipment-enter-manual-section.ng-star-inserted > div > button"
          )
            .should("contain.text", "ENTER MANUALLY")
            .click();

          cy.readFile("cypress/fixtures/checkout/temp_mps_track_no.json").then(
            (data) => {
              var mps_mas_trac = data.cart_mps[0].master_track_no;
              cy.get('input[placeholder="Enter Tracking Number"]')
                .type(mps_mas_trac)
                .type("{enter}");
              cy.wait(1000);

              let mps_child_trac = data.cart_mps[0].child_track;
              const child_len = mps_child_trac.split("  ");
              cy.log(child_len);
              for (var i = 0; i < child_len.length; i++) {
                let enter_chil_no = child_len[i];
                cy.get('input[placeholder="Enter Tracking Number"]')
                  .type(enter_chil_no)
                  .type("{enter}");
              }
            }
          );
          //});
          cy.get("div.shipment-type-heading")
            .should("contain.text", serv_type)
            .click();
          cy.get('input[name="firstInitial"]').type(name);
          cy.get('input[name="lastName"]').type(name);
          cy.get("button.confirm-btn>span")
            .should("contain.text", "STOP SHIPMENT")
            .click();
    cy.get("div.sold-shipment-contentn")
    .invoke("text")
    .then(function (title) {
      expect(title).to.eq(" Please enter the customer name below which appears on valid ID, to proceed with stopping this shipment. ");
    });
        }
      }
    }

    cy.wait(1000);

    cy.refnd_clk(jsonname, todaysDate);
    //}
  });
});
Cypress.Commands.add("refnd_clk", (jsonname, todaysDate) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    cy.get(".refund-summary").should("contain.text", "Refund Summary");
    //Refund reason dropdown select
    // cy.get('div>edl-icon.no-click').eq(1).click({ force: true })
    cy.wait(1000);
    //edit Refund items
    cy.get("div.button-designer-lineup.ng-star-inserted > button")
    .invoke("text")
    .then(function (title) {
      expect(title).to.eq(" Edit Refund items ");
      //cy.get("div.button-designer-lineup.ng-star-inserted > button").click();
    });
    cy.wait(1000);
    //in trans details
    /*cy.get(" div > form > edl-table-row > div > div.columns > edl-table-column.table-content__checkbox-heading > edl-checkbox > label > div.visual-checkbox > edl-icon"
    ).should("be.visible").click();
    //refund item click
    cy.get("button.button-width.refund-btn.ng-star-inserted")
    .invoke("text")
    .then(function (title) {
      expect(title).to.eq(" REFUND ITEMS ");
      cy.get("button.button-width.refund-btn.ng-star-inserted").click();
    });*/
    cy.get('input[placeholder="Please select a reason code"]').click({
      force: true,
    });
    cy.get("div.dropdown-item-container").contains("Returned Item").click();
    cy.get("form>button:nth-child(6)").should("be.enabled");
    cy.get("form>button:nth-child(6)").should("be.enabled").click();
    cy.wait(2000);
    if (data.sposRequest.payment[0].payor.hasOwnProperty("CASH")) {
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
      ).should("contain.text", "Refund processing...");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div.row.modal-container__content > p"
      ).should("contain.text", "Till opening, give refund of $");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div.row.modal-container__content > p"
      ).should("contain.text", "to customer.");
      cy.Cash_Refund_Drawer_assrtn();
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
      ).should("contain.text", "Refunded successfully Processed");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(2) > p"
      ).should("contain.text", "refunded to the customer");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(2) > p"
      ).should("contain.text", "$");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > edl-icon"
      ).should("be.visible");
    } else if (data.sposRequest.payment[0].payor.hasOwnProperty("CHECK")) {
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
      ).should("contain.text", "Refund processing...");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div.row.modal-container__content > p"
      ).should(
        "contain.text",
        "Write VOID on the back of the check and return the check to the customer."
      );
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
      ).should("contain.text", "Refunded successfully Processed");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(2) > p"
      ).should("contain.text", "Hand the voided check back to the customer");
    } else if (data.sposRequest.payment[0].payor.hasOwnProperty("SHIPPER")) {
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
      ).should("contain.text", "Refund processing...");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div.row.modal-container__content > p"
      ).should("contain.text", "Processing refund to Account ending in *");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
      ).should("contain.text", "Refund successfully Processed");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(2) > p"
      ).should("contain.text", "Refund sent to Account ending in *");
    } else if (
      data.sposRequest.payment[0].payor.hasOwnProperty("THIRD PARTY") ||
      data.sposRequest.payment[0].payor.hasOwnProperty("RECIPIENT")
    ) {
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
      ).should("contain.text", "Refund processing...");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div.row.modal-container__content > p"
      ).should("contain.text", "Processing refund to Account ending in *");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(1) > h2"
      ).should("contain.text", "Refund successfully Processed");
      cy.get(
        "div.overlay.ng-star-inserted.visible > div.modal.col.col-12.col-m-11.col-l-8.col-xl-6 > div.modal-content > div > div:nth-child(2) > p"
      ).should("contain.text", "Refund sent to Account ending in *");
    }
    cy.wait(200);
    cy.Receipt_Modal_skip();
    cy.verify_Refund_transactionSummaryUItext(jsonname, todaysDate);
  });
});
Cypress.Commands.add("verify_Address_Popup_chk", (data) => {
  cy.get("body").then(($body) => {
    if ($body.find(".center-content h2.title:visible").length > 0) {
      cy.log("in verfiy address pop up");
      if (
        $body.find(
          "div.modal-content > div > div.warn-message-blocks.ng-star-inserted > edl-message-block > div > div.message-content > span:visible"
        ).length > 0
      ) {
        cy.get("button").contains("USE THIS ADDRESS").click();
        cy.log("Clicked on USE THIS ADDRESS");
      } else {
        if (data.suggestedAddressType != "RECOMMENDED") {
          cy.get("div.description span")
            .eq(0)
            .invoke("text")
            .then((address) => {
              cy.log("Verify address popup You entered address: " + address);
            });
          cy.get("span.title")
            .contains("You Entered", { timeout: 100000 })
            .click();
        } else {
          cy.get("div.description span")
            .eq(1)
            .invoke("text")
            .then((address) => {
              cy.log("Verify address popup Recommended address: " + address);
            });
          cy.get("span.title")
            .contains("Recommended Address", { timeout: 3000 })
            .click();
        }
        cy.get("button").contains("USE THIS ADDRESS").click();
        cy.log("Clicked on USE THIS ADDRESS");
      }
    }
  });
});
Cypress.Commands.add("verify_Address_Popup_Shipper_chk", (data) => {
  cy.get("body").then(($body) => {
    if ($body.find(".center-content h2.title:visible").length > 0) {
      cy.log("in verfiy shipper address pop up");
      if (
        $body.find(
          "div.modal-content > div > div.warn-message-blocks.ng-star-inserted > edl-message-block > div > div.message-content > span:visible"
        ).length > 0
      ) {
        //cy.get("button").contains("USE THIS ADDRESS").click();
        cy.get(
          ".visible > .modal > .modal-content > .center-content > .action-buttons > .address-button > .ng-star-inserted"
        ).click();
        cy.log("Clicked on USE THIS ADDRESS");
      } else {
        cy.log("else loop");
        cy.get("span.title")
          .its("length")
          .then((len) => {
            cy.log("Verify address popup occurances: " + len);
            if (data.suggestedAddressType != "RECOMMENDED") {
              cy.get("div.description span")
                .eq(len - 2)
                .invoke("text")
                .then((address) => {
                  cy.log(
                    "Verify address popup You entered address: " + address
                  );
                });
              cy.get("span.title")
                .eq(len - 2)
                .click();
            } else {
              cy.get("div.description span")
                .eq(len - 1)
                .invoke("text")
                .then((address) => {
                  cy.log(
                    "Verify address popup Recommended address: " + address
                  );
                });
              cy.get("span.title")
                .eq(len - 1)
                .click();
            }
            cy.get("button.address-button span")
              .its("length")
              .then((index) => {
                cy.log("Button index: " + index);
                cy.get("button.address-button span")
                  .eq(index - 1)
                  .click();
              });
          });
        //    cy.get("button").contains("USE THIS ADDRESS").click();
        //   cy.log("Clicked on USE THIS ADDRESS");
      }
    }
  });
});
Cypress.Commands.add("trans_search", () => {
  cy.readFile("cypress/fixtures/checkout/temp.json").then((data) => {
    var trx_no = data.cart[0].trx_no;

    cy.log(trx_no);
    cy.get('input[placeholder="Scan receipt or enter receipt/transaction #"]')
      .clear()
      .type(trx_no, {
        force: true,
      });
    //cy.get('#custom-input-10').clear().type(data.sposRequest.trx_no, { force: true })
    cy.get("edl-icon-input > div > span > edl-icon").click();
    cy.get(
      "div.header__title-container.header__title-container-title-only > h2"
    ).should("contain.text", "Transaction #" + trx_no);
  });
});

Cypress.Commands.add("Suggestion_Modal", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    const array1 = ["184", "18499", "1848"];
    array1.forEach((element, index, array1) => {
      //array1.forEach(element => cy.log(element));
      cy.Edit_Quantity(element);
      cy.Pay_btn_click(data.sposRequest.testcase.testcaseid);
      cy.server();
      cy.route("POST", "/transaction/fedexoffice/v1/checkouts").as("post");
      cy.Cash_Select();
      cy.wait(700);
      // cy.clock()
      cy.get("div.center-content > h2")
        .invoke("text")
        .then((amount) => {
          var actual_amount = amount.substring(1);
          cy.log("amount: " + actual_amount);
          var actual_amount_1 = actual_amount.trim();
          cy.log(actual_amount_1);
          var actual_amount_num = parseInt(actual_amount_1);
          cy.log(actual_amount_num);
          if (actual_amount_num == 20) {
            cy.get(
              "#edl-tab-body-generated-1 > form > div > button:nth-child(1)"
            ).should("be.exist");
            cy.log("1 button should be there");
          } else if (actual_amount_num <= 20) {
            cy.get(
              "#edl-tab-body-generated-1 > form > div > button:nth-child(1)"
            ).should("be.exist");
            cy.get(
              "#edl-tab-body-generated-1 > form > div > button:nth-child(2)"
            ).should("be.exist");

            cy.log("2 button should be there");
          } else {
            cy.get(
              "#edl-tab-body-generated-1 > form > div > button:nth-child(1)"
            ).should("be.exist");
            cy.get(
              "#edl-tab-body-generated-1 > form > div > button:nth-child(2)"
            ).should("be.exist");
            cy.get(
              "#edl-tab-body-generated-1 > form > div > button:nth-child(3)"
            ).should("be.exist");

            cy.log("3 button should be there");
          }
        });
    });
  });

  /*
50298

1848

1848

*/
});

Cypress.Commands.add("Remove_demo", () => {
  cy.get("edl-menu > div > div > edl-icon").click();
  cy.get("div > edl-menu-item:nth-child(2)")
    .eq(1)
    .should("contain.text", "Remove")
    .should("be.visible")
    .click();
});
Cypress.Commands.add("mps_cart_vald", (jsonname) => {
  cy.fixture("/checkout/" + jsonname).then(function (data) {
    var pay_type = data.sposRequest.payment[0].payor;
    var shipment_type = data.sposRequest.shipmentrequest[0].shipment_type;
    var req_packline_item =
      data.sposRequest.shipmentrequest[0].requestedPackageLineItems;
    var pack_count = req_packline_item.packageCount;
    var data_1 = data.sposRequest.shipmentrequest[0];
    var serv_type = data_1.serviceRateOption.serviceType;
    var mps_qty = "1";
    cy.get(
      "edl-table-column.table-content__toggle_button.mps-chevron_button.ng-star-inserted > button"
    )
      .should("be.visible")
      .should("be.enabled")
      .click();
    cy.get(
      "lib-checkout-items > div.flex-container > edl-table-element > div > form > edl-table-row > div > div.columns > edl-table-column.adjust_margin"
    )
      .invoke("text")
      .then(function (mast_trac) {
        expect(mast_trac).to.contains(serv_type);
        cy.log(mast_trac.substring(0, 12));

        cy.get(
          "lib-checkout-items > div.flex-container > edl-table-element > div > form > edl-table-row > div > div.collapsible-content.ng-trigger.ng-trigger-heightChange > div > div > div > div"
        )
          .invoke("text")
          .then(function (child_track) {
            var element_mps = {},
              cart_mps = [];

            cy.log(child_track);
            var trim_mast_trac = mast_trac.substring(0, 14);
            cy.log(trim_mast_trac);
            element_mps.master_track_no = trim_mast_trac.trim();
            element_mps.child_track = child_track.trim();
            cart_mps.push(element_mps);
            cy.log(element_mps.master_track_no);
            cy.log(element_mps.child_track);
            //});
            cy.writeFile("cypress/fixtures/checkout/temp_mps_track_no.json", {
              cart_mps,
            });

          });
      });
    //take QTY object

    cy.get("edl-table-column.adjust_margin > span:nth-child(2)")
      .invoke("text")
      .then(function (mps_qty_ui) {
        expect(mps_qty_ui).to.contains(pack_count);
      });
      //chevron collapse
      cy.get("edl-table-column.table-content__toggle_button.mps-chevron_button.ng-star-inserted > button > edl-icon").click();
    cy.get(".columns > .item-value__qty")
      .invoke("text")
      .then(function (title) {
        expect(title).to.contains(mps_qty);
      });
      if(pay_type=="CASH")
      {

      }
      else if(pay_type == "SHIPPER"){
        cy.get("div.summary-item.medium-body")
      .invoke("text")
      .then(function (title) {
        expect(title).to.contains("Estimated shipping charges to be");
      });
      cy.get("div.summary-item.medium-body")
      .invoke("text")
      .then(function (title) {
        expect(title).to.contains(" invoiced to Account ending in *4063");
      });
    
      }
  });
});
Cypress.Commands.add("Stop_shipment", (jsonname, todaysDate) => {
  cy.fixture("/checkout/" + jsonname).then((data) => {
    if (data.sposRequest.hasOwnProperty("Tracking_details")) {
      cy.get("edl-flyout-menu-item").contains("Shipment Log").click({
        force: true,
      });
      cy.log("In Shipment Log page");
      cy.readFile("cypress/fixtures/checkout/temp.json").then(function (data) {
        var track_no = data.cart[0].track_no;

        cy.get(".input-wrapper > #search-input").clear().type(track_no);
        cy.wait(1000);
      });
      cy.get("app-inventory-search > form > button > edl-icon")
        .should("not.be.disabled")
        .click({
          force: true,
        });
      //cy.get('div.empty-inventory-message-heading > div').should('contain.text', 'NO RESULTS FOUND FOR')
      //Invalid Tracking numberg
      //cy.get('div.empty-inventory-message-heading > div').contains('Please check that the tracking number is correct, or search')
      cy.get("edl-icon.action-menu-icon").click();
      cy.get("edl-menu-item.menu-min-delete.ng-star-inserted > a").click();
      cy.get("div.stop-shipment-heading")
        .should("contain.text", "Stop Shipment")
        .click();
      // cy.fixture("/checkout/temp.json").then((data) => {
      cy.readFile("cypress/fixtures/checkout/temp.json").then(function (data) {
        var track_no = data.cart[0].track_no;

        cy.get("div.shipment-type-heading").should("contain.text", track_no);
      });
      var data_1 = data.sposRequest.shipmentrequest[0];
      var serv_type = data_1.serviceRateOption.serviceType;
      var reci_ship = data.sposRequest.shipmentrequest[0];
      var reci = reci_ship.recipient[0];

      cy.get("div.shipment-type-heading").should("contain.text", serv_type);
      cy.get(
        "div.sold-shipment-button.sold-shipment-enter-manual-section.ng-star-inserted > div > button"
      )
        .should("contain.text", "ENTER MANUALLY")
        .click();
      var name = reci.name;
      //cy.fixture("/checkout/temp.json").then((data) => {
      cy.readFile("cypress/fixtures/checkout/temp.json").then(function (data) {
        var track_no = data.cart[0].track_no;

        cy.get('input[placeholder="Enter Tracking Number"]').type(track_no);
      });
      cy.get("div.shipment-type-heading")
        .should("contain.text", serv_type)
        .click();
      cy.get('input[name="firstInitial"]').type(name);
      cy.get('input[name="lastName"]').type(name);
      cy.get("button.confirm-btn>span")
        .should("contain.text", "STOP SHIPMENT")
        .click();
      //edl-table-column.item-description.eq(1)
      //edit refund item
      //cancel
      //refund-btn btn-container ng-star-inserted.eq(1)

      /*cy.readFile("cypress/fixtures/checkout/temp.json").then((data) => {
        var track_no = data.cart[0].track_no;

        cy.get(".columns > .item-description").should("contain.text", track_no);
      });
      cy.get(".columns > .item-description").should("contain.text", serv_type);
      *//*
      cy.get(".refund-label > .ng-star-inserted").should(
        "contain.text",
        "Return Customer's Original Voided Check"
      );
      */
      cy.refnd_clk(jsonname, todaysDate);
    }
  });
});

Cypress.Commands.add('createExpShipment', (xmlname) => {
  var y;
  cy.readFile('cypress/support/rtship/resources/' + xmlname).then(val => {
    cy.log("req is" + xmlname)
    var result = cy.request({
      method: 'POST',
      url: 'https://wsdrt.idev.fedex.com:443/web-services',
      headers: {
        'Content-Type': 'text/xml',
        'SOAPAction': 'http://fedex.com/ws/ship/v18/processShipment'
      },
      body: val
    }).then(response => {
      var parser = new DOMParser();
      var doc = parser.parseFromString(response.body, 'text/xml');
      var x = doc.getElementsByTagName("TrackingNumber")[0].childNodes[0];
      cy.log("The tracking number is" + x.nodeValue);
      y = doc.getElementsByTagName("Value")[5].childNodes[0];
      cy.log("The 1D barcode is" + y.nodeValue);
      var z = doc.getElementsByTagName("Value")[4].childNodes[0];
      cy.log("The 2D barcode is" + z.nodeValue);
      cy.writeFile('cypress/fixtures/rtship/expbarcode.json', { one_barcode: y.nodeValue, two_barcode: z.nodeValue, tracking: x.nodeValue }).then(function () {
        // location.reload(); 
      })
    })

  })

})

Cypress.Commands.add('grdpckg_options', () => {
  cy.log('Reached Premeter method')
  cy.createAPIShipment_chk('DOMEXP_Fedex2D.xml').then(function () {    
    cy.log('In accept premetered flow for api')
    cy.gotoAcceptPremetered()
  })
  cy.addTrackingno()
  cy.log('trk no added')
  cy.get("edl-table-column button[class='close-btn']").click()
  cy.wait(3000)
  cy.get("div[class='main-area'] button").click()
  cy.wait(14000)
  cy.get("div[class='button-div'] button").contains(' NO RECEIPT ').click()
  cy.click_shipmentLog()
  cy.fixture('/rtship/barcodes.json').then(function (barcodes) {
    cy.log('tracking no goinf to add for api search')
    cy.enter_trackingsearch(barcodes.tracking)
    
    cy.click_Cancelserachtracking()
  })
})
Cypress.Commands.add('Senseaware_SPS', () => {
cy.get("div > div.openSenseawareModal > button").click();

})

Cypress.Commands.add('Sample_createAPIShipment_chk', (xmlname) => {
  
  cy.readFile('cypress/resources/' + xmlname).then(val => {
    cy.log("req is " + xmlname)
 
    const barcodesArray=[];
    // Use a loop to make the same request four times
    for (let i = 0; i < 4; i++) {
      cy.request({
        method: 'POST',
        url: 'https://wsdrt.idev.fedex.com:443/web-services',
        headers: {
          'Content-Type': 'text/xml',
          'SOAPAction': 'http://fedex.com/ws/ship/v18/processShipment'
        },
        body: val
      }).then(response => {
        var parser = new DOMParser();
        var doc = parser.parseFromString(response.body, 'text/xml');
        var y = doc.getElementsByTagName("Value")[5].childNodes[0];
        var z = doc.getElementsByTagName("TrackingNumber")[0].childNodes[0];
 
        cy.log("The 1D barcode is" + y.nodeValue);
        cy.log("The 2D barcode is" + z.nodeValue);
 
        barcodesArray.push({one_barcode: y.nodeValue, tracking_no: z.nodeValue})
        // Append barcodes to the JSON file
       
      });
    }
    cy.writeFile('cypress/fixtures/ReleaseFlow.json', barcodesArray);
  });
});

Cypress.Commands.add('createAPIShipment_chk', (xmlname) => {
  var y;
  cy.readFile('cypress/resources/' + xmlname).then(val => {
    cy.log("req is " + xmlname)
    var result = cy.request({
      method: 'POST',
      url: 'https://wsdrt.idev.fedex.com:443/web-services',
      headers: {
        'Content-Type': 'text/xml',
        'SOAPAction': 'http://fedex.com/ws/ship/v18/processShipment'
      },
      body: val
    }).then(response => {
      expect(response.status).to.eq(200)
      var parser = new DOMParser();
      var doc = parser.parseFromString(response.body, 'text/xml');
      var x = doc.getElementsByTagName("TrackingNumber")[0].childNodes[0];
      cy.log("The tracking number is>>>" + x.nodeValue);
      y = doc.getElementsByTagName("Value")[5].childNodes[0];
      cy.log("The 1D barcode is" + y.nodeValue);
      var z = doc.getElementsByTagName("Value")[4].childNodes[0];
      cy.log("The 2D barcode is" + z.nodeValue);
      cy.writeFile('cypress/fixtures/barcodes.json', { one_barcode: y.nodeValue, two_barcode: z.nodeValue, tracking: x.nodeValue }).then(function () {
        // location.reload(); 
        return x.nodeValue;
      })
    })
  })
})
Cypress.Commands.add('createAPIShipment_Ground', (xmlname) => {
  var y;
  cy.readFile('cypress/resources/' + xmlname).then(val => {
    cy.log("req is" + xmlname)
    var result = cy.request({
      method: 'POST',
      url: 'https://wsdrt.idev.fedex.com:443/web-services',
      headers: {
        'Content-Type': 'text/xml',
        'SOAPAction': 'http://fedex.com/ws/ship/v18/processShipment'
      },
      body: val
    }).then(response => {
      var parser = new DOMParser();
      var doc = parser.parseFromString(response.body, 'text/xml');
      var x = doc.getElementsByTagName("TrackingNumber")[0].childNodes[0];
      cy.log("The tracking number is" + x.nodeValue);
      y = doc.getElementsByTagName("Value")[5].childNodes[0];
      cy.log("The 1D barcode is" + y.nodeValue);
      // var z = doc.getElementsByTagName("Value")[4].childNodes[0];
      // cy.log("The 2D barcode is" + z.nodeValue);
      cy.writeFile('cypress/fixtures/rtship/barcodes.json', { one_barcode: y.nodeValue, tracking: x.nodeValue }).then(function () {
        // location.reload(); 
      })
    })
  })
})

//------------------------RPPS_DriverScript--------------------------------

Cypress.Commands.add('createAPIShipment_Webservices', (xmlname) => {
  var y;
  cy.readFile('cypress/resources/' + xmlname+".xml").then(val => {
    cy.log("req is" + xmlname)
    var result = cy.request({
      method: 'POST',
      url: 'https://wsdrt.idev.fedex.com:443/web-services',
      headers: {
        'Content-Type': 'text/xml',
        'SOAPAction': 'http://fedex.com/ws/ship/v18/processShipment'
      },
      body: val
    }).then(response => {
      //var y
      var parser = new DOMParser();
      var doc = parser.parseFromString(response.body, 'text/xml');
      var x = doc.getElementsByTagName("TrackingNumber")[0].childNodes[0];
      cy.log("The tracking number is" + x.nodeValue);
      var num=xmlname.startsWith("INTL") ? "3" : "5";
         y = doc.getElementsByTagName("Value")[num].childNodes[0]; // Dom
      
      //  y = doc.getElementsByTagName("Value")[5].childNodes[0].nodeValue;
          
      //y = doc.getElementsByTagName("Value")[5].childNodes[0];
     // y = doc.getElementsByTagName("Value")[3].childNodes[0]; //- for international
      cy.log("The 1D barcode is" + y.nodeValue);      
      cy.writeFile('cypress/fixtures/rtship/barcodes.json', { one_barcode: y.nodeValue, tracking: x.nodeValue }).then(function () {
        
      })
    })
  })
})