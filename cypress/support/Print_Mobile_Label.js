Cypress.Commands.add("RSCS_Openshipment_Call", (xmlname) => {
  let trk_no;

  // token="eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzY29wZSI6WyJ0YXouY2xpZW50czp3cml0ZSJdLCJpc3MiOiJ0YXoiLCJleHAiOjE3MTAwMTk0OTIsImF1dGhvcml0aWVzIjpbInRhei5zeXN0ZW0udXNlciIsImxvY2F0aW9uLmludGVybmFsIiwiZW1haWwucG9zdCJdLCJqdGkiOiIzOTkyMzRkNi0xNTA5LTQzNjAtOWRkZi0yNzNkM2Q0ZjQ4MTAiLCJjbGllbnRfaWQiOiIzNTM0ODY5X1JFVEFJTF9QUkVNRVRFUkVEX1BST0NFU1NJTkdfU0VSVklDRSJ9.TrcGrrzO2zqOW1cOXd1lJ_b9FurPBtatPaKcd27kw7OoZS52SFGXmeJlAvJ5zlAgd-wBUTRlIU0nDfvvzbKDzgA-XXZzNyQLNXM6KbQMqAT7Gks2ij8A6xi0EMzsFMfgNckU_8s6Kb-Fn9uFzhAu3sivCOMXwx88EpBeTVTosqeTIl7m2u_OpLslhuW6OBFZ3WnwFGqy_cBuFP2YBh-MzSXMM1yaSfO2vzmZbIIwLNVEtmcLr9ycosDgk89qpmzq3vx24KovE-PqpabyoRxvYjScyv0YQEGxJPJyUVUzZcAfZJ_64AVLSdVLCL3NOb76ZYBB1Dx9DzOAZG89caenTt0df6bA0BnwsVFjBgNvhLoH-7KwA4OkQzPKlv2MV-XsO18hs2_VTzEct5Om6btbpWWSSBzpN37_0AHeC1zEofQeorI5V7aouqL3GmMHtpC9IAQ2vISKnzMDGQIRvdF3ybXHKhHKrGElHJiAh8T6z0SXP_ICzB3kW91kPnChVqvOBp2V36JpVFcD47Uqxmxi5t6upMEHZDYZ6yTtXbJB_GblXzp7-RZ3fcgxd-LqF000ZAy2IgfNS9ECUhwT_0S_gqqUwwkVl38fezS6CRcorZttnqONPVLQ8AesFtYeqY9hpqoVLkmeC3RcTBScohTSUWGO80G1_3N7eyp9zq6rfT0";
  cy.readFile("cypress/fixtures/Saved_openShipReq/" + xmlname).then((val) => {
    cy.request({
      method: "POST",
      url: "https://retail-shipment-creation-service-test.app.clwdev1.paas.fedex.com/retailshipping/fedexoffice/v1/openshipments",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: val,
    }).then((res) => {
      expect(res.status).to.eq(200);
      cy.log(JSON.stringify(res.body));
      trk_no = res.body.output.openShipment.referenceId;
      cy.log(trk_no);

      cy.request({
        method: "POST",
        url: "https://retail-shipment-creation-service-test.app.clwdev1.paas.fedex.com/retailshipping/fedexoffice/v1/shipmentcheckouts",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: {
          shipmentCheckoutRequest: {
            headerDetails: {
              guid: "SDNEK-DNEK-FUSE-16fe3a6a-e427-48ca-9449-7880ad0101",
              teamMemberId: "3932956",
              requestDateTime: "2024-02-28T10:48:05.825+00:00",
              workstationDetails: {
                meterNumber: "123456789",
                deviceId: "DNEK-FUSE",
                softwareId: "ROSA",
                appName: "FUSE",
                appVersionId: "3.2.9",
              },
            },
            locationDetails: {
              cityCenterAccountNumber: "645300009",
              groundAccountNumber: "3593871",
              transactionLocationInfo: {
                code: "DNEK",
                address: {
                  streetLines: ["1460 UNION AVENUE"],
                  city: "Irving",
                  stateOrProvinceCode: "TN",
                  postalCode: "75038",
                  countryCode: "US",
                  addressClassification: "BUSINESS",
                },
              },
              servingLocationInfo: {
                code: "{{locationcode}}",
                address: {
                  streetLines: ["1885 APPLING ROAD"],
                  city: "CORDOVA",
                  stateOrProvinceCode: "TN",
                  postalCode: "38016",
                  countryCode: "US",
                  addressClassification: "BUSINESS",
                },
              },
              groundAfterPickup: false,
              expressAfterPickup: false,
            },
            requestedShipment: [
              {
                referenceId: trk_no,
                masterTrackingId: {
                  trackingNumber: trk_no,
                },
              },
            ],
            labelSpecification: {
              formatType: "COMMON2D",
              imageType: "ZPLII",
              stockType: "STOCK_4X6",
              printingOrientation: "TOP_EDGE_OF_TEXT_FIRST",
            },
            paymentDetails: {
              paymentType: "CASH",
              amount: {
                currency: "USD",
                amount: 10.0,
              },
              responsibleParty: "SENDER",
              payor: {
                accountType: "FEDEX_EXPRESS",
                address: null,
                accountNumber: "111111111",
                creditCard: {
                  maskedCreditCard: "",
                  type: "VISA",
                  expirationDate: "26-11-2020",
                },
              },
              paymentSource: "SPOS",
              paymentRefId: "DNEK1182020111100041",
            },
          },
        },
      }).then((response) => {
        cy.log(JSON.stringify(response.body));
        expect(response.status).to.eq(200);
        var barcode =
          response.body.output.shipmentCheckout.transactionDetails[0]
            .masterTrackingId.barcode;
        cy.log(barcode);
      });
    });
  });
});

Cypress.Commands.add("Go_to_PrintMobileLabel", () => {
  cy.get('div.flyout-menu-container edl-icon[icon="ship"]')
    .click()
    .then(() => {
      cy.get("edl-flyout-menu-item")
        .contains("Print Mobile Label")
        .click({ force: true });
      cy.wait(2000);
      cy.get("h2[class='header__title ng-star-inserted']").should(
        "have.text",
        "Print Mobile Label"
      );
      cy.get("button[class='manual-button']").should("be.enabled");
      cy.get("button[class='manual-button']").click();
    });
  cy.FRT_Flow();
});

Cypress.Commands.add("FRT_Flow", () => {
  cy.readFile("cypress/fixtures/rtship/PrintMobileData.json").then(function (
    testdata
  ) {
    testdata.forEach((data) => {
      cy.get("input[class='radio-button'] ").eq(0).should("be.checked");
      cy.get("input[class='radio-button'] ").eq(1).should("not.be.checked");

      cy.get("div[class='input-wrapper'] input").clear().type(data.RMA_ID);
      let capurereq;
      //cy.clock();
      cy.server();
      cy.route({
        method: "POST",
        url: "/retailshipping/fedexoffice/v2/shippinglabels",
        onResponse: (xhr) => {
          capurereq = xhr.response.body;
        },
      }).as("post");
      cy.get("button[class='print-btn']", { timeout: 2000 }).click();
      cy.wait(4000);
      cy.wait("@post", { timeout: 20000 }).then(() => {
        cy.log(JSON.stringify(capurereq));
      });
      if (
        data.Name.includes("LabelOnly & SimpleLabel") ||
        data.Name.includes("Label Only")
      ) {
        cy.log("Label only or Simple Label only");
        cy.get("div[class='modal col col-12 col-m-10 col-l-8 col-xl-6']:visible",{ timeout: 40000 })
          .invoke("text")
          .then((txt) => {
            cy.log(txt);
            if (txt.includes("Print Complete")) {
              cy.get("h2[class='headline center']", { timeout: 300000 }).should(
                "have.text",
                "Print Complete"
              );
              cy.get("button[class='btn-scan-another']", {
                timeout: 30000,
              }).click();
              cy.get("button[class='manual-button']", {
                timeout: 30000,
              }).click();
            } else {
              cy.log("Printing failed");
              cy.log('Sorry something went wrong, please try again.')
              cy.get(
                "[class='close-container ng-star-inserted']:visible"
              ).click();
            }
          });       
      } else if (
        data.Name.includes("poly-mailer") || data.Name.includes("Poly + PKG Slip")
      ) {
        cy.log("Polymailer label");
        cy.get("h2[class='headline center']", { timeout: 30000 }).should(
          "have.text",
          "Print Complete"
        );
        cy.get("div[class='scan-container scanned-gov-id']").should(
          "include.text",
          " Customer is eligible for a free poly mailer. "
        );
        cy.get("div[class='modal col col-12 col-m-10 col-l-8 col-xl-6']:visible").invoke("text").then((txt)=>{
          if (txt.includes("Print Complete")) {
            cy.get("h2[class='headline center']", { timeout: 300000 }).should(
              "have.text",
              "Print Complete"
            );
            cy.get("button[class='btn-scan-another']", {
              timeout: 30000,
            }).click();
            cy.get("button[class='manual-button']", {
              timeout: 30000,
            }).click();
          } else {
            cy.log('testing')
            cy.log("Printing failed");
            cy.log('Sorry something went wrong, please try again.')
            cy.get("[class='close-container ng-star-inserted']:visible").eq(0).click();
          }
        })
      } 
      else if (data.Name.includes("FCR")) {
        cy.get("span[class='frt-warning-title']", { timeout: 50000 }).should(
          "have.text",
          "This transaction cannot be completed in this application."
        );
        cy.get("a[class='fulfilment-portal-button ng-star-inserted']").should(
          "have.text",
          " GO to Returns Portal "
        );
        cy.get("a[class='fulfilment-portal-button ng-star-inserted']")
          .should("have.attr", "href")
          .and("include", "purpleid-stage");
        cy.get("[class='close-container ng-star-inserted']:visible").click();
      } else if (
        data.Name.includes("Pack&Return") ||
        data.Name.includes("Pack & return - Simple Label")
      ) {
        cy.log("Pack & Returns");
        cy.get("span[class='frt-warning-title']", { timeout: 50000 }).should(
          "have.text",
          "This transaction cannot be completed in this application."
        );
        cy.get("a[class='fulfilment-portal-button ng-star-inserted']").should(
          "have.text",
          " GO to Returns Portal "
        );
        cy.get("a[class='fulfilment-portal-button ng-star-inserted']")
          .should("have.attr", "href")
          .and("include", "purpleid-stage");
        cy.get("[class='close-container ng-star-inserted']:visible").click();
      }
    });
  });
});

//----------------------------------------------RSCS Testing----------------------------------------------------


