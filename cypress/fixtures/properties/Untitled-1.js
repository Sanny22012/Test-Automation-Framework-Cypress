Cypress.Commands.add("select_Packaging_chk", (jsonname) => {
    cy.fixture("/checkout/" + jsonname).then(function (data) {
      var packageinfo = data.sposRequest.shipmentrequest[0].packaging;
      if (packageinfo.type != "YOUR") {
        // cy.get('div.radio-label span').contains('FedEx Express Packaging').click()
        cy.select_exppackedby(packageinfo.subtype);
        cy.get("div.package-title")
          .invoke("text")
          .then((txt) => {
            expect(txt).to.equal(" FedEx Express Packaging ");
          });
        cy.get("div.packagesub-title")
          .invoke("text")
          .then((txt) => {
            expect(txt).to.equal(" " + packageinfo.subtype + " ");
          });
      } else {
        cy.get(
          ":nth-child(2) > .ng-star-inserted > .undefined > .radio-button-layout > .radio-container > .inner-circle"
        )
          .click()
          .then(function () {
            cy.select_exppackedby(packageinfo.subtype);
          });
        cy.get("div.package-title")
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
        //add special services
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
      if (data.sposRequest.shipmentrequest[0].hasOwnProperty("specialServices")) {
        if (
          data.sposRequest.shipmentrequest[0].specialServices.hasOwnProperty(
            "lithiumBattery"
          )
        ) {
          var specialser = data.sposRequest.shipmentrequest[0].specialServices;
          cy.get("body").then(($body) => {
            if ($body.find("button.add-lithium-battery:visible").length > 0) {
              var count = specialser.lithiumBattery.lithiumBatteryType.length;
              cy.log(count + " batterytypes are adding");
              cy.get(".add-lithium-battery").click();
              for (var i = 0; i < count; i++) {
                cy.get(".battery-description span")
                  .contains(
                    specialser.lithiumBattery.lithiumBatteryType[i].trim()
                  )
                  .click();
              }
            }
          });
        }
      } else {
        cy.log("lithium battery is not there");
      }
      cy.get("div.proceed>button").click();
      // cy.get('div.proceed>button').click()
    });
  });
  