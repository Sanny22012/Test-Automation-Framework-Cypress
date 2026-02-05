import RTShip_E2E from '../../fixtures/rtship/jsons/RTShip_E2E.json'

import "cypress-localstorage-commands"


export default class RPPS_DriverScript {

  rppsDriver(app, todaysDate) {
    var jsonfile;
    let token;
    var oneD_barcode;
    var trknum;

    beforeEach(() => {
      cy.BearerToken_L3().then((response) => {
        token = response.body.access_token
      })
    })
    jsonfile = RTShip_E2E

    //iterate through jsonfile testcases
    for (let tc of jsonfile.testcases) {

      it(tc.testname, () => {
        cy.fixture("/rtship/Intl_data/" + tc.jsonname).then((data) => {

          data.headerDetails.requestDateTime = todaysDate + "T10:48:05.825+00:00";
          cy.createAPIShipment_Webservices(tc.testcaseid).then(() => {
            cy.log('created')
            cy.wait(2000);
          })
          cy.readFile("cypress/fixtures/rtship/barcodes.json").then((val) => {
            oneD_barcode = val.one_barcode;
            trknum = val.tracking;
            data.barcodeDetails.barcode = oneD_barcode;
            cy.log(oneD_barcode);
            //  cy.log(JSON.stringify(data));
            cy.wait(3000);

            cy.RPPS_ShipmentSummariesCall(token, data).then((sum_res) => {
              if (sum_res.status === 200) {
                cy.log('Response Status:', sum_res.status);
                cy.log('Response Body:', JSON.stringify(sum_res.body));
                
                cy.RPPS_premeteredopenshipments(token, todaysDate, trknum, oneD_barcode).then((response) => {
                  var res_code = response.status
                  if (res_code == 200) {
                    cy.log(JSON.stringify(response.body));
                    var barcode = response.body.output.premeteredOpenShipment.barcode
                    var trk_no = response.body.output.premeteredOpenShipment.trackingNumber
                    var loc = response.body.output.premeteredOpenShipment.locationId

                    cy.RPPS_Checkout(todaysDate, loc, trk_no, token, barcode).then((res) => {
                      var res_code = res.status
                      cy.log(res_code)
                      cy.log(JSON.stringify(res.body));
                      var line_item = res.body.output.premeteredCheckout.transactionDetails[0].lineItemSuccess
                      cy.wrap(res.body.output.premeteredCheckout.transactionDetails[0].lineItemSuccess).should('eq', true);
                      cy.log(line_item)
                    })
                  } else if (res_code == 400) {
                    cy.log("OpenPremetered Failed")
                    cy.log('Response Status:', response.status);
                    cy.log('Response Body:', JSON.stringify(response.body));                   
                  }
                  else {
                    cy.log('Response Status:', response.status);
                    cy.log(JSON.stringify(response.body));
                  }

                })
              }
               else {
                cy.log("summaries call failed")
                cy.log('Bad Request Error Details:');
                cy.log('Response Status:', sum_res.status);
                cy.log('Response Body:', JSON.stringify(sum_res.body));
              }

            })

          })
        })

      })
    }


  }

}