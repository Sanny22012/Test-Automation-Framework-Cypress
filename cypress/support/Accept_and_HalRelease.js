Cypress.Commands.add('Back_2_Dashboard', () => {

})
Cypress.Commands.add('checkStatusTwoHundred', (xmlname) => {
  cy.readFile('cypress/resources/' + xmlname).then(val => {
    cy.log("req is " + xmlname)
 
    
      cy.request({
        method: 'POST',
        url: 'http://sje00305.ute.fedex.com:7211/servicesWebApp/lssiXmlServices',
        headers: {
          'Content-Type': 'text/xml'          
        },
        body: val
      }).then(response => {
        expect(response.status).to.eq(200) 
        var parser = new DOMParser();
        var doc = parser.parseFromString(response.body, 'text/xml');
        cy.log(doc)   
        cy.log(response.body) 
      }); 
  });
})
Cypress.Commands.add('addTrackingno_Ground', () => {
  cy.get('a.EnterTrackingLink').click()
  cy.fixture('/rtship/barcodes.json').then(function (barcodes) {
    //cy.fixture('/rtship/barcodes.json').then(function (barcodes) {

    cy.get('edl-input#scanAirbill input:visible',{timeout:3000}).type(barcodes.one_barcode,{delay:200})
    cy.get('edl-input#scanAirbill input:visible').type('{enter}')
  })
  cy.wait(2000)
  cy.get('body').then($body => {
    if ($body.find("button.confirm-btn:visible").length > 0) {
      cy.get('button[class=confirm-btn]').then($header => {
        if ($header.is(':visible')) {
          cy.get('div.container-layout').find('h3 div').then((el) => {
            const text = el.text()
            cy.log(text)
            cy.get('button.confirm-btn:visible').click({ force: true })
            cy.get('button.record-btn').click({ force: true })
          })
        }
      })

      if ($body.find("button.confirm-btn:visible").length > 0) {
        cy.get('button[class=confirm-btn]').then($header => {
          if ($header.is(':visible')) {
            cy.get('div.container-layout').find('h3 div').then((el) => {
              const text = el.text()
              cy.log(text)
              cy.get('button.confirm-btn:visible').click({ force: true })
              cy.get('button.record-btn').click({ force: true })
            })
          }
        })
        cy.get('edl-icon[icon="close"]:visible').eq(1).click()

      }
      cy.get('edl-icon[icon="close"]:visible').eq(0).click()
    }

  })

})
Cypress.Commands.add('addTrackingno_Api', () => {
  cy.get('a.EnterTrackingLink').click()
  cy.fixture('/barcodes.json').then(function (barcodes) {

    cy.get('edl-input#scanAirbill input:visible',{timeout:3000}).type(barcodes.one_barcode,{delay:200})
    cy.get('edl-input#scanAirbill input:visible').type('{enter}')
  })
  cy.wait(2000)
  // cy.get('body').then($body => {
  //   if ($body.find("button.confirm-btn:visible").length > 0) {
  //     cy.get('button[class=confirm-btn]').then($header => {
  //       if ($header.is(':visible')) {
  //         cy.get('div.container-layout').find('h3 div').then((el) => {
  //           const text = el.text()
  //           cy.log(text)
  //           cy.get('button.confirm-btn:visible').click({ force: true })
  //           cy.get('button.record-btn').click({ force: true })
  //         })
  //       }
  //     })

  //     if ($body.find("button.confirm-btn:visible").length > 0) {
  //       cy.get('button[class=confirm-btn]').then($header => {
  //         if ($header.is(':visible')) {
  //           cy.get('div.container-layout').find('h3 div').then((el) => {
  //             const text = el.text()
  //             cy.log(text)
  //             cy.get('button.confirm-btn:visible').click({ force: true })
  //             cy.get('button.record-btn').click({ force: true })
  //           })
  //         }
  //       })
  //       cy.get('edl-icon[icon="close"]:visible').eq(1).click()

  //     }
  //     cy.get('edl-icon[icon="close"]:visible').eq(0).click()
  //   }

  // })
})

Cypress.Commands.add('Accept_Express_Shipment', () => {
  cy.log('Accept-Premetered Flow')
  cy.createAPIShipment_chk('DOMEXP_Fedex2D.xml').then(function () {
    cy.log('Generated DomExp Barcode')
    cy.gotoAcceptPremetered()
  })
  cy.addTrackingno_Api()
  cy.log('Tracking number added')
  cy.get("edl-table-column button[class='close-btn']").click()
  cy.wait(3000)
  cy.get("div[class='main-area'] button").should('be.enabled').then(() => {
    cy.get("edl-dropdown-item div", { timeout: 2000 }).contains('Refused Inspection ', { matchCase: false }).click({ force: true })
  })
  cy.get("div[class='main-area'] button").click().then(() => {
    cy.wait(3000);
    cy.get("div[class='payment-success ng-star-inserted']", { timeout: 20000 }).should('have.text', ' Transaction Successful ')
  })
cy.get('h2[class="title-header"]').eq(0).should('have.text', ' Label Printer Error')
      cy.wait(3000)
      //cy.get('edl-icon[class="cross-icon cross-icon-align"]').eq(1).click()
      cy.get('div button.close').should('have.text', 'Continue').click({force:true})//--naini
  //cy.wait(14000)
  cy.get('edl-radio-button[value="INVOICE_EIGHT_BY_ELEVEN"]').click()//--naini
    cy.get('div.fsl-button-div button').contains(' NO RECEIPT ').click({force:true});//--naini
/* cy.get("div[class='button-div'] button", { timeout: 20000 }).contains(' NO RECEIPT ').click().then(() => {
    cy.get("[class='message-content']", { timeout: 4000 }).should('have.text', 'Label(s) successfully printed.')
  })*/
  //cy.wait(14000)
  // cy.get("div[class='button-div'] button", { timeout: 20000 }).contains(' NO RECEIPT ').click().then(() => {
  //   cy.get("[class='message-content']", { timeout: 4000 }).should('have.text', 'Label(s) successfully printed.')
  // })
  cy.click_shipmentLog()
  cy.fixture('/barcodes.json').then(function (barcodes) {
    cy.log('Accepted tacking no should be present in Inventory Log ', barcodes.tracking)
    cy.enter_trackingsearch(barcodes.tracking).then(() => {
      // cy.get("edl-table-column[class='column-vcenter col-title']").should('include.text', 'Express')
      // cy.get("edl-table-column[class='column-vcenter col-title']").should('include.text', barcodes.tracking)
    cy.get('edl-table-column[heading="trackingNumber"]').should('include.text', barcodes.tracking)
    })
    cy.wait(3000)
    cy.goTo_DashBoard()
    // cy.get("button[routerlink='/dashboard']").click({ force: true }).then(() => {
    //   cy.get("h1[class='dashboard-greeting ng-star-inserted']:visible", { timeout: 10000 }).should('include.text', 'Jayakumar!')
    // })

  })
})
//===========================================================
Cypress.Commands.add('Billable_Stamp', () => {
  cy.log('Accept-Premetered Flow');
  cy.xpath("//button[text()='Accept Pre-Metered']").click({ force: true });
  cy.xpath("//a[@class='EnterTrackingLink']").click({ force: true });
  cy.request({
    method: 'POST',
    url: 'http://sepqtetools.ute.fedex.com:8080/barcode/cgi-bin/barcode.pl',
    form: true,
    body: {
      formcode: '0663',
      count: '10',
    },
  }).then((response) => {
    const match = response.body.match(/\d{12,34}/);
    const firstTrackingId = match ? match[0] : '';

    if (!firstTrackingId) {
      throw new Error('Failed to extract tracking ID from response.');
    }
    cy.log(`Generated tracking ID: ${firstTrackingId}`);
    cy.xpath("//edl-input[1]//div[1]//div[1]//input[1]").should('be.visible').clear()
      .type(`b${firstTrackingId}0663d{enter}`,{ force: true });
    cy.xpath("//a[text()='CONTINUE']").click();
    cy.select_Recipientinfo('BS_01.json') 
    // cy.verify_Address_Popup('BS_01.json')
    // cy.verify_Address_Popup_Shipper('BS_01.json')
    //cy.xpath("//span[normalize-space()='CONTINUE TO PACKAGING']").click()
    //cy.get('div.proceed>button.continue-btn').click()
    cy.wait(2000)
    //cy.select_Packaging('BS_01.json') 
    //===============================
    cy.fixture('rtship/jsons/BS_01.json').then(function (data)  {
if (data.sposRequest.shipmentrequest[0].packaging) {
            var packageinfo = data.sposRequest.shipmentrequest[0].packaging;
            if (packageinfo.type != "YOUR") {
                // cy.get('div.radio-label span').contains('FedEx Express Packaging').click()
                cy.select_exppackedby(packageinfo.subtype)
                cy.get('div.package-title').eq(0).invoke('text').then((txt) => {
                    expect(txt).to.equal(' FedEx Express Packaging ')
                })
                cy.get('div.packagesub-title').invoke('text').then((txt) => {
                    expect(txt).to.equal(' ' + packageinfo.subtype + ' ')
                })
            } else {
                cy.wait(5000)
                //cy.get(':nth-child(2) > .ng-star-inserted > .undefined > .radio-button-layout > .radio-container > .inner-circle').click().then(function ()
                //cy.get(':nth-child(2) div.ng-star-inserted label.radio-button-layout div.inner-circle').click().then(function () {
                cy.get('div.ng-star-inserted div.ng-star-inserted label.radio-button-layout div.radio-container div.inner-circle').eq(1).click({ force: true }).then(function () {
                    cy.select_exppackedby(packageinfo.subtype)

                })

                // cy.get('div.package-title').invoke('text').then((txt) => {
                //     expect(txt).to.equal(' Other Packaging ')
                // })

                cy.get('div.packagesub-title').invoke('text').then((txt) => {
                    expect(txt).to.equal(' ' + packageinfo.subtype + ' ')
                })



                cy.scrollTo('center')
                cy.get('.dimension-input input').eq(0).clear().type(packageinfo.dim.length)
                cy.get('.dimension-input input').eq(1).clear().type(packageinfo.dim.width)
                cy.get('.dimension-input input').eq(2).clear().type(packageinfo.dim.height)

                //add special services

                // if (data.sposRequest.shipmentrequest[0].hasOwnProperty('specialServices')) {
                //     if (data.sposRequest.shipmentrequest[0].specialServices.hasOwnProperty('dryIce')) {
                //         var specialser = data.sposRequest.shipmentrequest[0].specialServices
                //         cy.get('.add-dry-ice').click()
                //         cy.get('input#dryIceWeight').clear().type(specialser.dryIce.dryIceWt)
                //     }
                // } else { cy.log("Dry Ice is not there") }
            }

            cy.scrollTo('center')
            cy.get('.packageDetails-label').contains(' WEIGHT ').parent().find('input').clear().type(packageinfo.wt)
            cy.get('.packageDetails-label').contains(' DECLARED VALUE ').parent().find('input').clear().type(packageinfo.declVal)
            //Commodity_Sanny
            // const declVal = packageinfo.declVal;
            // cy.get('.packageDetails-label').contains('DECLARED VALUE').parent().find('input').clear().type(declVal);
            // if (declVal > 1000) {
            //     cy.xpath("//input[@placeholder='Select or type commodity type']")
            //         .clear()
            //         .type('N/A, not listed{enter}');
            // }

            // cy.get('input#customValue').clear().type(packageinfo.custVal)
            // if (packageinfo.hasOwnProperty('custVal')) {
            //     cy.get('input#customValue').clear().type(packageinfo.custVal)
            //     if (packageinfo.custVal >= 2501) {
            //         var eeiInfo = data.sposRequest.shipmentrequest[0].electronicExportInformation.eeiInformation;
            //         if (eeiInfo == "Y") {
            //             cy.wait(2000)
            //             cy.get("button.btn-shipper-has-info").eq(2).click({ force: true })

            //         } else {
            //             cy.get("span.ng-star-inserted").contains("NO, Shipper Needs EEI Info").click({ force: true })
            //             cy.get('button.btn-cancel-shipment').contains(" CANCEL SHIPMENT ").click({ force: true })
            //         }
            //     }
            // }
            // cy.wait(1000)
            // //let rtship = new RTShipDriver();
            // //var pack = rtship.returnUItext(packageinfo.PAA)
            // cy.get('edl-dropdown-item div').contains(packageinfo.paa, { matchCase: false }).click({ force: true })
            // cy.wait(1000)
            // if (packageinfo.paa === 'Packed by FedEx, Damage Known' || packageinfo.paa === 'Packed by FedEx') {
            //     cy.get('div.packAndShip-container').invoke('text').then((txt) => {
            //         if (txt.includes(' Pack & Ship Items ')) {
            //             cy.get("div[class='packAndShipLabel']:visible").should('have.text', ' Pack & Ship Items ')
            //             if (data.sposRequest.shipmentrequest[0].hasOwnProperty('packShipItems')) {
            //                 cy.get('div.addItems').click().then(() => {
            //                     var paymentinfo = data.sposRequest.payment[0];
            //                     if (paymentinfo.type == "ACCOUNT" && paymentinfo.payor == "SHIPPER") {
            //                         var purchaserName = data.sposRequest.shipmentrequest[0].packShipItems[0].purchaserName
            //                         cy.get('input[placeholder="Enter Purchaser Name / Employee ID"]').type(purchaserName)
            //                         cy.get('span.continue-button-text').click()
            //                         cy.add_PNSitems(jsonname)
            //                     }
            //                     else if (paymentinfo.type == "NON_ACCOUNT") {
            //                         cy.add_PNSitems(jsonname)
            //                     }


            //                 })
            //             } else {
            //                 cy.get("label > input[type='checkbox']").click({ force: true })
            //             }
            //         }


            //     })
            // }


            // if (data.sposRequest.shipmentrequest[0].hasOwnProperty('specialServices')) {
            //     if (data.sposRequest.shipmentrequest[0].specialServices.hasOwnProperty('lithiumBattery')) {
            //         var specialser = data.sposRequest.shipmentrequest[0].specialServices
            //         cy.get('body').then(($body) => {
            //             if ($body.find('button.add-lithium-battery:visible').length > 0) {
            //                 var count = specialser.lithiumBattery.lithiumBatteryType.length;
            //                 cy.log(count + " batterytypes are adding")
            //                 cy.get('.add-lithium-battery').click()
            //                 for (var i = 0; i < count; i++) {
            //                     cy.get('.battery-description span').contains(specialser.lithiumBattery.lithiumBatteryType[i].trim()).click()
            //                 }

            //             }
            //         })
            //     }
            // } else { cy.log("lithium battery is not there") }

            cy.get('div.proceed>button').click({ force: true })
            // cy.get('div.proceed>button').click()
        }
    })
    //==============================
    //cy.select_Deliveryservice('BS_01.json')  
     cy.get('edl-step[id="step-three"] h2.title').should('exist').then(($title) => {
       
        cy.xpath("(//edl-radio-button[contains(@class,'ng-valid')]//div[@class='inner-circle'])[1]")
         .click({ force: true });  
      });
    cy.get('button[class=\'continue-btn\'] span').click({ force: true });
    cy.get('.stamp-btn.ng-star-inserted').click({ force: true });
    // Y.spec.js

// describe('Test using select_Recipientinfo', () => {
//     it('Should select recipient info from json', () => {
//         cy.select_Recipientinfo('BS_01.json') 
//     })
// })

    // cy.gotoAcceptPremetered();
    // cy.addTrackingno_Api();
    // cy.log('Tracking number added');

    //cy.get("edl-table-column button.close-btn").click();
    cy.wait(3000);

    cy.get("div.main-area button")
      .should('be.enabled')
      .then(() => {
        cy.get("edl-dropdown-item div", { timeout: 2000 })
          .contains('Refused Inspection', { matchCase: false })
          .click({ force: true });
      });

    cy.get("div.main-area button")
      .click()
      .then(() => {
        cy.wait(3000);
        cy.get("div.payment-success.ng-star-inserted", { timeout: 20000 }).should(
          'have.text',
          ' Transaction Successful '
        );
      });

    cy.get('h2.title-header').eq(0).should('have.text', ' Label Printer Error');
    cy.wait(3000);

    cy.get('div button.close').should('have.text', 'Continue').click({ force: true });
    cy.get('edl-radio-button[value="INVOICE_EIGHT_BY_ELEVEN"]').click();
    cy.get('div.fsl-button-div button').contains(' NO RECEIPT ').click({ force: true });

    cy.click_shipmentLog();

    // Use the tracking number in your inventory log check
    cy.log('Accepted tracking no should be present in Inventory Log', firstTrackingId);
    cy.enter_trackingsearch(firstTrackingId).then(() => {
      cy.get('edl-table-column[heading="trackingNumber"]').should('include.text', firstTrackingId);
    });

    cy.wait(3000);
    cy.goTo_DashBoard();
  });
});
//===========================================================

Cypress.Commands.add('Accept_Ground_Shipment', () => {
  cy.log('Reached Premeter method')
  cy.createAPIShipment_Ground('Dom_GND_ASR.xml').then(function () {
    cy.log('In accept premetered flow for api')
    cy.gotoAcceptPremetered()
  })
  cy.addTrackingno_Ground()
  cy.log('Ground Tracking number added')
  cy.get("edl-table-column button[class='close-btn']").click()
  cy.wait(3000)
  cy.get("div[class='main-area'] button").should('be.enabled').then(() => {
    cy.get("edl-dropdown-item div", { timeout: 2000 }).contains('Inspected by FedEx ', { matchCase: false }).click({ force: true })
  })
  cy.get("div[class='main-area'] button").click().then(() => {
    cy.get("div[class='payment-success ng-star-inserted']", { timeout: 14000 }).should('have.text', ' Transaction Successful ')
  })

  //cy.wait(14000)
  cy.get("div[class='button-div'] button", { timeout: 20000 }).contains(' NO RECEIPT ').click().then(() => {
    //cy.get("[class='message-content']", { timeout: 4000 }).should('have.text', 'Label(s) successfully printed.')
    cy.log('Clicked No Receipt')
  })
  cy.click_shipmentLog()
  cy.fixture('/rtship/barcodes.json').then(function (barcodes) {
    cy.log('Accepted tacking no should be present in Inventory Log', barcodes.tracking)
    cy.enter_trackingsearch(barcodes.tracking).then(() => {
      cy.get("edl-table-column[class='column-vcenter col-title']").should('include.text','Ground')
      cy.get("edl-table-column[class='column-vcenter col-title']").should('include.text', barcodes.tracking)

    })
    cy.wait(3000)
    cy.goTo_DashBoard()
  })
})
Cypress.Commands.add('goTo_DashBoard', () => {
  cy.get("button[routerlink='/dashboard']").click({ force: true }).then(() => {
    cy.get("h1[class='dashboard-greeting ng-star-inserted']").should('include.text', 'Sanny!')
  })

})
Cypress.Commands.add('Invalid_Duplicate_Validation', () => {
  cy.hal_Dashboard_Validation()
  cy.HalEntry_Flow_Error_Validation()
  cy.HalEntry_Flow()
})
Cypress.Commands.add('Edit_Flow_addRemove_Pkg', () => {
  cy.hal_Dashboard_Validation()
  cy.HalEntry_Flow()
  cy.Edit_HalEntry_Validation()
  cy.RemovePackage_HalEntry()
  cy.wait(2000)
  cy.get("[icon='chevron-thick-left'] svg:visible").click({force:true})
})
Cypress.Commands.add('Error_Validation_HalEntry', () => {
  cy.hal_Dashboard_Validation()
  cy.HalEntry_Flow_Error_Validation()
  cy.get("[class='dashboard-card-items']")
  .contains('HAL Entry')
  .click({ force: true }).then(() => {
    cy.get("h2[class='header__title ng-star-inserted']").should('have.text', 'Enter HAL Packages')
    cy.get("[class='button-content-section ng-star-inserted'] button").should('be.disabled')
    cy.get("a[class='EnterTrackingLink']").click()  
    //cy.get("button[class='BtnSize'] span").should('be.disabled')                   
  })  
  cy.get("[class='package-count ng-star-inserted']").scrollIntoView()
    cy.get("[formcontrolname='trackingNumber'] input").clear().type('1002294301370003801700795990787290',{delay:100})
    cy.get("[class='package-count ng-star-inserted']").scrollIntoView()
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')
    cy.wait(2000)    
    cy.get("[class='message-content']",{timeout:9000}).should('have.text','Barcode or Tracking number entered is not valid.')
    cy.get("[class='package-count ng-star-inserted']").scrollIntoView()
    cy.get("[formcontrolname='trackingNumber'] input").scrollIntoView().clear().type('795990787014',{delay:200})
    cy.get("[formcontrolname='trackingNumber'] input").scrollIntoView().type('{enter}')
    cy.wait(2000)    
    cy.get("[class='message-content']",{timeout:9000}).should('have.text','Duplicate tracking number or barcode.')
    cy.get("button[class='BtnSize']").should('be.enabled')
    cy.get("button[class='BtnSize']").contains(' CANCEL ').click()
    cy.wait(1000)
    cy.get("[icon='chevron-thick-left'] svg:visible").click({force:true})
    cy.goTo_DashBoard()
})
Cypress.Commands.add('HalEntry_E2E_Flow', () => {
  cy.hal_Dashboard_Validation()
  //-----> Error validation for ground tracking no (JTRK issue)
  cy.HalEntry_Flow_Error_Validation()
  //-----> addding the shipment to the HAL table
  cy.HalEntry_Flow()
  //----> updating self and Label name
  cy.Edit_HalEntry_Validation()
  //----> removing the package which is added on HAL Tabel
  cy.RemovePackage_HalEntry()
  cy.wait(2000)
  cy.get("[icon='chevron-thick-left'] svg:visible").click({force:true})
  //-----> addding the shipment to the HAL table
  cy.HalEntry_Flow()
  //----> after adding shipment to the table clicking Post Hal button to add in inventory log
  cy.POST_HalEntry() 
  //---> after posting Hal again adding the same trk no to verify duplicate check
  cy.hal_Dashboard_Validation()
  //----> back to hal dashoard to validate duplicate trk numbaer
  cy.HalEntry_Duplicate_TrackingNo()
})
Cypress.Commands.add('hal_Dashboard_Validation', () => {
  cy.get('div.flyout-menu-container edl-icon[icon="ship"]').click().then(() => {
    cy.get('edl-flyout-menu-item').contains('Package Hold & Release').click({ force: true })
    cy.wait(3000)
    
    cy.get("[class='dashboard-card-items']:visible").should(($db) => {
      expect($db).to.have.length(5)
      expect($db.eq(0)).to.contain('HAL Entry')
      expect($db.eq(1)).to.contain('Package Inventory')
      expect($db.eq(2)).to.contain('Package Release')
      expect($db.eq(3)).to.contain('Return')
      expect($db.eq(4)).to.contain('Daily Scan')            
    })
  })

})

Cypress.Commands.add('HalEntry_Flow', () => {
  cy.get("[class='dashboard-card-items']")
  .contains('HAL Entry')
  .click({ force: true }).then(() => {
    cy.get("h2[class='header__title ng-star-inserted']").should('have.text', 'Enter HAL Packages')
    cy.get("[class='button-content-section ng-star-inserted'] button").should('be.disabled')
    cy.get("a[class='EnterTrackingLink']").click()  
    //cy.get("button[class='BtnSize'] span").should('be.disabled')                   
  })  
  cy.fixture('barcodes.json').then(function (barcodes) {
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcodes.one_barcode,{delay:100})
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')
    cy.wait(2000)    
    cy.get("button[class='BtnSize'] span").click()
    cy.wait(2000)
    cy.get("button[class='BtnSize']").contains(' CANCEL ').click().then(() => {
      cy.get("[class='button-content-section ng-star-inserted'] button").should('be.enabled')
    })
  })
})

Cypress.Commands.add('HalEntry_Flow_Error_Validation', () => {
  cy.get("[class='dashboard-card-items']")
  .contains('HAL Entry')
  .click({ force: true }).then(() => {
    cy.get("h2[class='header__title ng-star-inserted']").should('have.text', 'Enter HAL Packages')
    cy.get("[class='button-content-section ng-star-inserted'] button").should('be.disabled')
    cy.get("a[class='EnterTrackingLink']").click()                
  })  
  cy.fixture('/rtship/barcodes.json').then(function (barcodes) {
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcodes.one_barcode,{delay:200})
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')
    cy.wait(2000)    
    cy.get("[class='message-content']",{timeout:9000}).should('have.text','Unable to find  barcode for the requested tracking number.')
    cy.get("button[class='BtnSize']").should('be.enabled')
    cy.get("button[class='BtnSize']").contains(' CANCEL ').click()
    cy.wait(1000)
    cy.get("[icon='chevron-thick-left'] svg:visible").click({force:true})
    
  })
})

Cypress.Commands.add('HalEntry_Duplicate_TrackingNo', () => {
  cy.get("[class='dashboard-card-items']")
  .contains('HAL Entry')
  .click({ force: true }).then(() => {
    cy.get("h2[class='header__title ng-star-inserted']").should('have.text', 'Enter HAL Packages')
    cy.get("[class='button-content-section ng-star-inserted'] button").should('be.disabled')
    cy.get("a[class='EnterTrackingLink']").click()                
  })  
  cy.fixture('barcodes.json').then(function (barcodes) {
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcodes.one_barcode,{delay:200})
    cy.wait(2000)
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')
    cy.wait(2000)    //Duplicate tracking number or barcode.
    cy.get("[class='message-content']",{timeout:9000}).should('have.text','Shipment is already in HOLD status.')
    cy.get("button[class='BtnSize']").should('be.enabled')
    cy.get("button[class='BtnSize']").contains(' CANCEL ').click()
    cy.wait(1000)
    cy.get("[icon='chevron-thick-left'] svg:visible").click({force:true})
    cy.goTo_DashBoard()
  })
})

Cypress.Commands.add('Edit_HalEntry_Validation', () => {
  cy.get("edl-icon[icon='chevron-down']").click({ force: true })
  cy.get("div[class='package-content ng-star-inserted']").find("div[class='visual-checkbox']:visible").click({ force: true }).then(() => {
    cy.get("div[class='menu-container']").contains(' ACTIONS ').click().then(() => {
      cy.get("[class='style-menu itemListPadding']:visible").invoke('text').then((txt) => {
        cy.log(txt)
        cy.get("[class='style-menu itemListPadding']:visible").contains('Edit Shelf').click({force:true}).then(()=>{
          cy.get("div[class='input-wrapper'] input:visible").clear().type('Fri',{delay:200})
          cy.get("[class='icon-align'] button").contains(' SAVE ').click()
          cy.log('Shelf name changed')
          cy.get("[class='message-content']",{timeout:4000}).should('have.text', 'Shelf updated.')            //('Shelf updated.')
        })
        cy.get("div[class='menu-container']").contains(' ACTIONS ').click({timeout:3000})
        cy.get("[class='style-menu itemListPadding']:visible").contains('Edit HAL Label').click({force:true}).then(()=>{
          cy.get("div[class='input-wrapper'] input:visible").clear().type('Last',{delay:200})
          cy.get("[class='icon-align'] button:visible").contains(' SAVE ').click()
          cy.log('Label name changed')
          cy.wait(3000)
          cy.get("[class='message-content']",{timeout:4000}).should('have.text', 'Label updated.')         //('Label updated.)
          cy.wait(2000)
        })
        
      })
    })
  })

})

Cypress.Commands.add('RemovePackage_HalEntry', () => { 

  cy.log('Remove Package from Hal Entry Tabel')
  //cy.get("edl-icon[icon='chevron-down']").click({ force: true })
  // cy.get("div[class='package-content ng-star-inserted']").find("div[class='visual-checkbox']:visible").click({ force: true }).then(() => {
    
  // })
  cy.get("div[class='menu-container']").contains(' ACTIONS ').click().then(() => {
    cy.get("[class='style-menu itemListPadding']:visible").contains('Remove Package').click({force:true}).then(()=>{        
      cy.get("[class='remove-button'] ").contains(' YES, REMOVE ').click()
      cy.log('Package Removed from the Tabel')
      cy.get("[class='message-content']",{timeout:6000}).should('have.text', '1 package removed.')
    })
  })
})

Cypress.Commands.add('POST_HalEntry', () => {
  cy.get("[role='columnheader']").find('edl-checkbox Label input[type="checkbox"]:visible').uncheck({ force: true }).then(() => {
    cy.get("[class='button-content-section ng-star-inserted'] button").should('be.enabled').then(() => {
      cy.log('Click POST HAL')
      cy.get("[class='button-content-section ng-star-inserted'] button").click({ force: true })
    })
    cy.get("button[class='btn-size']:visible").contains(' PRINT LABEL(S) ').click() 
    cy.get("[class='message-content']",{timeout:10000}).should('have.text', '1 package successfully posted to HAL Inventory. Label(s) sent to printer.')
    //cy.get("button[class='btn-size']:visible").contains(' No Label(s) ').click()
  })
})

//------------------------------------------DAILY SCAN FLOW---------------------------------------------------

Cypress.Commands.add('daily_Scan_Flow', () => {
  cy.get('div.flyout-menu-container edl-icon[icon="ship"]').click().then(() => {
    cy.get('edl-flyout-menu-item').contains('Package Hold & Release').click({ force: true })
    cy.wait(3000)
    
    cy.get("[class='dashboard-card-items']:visible").should(($db) => {
      expect($db).to.have.length(5)
      expect($db.eq(0)).to.contain('HAL Entry')
      expect($db.eq(1)).to.contain('Package Inventory')
      expect($db.eq(2)).to.contain('Package Release')
      expect($db.eq(3)).to.contain('Return')
      expect($db.eq(4)).to.contain('Daily Scan')            
    })
  })
  cy.dailyScan_EnterTRK_No()
  //cy.daily_Scan_Edit_Flow()
  cy.completeScan_DailyFlow()

})
Cypress.Commands.add('dailyScan_EnterTRK_No', () => {
  cy.get("[class='dashboard-card-items']")
  .contains('Daily Scan')
  .click({ force: true }).then(() => {
    cy.get("h2[class='header__title ng-star-inserted']").should('have.text', 'Daily Scan')
   // cy.get("[class='button-content-section']").should('be.disabled')
    cy.get("div[class='link-add-package']").click()  
    //cy.get("button[class='BtnSize'] span").should('be.disabled')                   
  })  
  cy.fixture('barcodes.json').then(function (barcodes) {
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcodes.one_barcode,{delay:100})
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')
    // cy.wait(2000)    
    // cy.get("button[class='BtnSize'] span").click()
    cy.wait(2000)
    cy.get("button[class='close-btn']").contains('close',{matchCase:false}).click().then(() => {
      cy.get("[class='button-content-section'] button").should('be.enabled')
    })
  })
})

Cypress.Commands.add('daily_Scan_Edit_Flow', () => {
  var selfname='Fri'
cy.get("div[class='visual-checkbox']").eq(1).click({force:true})
cy.wait(2000)
cy.get("div[class='package-count-title bulk-tray']")
        .should('include.text',' 1 Package Selected ')
        .and('include.text',' CANCEL ')
        .and('include.text',' Edit Shelf ')
        .and('include.text',' Remove ')
  cy.get("button[class='btn-complete-scan edit-shelf btn-cancel hide-release']").contains(' Edit Shelf ').click().then(()=>{
    cy.get("div[class='input-wrapper'] input").clear({force:true}).type(selfname,{delay:200})
    cy.get("button[class='btn-size']").contains('save',{matchCase:false}).click()
    cy.get("edl-table-column[class='list-view-shelf column-vcenter list-view-shelf-text ng-star-inserted']").should('include.text',selfname)
  })
})

Cypress.Commands.add('dailyScan_RemovePackage', () => {
  cy.get("div[class='visual-checkbox']").eq(1).click({force:true})
  cy.wait(2000)
  cy.get("div[class='package-count-title bulk-tray']")
          .should('include.text',' 1 Package Selected ')
          .and('include.text',' CANCEL ')
          .and('include.text',' Edit Shelf ')
          .and('include.text',' Remove ')
    cy.get("button[class='btn-complete-scan hide-release']").contains('Remove',{matchCase:false}).click()
})


Cypress.Commands.add('completeScan_DailyFlow', () => {
  cy.get("[class='button-content-section'] button").click().then(()=>{

    cy.get("[class='message-content']",{timeout:20000}).should('include.text','package completed for Daily Scan.')
    //cy.get("[class='message-content']",{timeout:10000}).should('have.text','Labels successfully printed.')

  })
})

Cypress.Commands.add('addMultiple_shipment_DailyScan', () => {
  cy.get('div.flyout-menu-container edl-icon[icon="ship"]').click().then(() => {
    cy.get('edl-flyout-menu-item').contains('Package Hold & Release').click({ force: true })
    cy.wait(3000)
    
    cy.get("[class='dashboard-card-items']:visible").should(($db) => {
      expect($db).to.have.length(5)
      expect($db.eq(0)).to.contain('HAL Entry')
      expect($db.eq(1)).to.contain('Package Inventory')
      expect($db.eq(2)).to.contain('Package Release')
      expect($db.eq(3)).to.contain('Return')
      expect($db.eq(4)).to.contain('Daily Scan')            
    })
    cy.get("[class='dashboard-card-items']")
      .contains('Daily Scan')
      .click({ force: true }).then(() => {
        cy.get("h2[class='header__title ng-star-inserted']").should('have.text', 'Daily Scan')        
      })     
  })
  cy.get("div[class='link-add-package']").click()
  cy.readFile('cypress/fixtures/dailyScanValidation.json').then(function (barcode) {
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcode[0].trackin_no,{delay:100})
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')    
    cy.wait(2000)    
    cy.get("button[class='close-btn']").contains('close', { matchCase: false }).click().then(() => {
      cy.get("[class='button-content-section'] button").should('be.enabled')
    })
    cy.daily_Scan_Edit_Flow()
    cy.get("div[class='link-add-package']").click()
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcode[1].one_barcode,{delay:100})
    //cy.get("[formcontrolname='trackingNumber'] input").clear().type(795990794005,{delay:100})

    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}') 
    //---missing data vill handle here
    cy.contains('Please add missing package details before completing scans.').then(($elemnt)=>{
      if($elemnt.length>0){
        cy.log('Adding missing details')
        cy.get("span[class='missing-data-warning-message']").should('include.text','Please add missing package details before completing scans.').then(()=>{
          cy.get("button[class='close-btn']").click()
          cy.get("div[class='menu-container']").eq(0).click().then(()=>{
            cy.get("edl-menu-item[class='action-menu-item ng-star-inserted']:visible").contains('Add Details').click({force:true})
          })
          cy.get("input[aria-label='Last Name']").clear().type('Lname',{delay:200})
          cy.wait(2000)
          //cy.get("span[class='add-btn-text']").should('be.enabled')
          cy.get("span[class='add-btn-text']").click({force:true})
        })
      }
    })    
    cy.wait(1000)
    cy.get("div[class='link-add-package']").click()
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcode[2].trackin_no,{delay:100})
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')  
    cy.wait(2000)
    cy.get("button[class='close-btn']").contains('close', { matchCase: false }).click().then(() => {
      cy.get("[class='button-content-section'] button").should('be.enabled')
    })
    cy.daily_Scan_Edit_Flow()
    cy.get("div[class='link-add-package']").click()
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcode[3].one_barcode,{delay:100})
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')  
    cy.wait(2000)
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcode[3].one_barcode,{delay:100})
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}') 
    cy.get("[class='message-content']").should('have.text','Shipment already added.') 
    cy.wait(2000)
    cy.get("button[class='close-button']").click()
    })
    cy.wait(2000)
    cy.get("button[class='close-btn']").contains('close',{matchCase:false}).click().then(() => {
      cy.get("[class='button-content-section'] button").should('be.enabled')
    })
    cy.dailyScan_RemovePackage()
    cy.wait(2000)  
      cy.get("[class='package-count ng-star-inserted']").invoke('text').then((text) => {      
      var packageCount = parseInt(text.trim().split(' ')[0]);
      cy.log(packageCount)  
      cy.get("[icon='actions']:visible").should(($db) => {
        expect($db).to.have.length(packageCount)                 
      })
    });
    cy.get("[class='button-content-section'] button").click().then(()=>{   
      cy.get("[class='message-content']",{timeout:15000}).should('have.text','Labels successfully printed.')  
    })
  })


Cypress.Commands.add('addTRK_Num_DailyScan', () => {
  cy.readFile('cypress/fixtures/barcodes.json').then(function (barcodes) {
    cy.get("[formcontrolname='trackingNumber'] input").clear().type(barcodes.tracking,{delay:100})
    cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')    
    cy.wait(2000)
    })
    cy.get('body').then($body => {
      if ($body.find("button.confirm-btn:visible").length > 0) {
        cy.get('button[class=confirm-btn]').then($header => {
          if ($header.is(':visible')) {
            cy.get('div.container-layout').find('h3 div').then((el) => {
              const text = el.text()
              cy.log(text)
              cy.get('button.confirm-btn:visible').click({ force: true })
              cy.get('button.record-btn').click({ force: true })
            })
          }
        })
  
        if ($body.find("button.confirm-btn:visible").length > 0) {
          cy.get('button[class=confirm-btn]').then($header => {
            if ($header.is(':visible')) {
              cy.get('div.container-layout').find('h3 div').then((el) => {
                const text = el.text()
                cy.log(text)
                cy.get('button.confirm-btn:visible').click({ force: true })
                cy.get('button.record-btn').click({ force: true })
              })
            }
          })
          cy.get('edl-icon[icon="close"]:visible').eq(1).click()
  
        }
        cy.get('edl-icon[icon="close"]:visible').eq(0).click()
      }
  
    })
  
})

//------------------------------------------Inventory Log-----------------------------------------------------------------------------
Cypress.Commands.add('inventoryLog_Validation', () => {
  // cy.wait(2000) 
  // cy.hal_Dashboard_Validation() 
  // cy.wait(2000) 
  // cy.HalEntry_Flow()                  ---- for demo commented these lines
  
  // cy.POST_HalEntry() 
  cy.get('div.flyout-menu-container edl-icon[icon="ship"]').click().then(() => {
    cy.get('edl-flyout-menu-item').contains('Package Hold & Release').click({ force: true })
    cy.wait(3000)

    cy.get("[class='dashboard-card-items']:visible").should(($db) => {
      expect($db).to.have.length(5)
      expect($db.eq(0)).to.contain('HAL Entry')
      expect($db.eq(1)).to.contain('Package Inventory')
      expect($db.eq(2)).to.contain('Package Release')
      expect($db.eq(3)).to.contain('Return')
      expect($db.eq(4)).to.contain('Daily Scan')            
    })
  })
  cy.get("edl-dashboard-card[class='dashboard-card-items']").contains('Package Inventory').click().then(() => {

    cy.get("[class='header__title ng-star-inserted']").should('have.text', 'Package Inventory')
    //cy.get("[class='inventory-search-input ng-pristine ng-valid ng-touched'] input").type()
    cy.get('div[role="table"] edl-table-row div[role="row"]:visible').eq(0).invoke('text').then((txt)=>{
      cy.log(txt)
      })
   
  })
  cy.wait(1000)
  
  cy.searchTrkNo_Extend_Date()
  // cy.InventoryLog_EditSelf()
  // cy.add_to_ReleaseTable_and_Remove()
})
Cypress.Commands.add('Validate_trkNo_EditShelf_then_AddToReleaseTable_Delete', () => {
  cy.get('div.flyout-menu-container edl-icon[icon="ship"]').click().then(() => {
    cy.get('edl-flyout-menu-item').contains('Package Hold & Release').click({ force: true })
    cy.wait(3000)

    cy.get("[class='dashboard-card-items']:visible").should(($db) => {
      expect($db).to.have.length(5)
      expect($db.eq(0)).to.contain('HAL Entry')
      expect($db.eq(1)).to.contain('Package Inventory')
      expect($db.eq(2)).to.contain('Package Release')
      expect($db.eq(3)).to.contain('Return')
      expect($db.eq(4)).to.contain('Daily Scan')            
    })
  })
  cy.get("edl-dashboard-card[class='dashboard-card-items']").contains('Package Inventory').click().then(() => {

    cy.get("[class='header__title ng-star-inserted']").should('have.text', 'Package Inventory')
    //cy.get("[class='inventory-search-input ng-pristine ng-valid ng-touched'] input").type()
    //cy.get("span[class='row-information__row']:visible").eq(1).invoke('text').as('text2')
    cy.get('div[role="table"] edl-table-row div[role="row"]:visible').eq(0).invoke('text').then((txt)=>{
    cy.log(txt)
    })   

    
  })
    cy.wait(2000)
  cy.InventoryLog_EditSelf()
  cy.add_to_ReleaseTable_and_Remove()
})
Cypress.Commands.add('add_to_ReleaseTable_and_Remove', () => {
  cy.get("div[class='ng-star-inserted']").eq(1).find("div[class='visual-checkbox']").click({ force: true }).then(() => {
    cy.get("button[class='btn-cancel hide-release ng-star-inserted']").should('be.enabled').click()
    cy.get("h2[class='header__title ng-star-inserted']").should('have.text', 'Package Release')
    cy.wait(2000)
    cy.get("label [class='visual-checkbox']:visible").eq(1).click().then(() => {
      cy.get("div[class='btn-action ng-star-inserted']").contains(' Remove ').click()
     // cy.get("[class='remove-modal-equal-sizing']", { timeout: 3000 }).contains(' YES, REMOVE ').click()
    })
    cy.get("div p[class='alerts__description ng-tns-c1-0']").should('have.text', '1 Package successfully removed.')
  })
})
Cypress.Commands.add('InventoryLog_EditSelf', () => {
  cy.get("div[class='ng-star-inserted']").eq(1).find("div[class='visual-checkbox']").click({ force: true }).then(() => {
  cy.get("button[class='btn-action ng-star-inserted']").click().then(()=>{
        cy.get("[class='menu-item-width ng-star-inserted']").contains('Edit Shelf').click({force:true})
        cy.get("[class='input-wrapper'] input[id='shelf']:visible").clear({force:true}).type("WED",{delay:300}).then(()=>{
          cy.get("button[class='btn-size']").contains('save',{matchCase:false}).click()
          cy.get("[class='message-content']",{timeout:4000}).should('include.text','1 Shelf successfully updated.')
            cy.wait(3000)
        })
   
   cy.get("[class='message-content']").should('include.text','Label(s) sent to printer')

  })
  
})
})


Cypress.Commands.add('searchTrkNo_Extend_Date', () => {
  cy.wait(2000)
  cy.fixture('barcodes.json').then(function (barcodes) {
  //cy.fixture('Exp_Grd_Mixed.json').then(function (barcodes) {
cy.get("[formcontrolname='searchField'] input").clear().type(barcodes.tracking,{delay:200})
cy.get("[formcontrolname='searchField'] input").type('{enter}')
cy.get("edl-table-column[class='column-vcenter hide-status']").eq(1).should('include.text','Hold')
  })
cy.get("[icon='actions']:visible").click({force:true}).then(()=>{

  cy.get("[class='action-menu-item ng-star-inserted']:visible").should(($db) => {
    expect($db).to.have.length(4)
    expect($db.eq(0)).to.contain('Release Package')
    expect($db.eq(1)).to.contain('Print HAL Label')
    expect($db.eq(2)).to.contain('Extend Expiration Date')
    expect($db.eq(3)).to.contain('Edit Shelf')
  })
  cy.get("[class='action-menu-item ng-star-inserted']:visible").contains('Extend Expiration Date').click({force:true})
  cy.wait(2000)
  cy.get("input[type='radio']").should('be.checked').then(()=>{
    cy.get("input[name='firstInitial']").type('R',{delay:300})
    cy.get("input[name='lastName']").type('Lastname',{delay:300}).then(()=>{
      cy.get("button[class='btn-size']:visible").should('be.enabled')
    })
    //cy.get("input[name='shelf']:visible").clear().type('Tue',{delay:300})
    cy.get("input[name='commentOption']").type('Extended the expiration Date',{delay:100})

    const date = new Date()
    const d = date.getDate()
    cy.get('[icon="calendar"]').click({ force: true })
    cy.get("table[aria-label='use arrow keys to navigate, and press enter to select a day'] tr td div").contains(d).eq(0).click({ force: true })
    const tomorrowDate = date.getDate() + 9
    if (tomorrowDate >= "31") {
      cy.get("table[aria-label='use arrow keys to navigate, and press enter to select a day'] tr td div").contains("5").eq(0).click({ force: true })
    }
    else {
      cy.get("table[aria-label='use arrow keys to navigate, and press enter to select a day'] tr td div").contains(tomorrowDate).eq(0).click({ force: true })
      cy.log('selected else block')
    }
  })
  cy.wait(1000)
  cy.get("button[class='btn-size']:visible").contains(' EXTEND ').click()
  cy.wait(3000)

  cy.get("[class='message-content']",{timeout:8000}).should('include.text','Label(s) sent to printer')
  cy.wait(3000)
  cy.get("[class='message-content']",{timeout:4000}).should('include.text','Expiration date extended')
  })
  cy.get("[icon='actions']:visible").click({force:true}).then(()=>{

    cy.get("[class='action-menu-item ng-star-inserted']:visible").should(($db) => {
      expect($db).to.have.length(3)
      
      expect($db.eq(0)).to.contain('Release Package')
      expect($db.eq(1)).to.contain('Print HAL Label')
      expect($db.eq(2)).to.contain('Edit Shelf')
      expect($db).not.to.contain('Extend Expiration Date')
      
    })
  })
})


//-----------------------------------------Generate Multiple Barcodes for AcceptPremetered Flow---------------------------------------------------------------------------------

Cypress.Commands.add('Generate_Multi_GroundShipment', (xmlname) => {
  cy.readFile('cypress/resources/' + xmlname).then(val => {
    cy.log("req is " + xmlname)
 
    const barcodesArray=[];
    // Use a loop to make the same request five times
    for (let i = 0; i < 31; i++) {
      cy.request({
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
        var y = doc.getElementsByTagName("Value")[5].childNodes[0];
        var z = doc.getElementsByTagName("Value")[4].childNodes[0];
 
        cy.log("The 1D barcode is " + y.nodeValue);
        //cy.log("The 2D barcode is" + z.nodeValue);
 
        barcodesArray.push({one_barcode: y.nodeValue})
        // Append barcodes to the JSON file
       
      });
    }
    cy.writeFile('cypress/fixtures/multipleTrkNo_acceptFlow.json', barcodesArray);
  });
});

//cy.gotoAcceptPremetered()
//----------------------for multiple barcodes validation in RPPS
Cypress.Commands.add('addGroundTrackingno_Api', () => {
  cy.gotoAcceptPremetered()
  cy.get('a.EnterTrackingLink').click()

  cy.readFile('cypress/fixtures/multipleTrkNo_acceptFlow.json').then(function (data) {

    data.forEach((trkobj,index)=>{
      cy.get('edl-input#scanAirbill input:visible').type(trkobj.one_barcode,{delay:50})
      cy.get('edl-input#scanAirbill input:visible').type('{enter}')
      cy.log(index+' Shipment added')
      cy.wait(1000)
      if(index===29){
        cy.get("[class='message-content']",{timeout:4000}).should('include.text','Maximum number of items reached(30). Further items cannot be added to the cart.')
      }
      if(index===30){
        cy.get("[class='preventive-info-title']:visible").should('include.text',' Unable to Add Additional Items ')
        cy.get("[class='preventive-info-sub-title']:visible").should('include.text',' Max number of items reached (30). Please check out current shipment before adding another item. ')
      }
    }) 
    cy.wait(2000)
       cy.get("button[class='preventive-info-cancel-button']:visible").contains('close',{matchCase:false}).click()
  }) 
})

//----------------------------------------------------------------Release Flow------------------------------------------------------------------------------

Cypress.Commands.add('ReleaseShipmentValidation', () => {

  cy.hal_Dashboard_Validation() //--- from start page to HAL Dashboard
  cy.get("[class='dashboard-card-items']")
    .contains('Package Release')
    .click({ force: true }).then(() => {
      cy.get("h2[class='header__title ng-star-inserted']").should('have.text', 'Package Release')
      cy.get("[class='release-action ng-star-inserted'] button").should('be.disabled')
      cy.get("[class='link-add-package'] a").click()
    })
  cy.readFile('cypress/fixtures/ReleaseFlow.json').then(function (data) {
    data.forEach((trkobj, index) => {
      cy.log(index,' Trk/Barcode/Doortag going to add ')
      cy.get("[formcontrolname='trackingNumber'] input").clear().type(trkobj.one_barcode, { delay: 100 })
      cy.get("[formcontrolname='trackingNumber'] input").type('{enter}')      
      cy.wait(2000)
      // if(index==2){
      //  cy.get("button[class='close-btn']").click()
      //  cy.get("[class='release-action ng-star-inserted'] button").should('be.enabled')
      //  cy.get("[class='release-action ng-star-inserted'] button").click().then(()=>{

      //  })
      // }
    }) 
    cy.get("button[class='close-btn']").click()
       cy.get("[class='release-action ng-star-inserted'] button").should('be.enabled')
       cy.get("[class='release-action ng-star-inserted'] button").click().then(()=>{
       })
    cy.ReleaseFlow_RecipientVerification()
    cy.ReleaseFlow_RemoveAll_PKGs_successfully()
    cy.goTo_DashBoard()
  })
})

Cypress.Commands.add('ReleaseFlow_RecipientVerification', () => {
  cy.get("edl-dropdown-item div", { timeout: 2000 }).should(($txt) => {
    expect($txt).to.have.length(4)
    expect($txt.eq(0)).to.contain(" Driver's license ")
    expect($txt.eq(1)).to.contain(' Military ID ')
    expect($txt.eq(2)).to.contain(' Passport ')
    expect($txt.eq(3)).to.contain(' State-issued photo ID ')            
  })
  cy.get("edl-dropdown-item div", { timeout: 2000 }).contains(" Driver's license ").click({force:true})
  cy.get("[class='icon-align'] button").should('be.disabled')
  cy.get("div[class='recipient-display']:visible").find("div[class='radio-label']").contains('yes',{matchCase:false}).click()
  cy.get("div[class='recipient-display']:visible").find("div[class='radio-label']").contains('No', { matchCase: false }).click().then(() => {
            
    cy.get("div[class='customer-same recipient-display-spacing hide-form']:visible",{timeout:8000}).should('include.text', "Is the customer’s address the same as the recipient’s address on the package label?")
    cy.get("div[class='customer-same recipient-display-spacing hide-form']:visible").contains('No', { matchCase: false }).click().then(() => {
      cy.get("div[class='ng-star-inserted']:visible").should('include.text', 'ALTERNATE PROOF OF ADDRESS')
      cy.wait(1000)
      cy.get("div[class='customer-same recipient-display-spacing hide-form']:visible").contains('yes', { matchCase: false }).click().then(() => {
        cy.get("div[class='customer-checkbox-check ng-star-inserted']").should('include.text', 'Tracking number(s) or door tag provided by customer')
        cy.get("div[class='customer-checkbox-check ng-star-inserted']").click()
      })
    })
  })
  
  cy.get("div[class='redirect-hold ng-star-inserted']:visible").find("div[class='radio-label']").contains('yes',{matchCase:false}).click().then(()=>{
    cy.get("label[class='ng-star-inserted']:visible").should('include.text','BUSINESS ASSOCIATION')
  })
  cy.wait(2000)
  cy.get("div[class='redirect-hold ng-star-inserted']:visible").find("div[class='radio-label']").contains('No',{matchCase:false}).click().then(()=>{
    cy.get("div[class='modal-content']:visible").should('not.have.text','BUSINESS ASSOCIATION')
  })
  cy.get("div[class='checkbox-label']:visible").click({multiple:true})
  //contains('Inspected by FedEx ', { matchCase: false }).click({ force: true })
  cy.get("button[class='btn-size']").should('be.enabled')
  cy.get("button[class='btn-size btn-gap']").contains('cancel',{matchCase:false}).click()
  cy.wait(2000)
})

Cypress.Commands.add('ReleaseFlow_RemoveAll_PKGs_successfully', () => {
  //cy.get("button[class='close-btn']").click() - if we cal this method seperatly uncomment this line
  cy.get("[class='release-action ng-star-inserted'] button").should('be.enabled').then(()=>{
      cy.get("[name='masterCheckBox'] label>input[type='checkbox']").check({force: true})
      cy.get("[class='btn-action ng-star-inserted']").contains('remove',{matchCase:false})
      cy.get("[class='remove-modal-equal-sizing'] button").eq(1).click({force: true})
      cy.get("[class='message-content']",{timeout:4000}).should('include.text','packages removed successfully.')
  })
})

//--------------------------------------------Mixed barcodes_both OPCO--------------------------------------------------------------------

Cypress.Commands.add('GenerateBothBarcodes_mulitpleTimes', () => { 
  //cy.Create_Diff_Barcodes(['Ground_DSR.xml','DOMEXP_Fedex2D.xml','Ground_DSR.xml','DOMEXP_Fedex2D.xml'])   
  cy.Create_Diff_Barcodes(['DOMEXP_Fedex2D.xml','DOMEXP_missingLastNmae.xml','DOMEXP_Fedex2D.xml','DOMEXP_Fedex2D.xml'])   //------for daily scan demo  

})

Cypress.Commands.add('Create_Diff_Barcodes', (xmlNames) => {
  // Create an array to store barcodes
  const barcodesArray = [];
  // Use a loop to make the same request for each XML file
  xmlNames.forEach(xmlname => {
    cy.readFile('cypress/resources/' + xmlname).then(val => {
      cy.log("req is " + xmlname);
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
        cy.log("The 1D barcode is " + y.nodeValue);
        cy.log("The Tracking no is " + z.nodeValue);
        // Push barcodes to the array
        barcodesArray.push({ one_barcode: y.nodeValue, trackin_no: z.nodeValue });
       
      });
    });
  });
  // Write the entire array to the JSON file
  cy.writeFile('cypress/fixtures/dailyScanValidation.json', barcodesArray);
 });

 //-----------------------------------------------------------------------------------------------------------------------------------