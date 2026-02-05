
import RTShip_E2E from '../../fixtures/rtship/jsons/RTShip_E2E.json'

import "cypress-localstorage-commands"


export default class RSCS_DriverScript{

    rscsDriver(app, todaysDate){
        var jsonfile;
        let token;
        beforeEach(() => {
            cy.BearerToken_L3().then((response) => {
              token = response.body.access_token
            })           
          })
          jsonfile = RTShip_E2E

          //iterate through jsonfile testcases

          for (let tc of jsonfile.testcases) {    
            it(tc.testname, () => {
              cy.fixture("/rtship/Intl_data/"+tc.jsonname).then((data) => {
             data.createOpenShipmentRequest.headerDetails.requestDateTime = todaysDate+"T10:48:05.825+00:00";
           //data.createOpenShipmentRequest.locationDetails.transactionLocationInfo.code="ERIK"
                  
                  cy.RSCS_OpenShipmentRequest(token,data).then((response) => {
                  
                    var res_code = response.status
                    cy.log(res_code)
                    if(res_code==200){
                      cy.log(JSON.stringify(response.body));
                      var loc = response.body.output.openShipment.locationId;
                      var trk_no = response.body.output.openShipment.referenceId;
                      var acc_type=response.body.output.openShipment.paymentDetails.paymentType
                      var pkg_count=response.body.output.openShipment.packageCount
                      var countryCode=response.body.output.openShipment.recipient.address.countryCode
                      var stateName=response.body.output.openShipment.recipient.address.city
                      cy.log("Tracking Number : "+trk_no,"Package Count : "+pkg_count);                
                      if(acc_type=='ACCOUNT'){
                      cy.log('Account flow')
                      cy.Status_200(todaysDate,loc,trk_no,token).then((barcode)=>{
                          cy.log(barcode)
                      cy.writeFile('cypress/output/'+app+'_'+todaysDate+'.csv',"Tc No: " + tc.jsonname + ","+ loc + ","+ countryCode + ","+stateName +","+ acc_type + "," + pkg_count + "," + trk_no + "," +"'"+ barcode + '\r\n', { flag: 'a+' })
                      })
                      
                      }
                      else{
                          cy.log('Non_Account flow')
                          cy.Status_200(todaysDate,loc,trk_no,token).then((barcode)=>{
                              cy.log(barcode)
                          cy.writeFile('cypress/output/'+app+'_'+todaysDate+'.csv',"Tc No: " + tc.jsonname + ","+ loc + ","+ countryCode + ","+stateName +","+ acc_type + "," + pkg_count + "," + trk_no + ","+"'" + barcode + '\r\n', { flag: 'a+' })
                          })
                      }
                      
                    }              
                });
              });
            });
          }


    }
}