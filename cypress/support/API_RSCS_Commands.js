var token;
Cypress.Commands.add("BearerToken_L3", () => {
    
    cy.readFile("cypress/resources/API_Config_File.json").then((val) => {
        cy.request({
            method: "POST",
            url: val.L3_TAZ_Token
        })
    })
})
Cypress.Commands.add("RSCS_OpenShipmentRequest", (token, data) => {
    cy.readFile("cypress/resources/API_Config_File.json").then((val) => {
        cy.request({
            method: "POST",
            url: val.RSCS_URL,
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
            },
            body: data,
            failOnStatusCode: false
        })
    })
})
Cypress.Commands.add("Negative Scenario",()=>{
     if(res_code==503){
        cy.log('Service unavailable')
        cy.log(JSON.stringify(response.body));
      }
      else if(res_code==401){
        cy.log('Unauthorized')
        cy.log(JSON.stringify(response.body));
      }
      else if(res_code==403){
        cy.log('Forbidden')
        cy.log(JSON.stringify(response.body));
      }
      else if(res_code==404){
        cy.log('Not Found')
        cy.log(JSON.stringify(response.body));
      }
      else{
        cy.log('Failed with response code : '+res_code)
        cy.log(JSON.stringify(response.body));
      }
})

Cypress.Commands.add("Status_200",(todaysDate,loc,trk_no,token)=>{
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
          requestDateTime: todaysDate+"T10:48:05.825+00:00",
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
            code: loc,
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
            code: loc,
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
          paymentRefId: +trk_no+"1182"+trk_no,
        },
      },
    },
    failOnStatusCode: false
  }).then((response) => {
    //cy.log(JSON.stringify(response.body));
   // expect(response.status).to.eq(200);
    var res_code = response.status
if(res_code=200){
  return response.body.output.shipmentCheckout.transactionDetails[0]
  .masterTrackingId.barcode;
}
    else{
      cy.log(JSON.stringify(response.body));
    }  
  });
})
