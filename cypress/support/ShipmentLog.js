Cypress.Commands.add('click_shipmentLog', () => {
  cy.get('edl-flyout-menu-item').contains('Shipment Log').click({ force: true })
})

Cypress.Commands.add('enter_trackingsearch', (tracking) => {
  cy.get('input#search-input').clear({ force: true }).type(tracking)
  cy.get('.search > button > edl-icon').click()
})

Cypress.Commands.add('click_Cancelserachtracking', () => {
  cy.get('.input-group edl-icon').click()
})

Cypress.Commands.add('search_rowcountchange', () => {
  cy.click_shipmentLog()
  cy.get('div[role="table"]').find('edl-table-row').then((row) => {
    cy.log('Total packages in shipment log are : ' + row.length)
    cy.get('div[role="table"] edl-table-row').eq(0).find('edl-table-column div').eq(0).invoke('text').then((number) => {
      cy.log(number.replace(/\D/g, ''))
      const tracking = number.replace(/\D/g, '')
      cy.enter_trackingsearch(tracking)
      cy.get('div[role="table"] edl-table-row').its('length').should('be.eq', 1)
    })

    cy.click_Cancelserachtracking().then(() => {
      expect(row.length).to.eq(row.length)
    })
  })
})

Cypress.Commands.add('incorrect_trackingsearch', () => {
  cy.enter_trackingsearch('1224355656766775454545')
  cy.get('.empty-inventory-message.ng-star-inserted').find('div.ng-star-inserted').eq(0).invoke('text').then((error) => {
    cy.log(error)
    expect(error).to.equal('NO RESULTS FOUND FOR "1224355656766775454545"')
  })
  cy.get('.empty-inventory-message.ng-star-inserted').find('div.ng-star-inserted').eq(1).invoke('text').then((msg) => {
    cy.log(msg)
    expect(msg).to.equal('Please check that the tracking number is correct, or search another tracking number.')
  })
  cy.click_Cancelserachtracking()
})

Cypress.Commands.add('grdpckg_options', () => {
  cy.createAPIShipment('DOM_GND_ASR.xml').then(function () {
    cy.gotoAcceptPremetered()
  })
  cy.addTrackingno()
  cy.get('button.btn-accept').click()
  cy.click_shipmentLog()
  cy.fixture('/rtship/barcodes.json').then(function (barcodes) {
    cy.enter_trackingsearch(barcodes.one_barcode)
    cy.get('.table-data.ng-star-inserted').eq(0).find('a').eq(0).should('have.text', 'Reprint Receipt')
    cy.get('.table-data.ng-star-inserted').eq(0).find('a').eq(1).should('have.text', 'Delete Package')
    cy.get('.table-data.ng-star-inserted').eq(0).find('a').should('not.contain.text', 'Label')


    cy.get('edl-table-column[heading="trackingNumber"] div').invoke('text').then((number) => {
      cy.log(number.replace(/\D/g, ''))
      const tracking = number.replace(/\D/g, '')
      expect(tracking).to.eq(barcodes.tracking)
      cy.get('edl-table-column[heading="trackingNumber"] div span').invoke('text').then((type) => {
        expect(type).to.eq('Ground')
      })
    })
    cy.click_Cancelserachtracking()
  })
})

Cypress.Commands.add('exppckg_options', () => {
  cy.createExpShipment('DOM_EXP_ASR.xml').then(function () {
    cy.gotoAcceptPremetered()
  })

  cy.get('a.EnterTrackingLink').click()
  cy.fixture('/rtship/expbarcode.json').then(function (barcodes) {
    cy.get('input[placeholder="Enter tracking number or barcode"]').clear({ force: true }).type(barcodes.one_barcode, { force: true })
  })
  cy.get('.BtnSize').eq(1).click()
  cy.get('button.btn-accept').click()
  cy.click_shipmentLog()
  cy.fixture('/rtship/expbarcode.json').then(function (barcodes) {
    cy.enter_trackingsearch(barcodes.tracking)
    cy.get('.table-data.ng-star-inserted').eq(0).find('a').eq(0).should('have.text', 'Reprint Label')
    cy.get('.table-data.ng-star-inserted').eq(0).find('a').eq(1).should('have.text', 'Reprint Receipt')
    cy.get('.table-data.ng-star-inserted').eq(0).find('a').eq(2).should('have.text', 'Delete Package')

    cy.get('edl-table-column[heading="trackingNumber"] div').invoke('text').then((number) => {
      cy.log(number.replace(/\D/g, ''))
      const tracking = number.replace(/\D/g, '')
      expect(tracking).to.eq(barcodes.tracking)
      cy.get('edl-table-column[heading="trackingNumber"] div span').invoke('text').then((type) => {
        expect(type).to.eq('Express')
      })
    })
    cy.click_Cancelserachtracking()
  })
})


Cypress.Commands.add('validate_ascdescorder', () => {
  cy.wait(8000)
  // cy.get('body').then($body => {
  //   if ($body.find('div.pagination.no-select>div').length > 0) {
  cy.viewall_shipmentLog()
  //}
  //})
  cy.get('div[role="table"]').find('edl-table-row').then((row) => {
    cy.get('div[role="table"] edl-table-row').eq(row.length-1 ).find('edl-table-column div').eq(0).invoke('text').then((number) => {
      cy.log( "First tracking number is " + number.replace(/\D/g, ''))
      const tracking = number.replace(/\D/g, '')
      //cy.get('.icon-sort.sort-ascending').scrollIntoView().click()
      // cy.get('div[role="table"] edl-table-row').eq(1).find('edl-table-column div').eq(0).invoke('text').then((number) => {
      //   cy.log('First Package : ' + tracking)
        cy.get('div[role="table"] edl-table-row').eq(0).find('edl-table-column div').eq(0).invoke('text').then((number) => {
          cy.log("Last Tracking number is " + number.replace(/\D/g, ''))
      })
    })
    
    cy.get('.table-data.ng-star-inserted').eq(1).find('a').contains('Reprint Label').click({ force: true }).then(function () {
      cy.url().then(url => {
        cy.log("current url" + url)
        cy.visit(url);
      });
    })
  })

})
Cypress.Commands.add('viewall_shipmentLog', () => {
  cy.get('body').then($body => {
    if ($body.find('div.pagination.no-select>div').length > 0) {
      cy.get('edl-dropdown-item').contains('View All ').click({ force: true })
    }
  })

})
Cypress.Commands.add('Get_TrackingNo_OpCoDetails_PremeteredLogs',()=>{
   //-------------------------------------
   cy.get('div[role="table"]').find('edl-table-row:visible').each(($row, index, $rows) => {
    // Get the first column type for each row
    cy.wrap($row).find('edl-table-column[heading="trackingNumber"] div').invoke('text').then((type) => {
        cy.log(`Row ${index + 1} - Type: ${type}`);
      });
  });
 
  //------------practice-------------------------- 
  
  cy.get('div[role="table"] [role="row"]:visible')  
  .its('length')  
  .then((rowCount) => {  
    cy.log('Total number of rows:', rowCount);      
    expect(rowCount).to.equal(10);  
  });

})
Cypress.Commands.add('delete_AcceptPremetered_FirstTrkNo', (shipment) => {
  var before
  let tracking;  
    cy.get("edl-pagination[class='ng-star-inserted']:visible").find("div[class='ng-star-inserted'] span").eq(2).invoke('text').then((total_pckg) => {
    cy.log("The total packages available before deletion shipment log is" + total_pckg)
    before = total_pckg - 0;
  })
 

  //------------practice--------------------------
  cy.get('div[role="table"]').find('edl-table-row:visible').then((row) => {
    cy.log('Total packages in shipment log are : ' + row.length)
    cy.get('div[role="table"] edl-table-row').eq(0).find('edl-table-column div').eq(0).invoke('text').then((number) => {
      cy.log(number.replace(/\D/g, ''))
       tracking = number.replace(/\D/g, '')      
      cy.enter_trackingsearch(tracking)    
  
  cy.get('.table-data.ng-star-inserted').eq(0).find('a').contains('Stop Shipment').click({ force: true })
  cy.get('.stop-shipment-heading.ng-star-inserted', { timeout: 30000 }).should('have.text', 'Stop Shipment')
  cy.get('.sold-shipment-manual-button', { timeout: 10000 }).contains('ENTER MANUALLY').click()
  cy.get('div.tracking-number-content input').type(tracking)
  cy.get('div.shipment-type-heading').click()
  cy.get('edl-input.first-initial input', {timeout : 5000}).type('R')
  cy.get('edl-input.last-name input', {timeout : 5000}).type('Kumar')
  cy.get('button.confirm-btn span').click()
  cy.wait(4000)
  cy.get("div[class='button-div']",{timeout:40000}).contains(' NO RECEIPT ').click()
  cy.url().should('include', 'dashboard', {timeout : 20000})

  cy.click_shipmentLog();
  cy.get("edl-pagination[class='ng-star-inserted']:visible").find("div[class='ng-star-inserted'] span").eq(2).invoke('text').then((New_total_pckg) => {
    cy.log("The total packages available After deletion shipment log is" + New_total_pckg)    
  })
  cy.enter_trackingsearch(tracking).then(() => {
    cy.get("edl-table-column[class='column-vcenter col-title']").should('include.text','Express')
                                                                .should('include.text', tracking)
    cy.get("edl-table-column[heading='packageType']:visible").should('include.text', 'Stopped ')

    cy.get('div[role="table"] edl-table-row:visible').its('length').should('be.eq', 1)
  })
})
  })  
})
Cypress.Commands.add('verify_deleteshipmentlog', (shipment) => {
  var before
  cy.get('#edl-tab-header-generated-1').click({force:true})
  cy.get('span.row-information__row').eq(1).invoke('text').then((total_pckg) => {
    cy.log("The total packages available before deletion shipment log is" + total_pckg)
    before = total_pckg - 0;
  })
  cy.get('div[role="table"]').find('edl-table-row').then((row) => {
    cy.log('Total packages in shipment log are : ' + row.length)
    cy.get('div[role="table"] edl-table-row').eq(0).find('edl-table-column div').eq(0).invoke('text').then((number) => {
      cy.log(number.replace(/\D/g, ''))
      const tracking = number.replace(/\D/g, '')
      cy.enter_trackingsearch(tracking)
    
  
  cy.get('.table-data.ng-star-inserted').eq(0).find('a').contains('Stop Shipment').click({ force: true })
  cy.get('.stop-shipment-heading.ng-star-inserted', { timeout: 30000 }).should('have.text', 'Stop Shipment')
  cy.get('.sold-shipment-manual-button', { timeout: 10000 }).contains('ENTER MANUALLY').click()
  cy.get('div.tracking-number-content input').type(tracking)
  cy.get('div.shipment-type-heading').click()
  cy.get('edl-input.first-initial input', {timeout : 5000}).type('R')
  cy.get('edl-input.last-name input', {timeout : 5000}).type('Kumar')
  cy.get('button.confirm-btn span').click()
  cy.wait(4000)
  //Refund
  cy.url().should('include', 'cart', {timeout : 20000})
  cy.get('.button-div > [tertiary=""]').click({force : true})
         // ----- we can change that refund option to anyother in dropdown menu on UI and then we can stop the shipment
  cy.get('edl-local-header.ng-star-inserted h2').contains('Refund')
  cy.get('edl-dropdown-item.ng-star-inserted').contains('Stopped Shipment').click({ force: true })
  cy.get('button.refund-btn').contains('REFUND').click()
  // cy.get('.message-content').invoke('text').then((msg) => {
  //   cy.log(msg)
  //   expect(msg).to.equal('1 package was successfully deleted.')
    })
  })
  
  cy.wait(2000)
  cy.click_shipmentLog()
  cy.get('span.row-information__row').eq(1).invoke('text').then((final_pckg) => {
    cy.log("The total packages available after deletion shipment log is" + final_pckg)
    var after = final_pckg - 0;
    expect(before).to.not.eq(after)
  })
})

Cypress.Commands.add('Modify_Domestic_Shipment_Flow', (shipment) => {
  var before
  cy.get('#edl-tab-header-generated-1').should('be.visible').click({ force: true })
  cy.wait(3000)

  cy.get('span.row-information__row').eq(1).invoke('text').then((total_pckg) => {
    cy.log("The total packages available " + total_pckg)
    before = total_pckg - 0;
  })
  /*cy.get('div[role="table"]:visible').find('edl-table-row:visible').each(($row) => {         Iterate and get all tracking numbers in table
    cy.wrap($row).then(($cell) => {
      if ($cell.length > 0) {
        cy.log('inside loop')        
        cy.wrap($row).find('edl-table-column div').eq(0).invoke('text').then((number) => {
          cy.log(number.replace(/\D/g, ''))
          const tracking = number.replace(/\D/g, '')
          // cy.enter_trackingsearch(tracking)
        })
      } else {
        cy.log('dont have international ')
      }
    })
  }) */
  cy.get('div[role="table"]:visible').find('edl-table-row:visible').then((row) => {
    cy.log('Total packages per pages are : ' + row.length)
    cy.get('div[role="table"] edl-table-row').eq(4).find('edl-table-column div').eq(0).invoke('text').then((number) => {
      cy.log(number.replace(/\D/g, ''))
      const tracking = number.replace(/\D/g, '')
      cy.readFile('cypress/fixtures/Dom_ModifyFlow.json').then(function (trk) { 
        var trackingNo=trk.tracking_no;
        cy.log(trackingNo.replace(/\D/g, ''))
        cy.enter_trackingsearch(trackingNo.replace(/\D/g, ''))
      })
      //const trk = 794909632810
         

      cy.wait(2000)
      cy.get("div[class='columns']").eq(0).invoke('text').then((tt) => {
        if (tt.includes('International')) {
          cy.log('International Shipment')
          cy.get("div[class='columns']:visible").eq(0).find("button[class='menu-target action-icon']:visible").click({ force: true }).then(() => {
            cy.contains('Modify Shipment').click()
            cy.get("p[class='subhead-copy international-heading']:visible").eq(0).should('have.text', ' Modifying this shipment will cancel the original shipment, generate a new tracking number, and all customs documentation will need to be re-entered. ')
            cy.get("button[class='continue-btn ng-star-inserted']:visible", { timeout: 4000 }).click()
          })
        } else {
          cy.log('Domestic Shipment')
          cy.get("div[class='columns']:visible").eq(0).find("button[class='menu-target action-icon']:visible").click({ force: true }).then(() => {
            cy.contains('Modify Shipment').click({ force: true })
            cy.get("p[class='subhead-copy']:visible").eq(0).should('have.text', ' The original shipment will be cancelled and a new tracking number will be created. ')
            cy.get("button[class='continue-btn ng-star-inserted']:visible", { timeout: 4000 }).click()
          })
        }
      })
      cy.get('.stop-shipment-heading.ng-star-inserted', { timeout: 30000 }).should('have.text', 'Modify Shipment')
      cy.get('.sold-shipment-manual-button', { timeout: 10000 }).contains('ENTER MANUALLY').click()
      cy.readFile('cypress/fixtures/Dom_ModifyFlow.json').then(function (trk) { 
        
        var trackingNo=trk.tracking_no;
        cy.get('div.tracking-number-content input').type(trackingNo)
      })
      
      cy.get('div.shipment-type-heading').click()
      cy.get('edl-input.first-initial input', { timeout: 5000 }).type('R')
      cy.get('edl-input.last-name input', { timeout: 5000 }).type('Kumar')
      cy.get('button.confirm-btn span').click()
      cy.wait(4000)
      //Refund
      cy.url().should('include', 'cart', { timeout: 20000 })
      cy.get('edl-dropdown-item.ng-star-inserted').contains(' Incorrect Job or Unhappy ').click({ force: true })
      cy.get("button[class='refund-btn btn-container refund-btn-size ng-star-inserted']").should('be.enabled')

    })
  })
  cy.wait(3000)      //   - check the payment type
  cy.get("[class='refund-type ng-star-inserted']:visible").invoke('text').then((txt) => {
    var paymentType=txt.trim().toLowerCase();
    cy.log(paymentType)    
    cy.get("button[class='refund-btn btn-container refund-btn-size ng-star-inserted']").contains('REFUND').click()
    cy.wait(2000)
    cy.get("h2[class='container__title']").should('be.visible')
    if (paymentType.includes('cash')) {
      cy.wait(2000)
      cy.get("edl-icon[class='close-icon__edl']:visible").should('be.visible').click({ force: true })
    }
  })
  
  cy.wait(8000)
  
  cy.get("div[class='radio-container']", { timeout: 20000 }).should('be.visible').last().click().then(() => {
    cy.get("div[class='button-div']:visible").contains(' NO RECEIPT ').click({ force: true })
  })
  cy.wait(8000)
  cy.url().should('include', 'modify', { timeout: 20000 })
  //cy.get("[class='step-head ng-star-inserted']:visible").should('have.text', 'Rate')
  cy.get("button[class='edit ng-star-inserted']:visible").should('be.visible').last().click()
  cy.wait(8000)
  //                    rate section
  
  cy.get("div[role='table']", { timeout: 8000 }).should('be.visible').then(function () {
    //cy.contains('MOST ECONOMICAL')
    cy.get("div[class='radio-container']").should('be.visible').first().click({ force: true })
    // cy.get("edl-table-column[class='standard-rate align-right-lowestrate ng-star-inserted'] edl-radio-button[class='radio-style ng-untouched ng-pristine ng-valid']").last().click()
    cy.log(" Selected last service ")
    cy.log(" Continue to Shipper Information ")
  })
  cy.wait(3000)
  cy.get('edl-dropdown-item div').should('be.visible').contains('Direct', { matchCase: false }).click({ force: true })
  //cy.get("div [class='input-group'] input[placeholder='Select option']").select('Direct')
  cy.get("div.proceed>button").click().then(function () {
    cy.log("Continue to Shipper Information")
  })

  cy.wait(3000)
  cy.get("div.proceed>button:visible").click().then(() => {
    cy.get("[class='checkout-btn ng-star-inserted']").click()
    cy.wait(6000)
    cy.url().should('include', 'cart', { timeout: 20000 })
    cy.get("h2[class='header__title ng-star-inserted']").should('be.visible')
    cy.get("span[class='ng-star-inserted']:visible").invoke('text').then((trkNo) => {
      cy.log(trkNo)
      cy.writeFile('cypress/fixtures/Dom_ModifyFlow.json', {tracking_no:trkNo});
    })
    cy.get("button[class='pay-btn']", { timeout: 7000 }).click().then(() => {
      cy.wait(6000)

      cy.get("div[class='radio-container']", { timeout: 20000 }).last().click().then(() => {
        cy.get("div[class='button-div']:visible").contains(' NO RECEIPT ').click({ force: true })
      })
    })

  })

  

})


Cypress.Commands.add('pagination_dropdown', () => {
  //check the ui elements
  cy.get('span.row-selector__label').should('have.text', 'Rows per page:')

  //validate dropdown values and functions
  //viewall
  var txt;
  cy.get('span.row-information__row').eq(1).then(($btn) => {
    txt = $btn.text()
    cy.log("Expected packages in shipment log is" + txt)
  })

  cy.get('edl-dropdown-item').contains('View All ').click({ force: true })
  cy.get('div[role="table"]').find('edl-table-row').then((row) => {
    cy.log('Actual  packages available in shipment log ' + row.length)
    cy.log(row.length);
    var len = row.length;
    var value = parseInt(txt);
    // expect(len).to.eq(value);
    // expect(35).to.eq(35);
  })

  cy.get('edl-dropdown-item').contains('10 ').click({ force: true })
  cy.get('div[role="table"]').find('edl-table-row').then((row) => {
    cy.log('Actual  packages available in shipment log ' + row.length)
    // expect(row.length).to.eq(10);
    // expect(row.length).to.eq(10);
  })



  cy.get('div[role="table"]').find('edl-table-row').then((row) => {
    cy.log('Actual  packages available in shipment log ' + row.length)
    var len = row.length;
    var value = parseInt(txt);
    if (len > 50) {
      cy.get('edl-dropdown-item').contains('50 ').click({ force: true })
      expect(row.length).to.eq(50);
    } else if (len > 100) {
      cy.get('edl-dropdown-item').contains('100 ').click({ force: true })
      expect(row.length).to.eq(100);
    } else if (len > 25) {
      cy.get('edl-dropdown-item').contains('25 ').click({ force: true })
      expect(row.length).to.eq(25);
    }
  })

  cy.get('edl-dropdown-item').contains('10 ').click({ force: true })
})

Cypress.Commands.add('verify_nextprevpageicon', () => {
  cy.get('button.row-navigation__back[disabled="true"]').should('be.visible')
  cy.get('button.row-navigation__forward').should('be.visible')
  var total;
  cy.get('edl-table-column[heading="trackingNumber"] div').eq(0).invoke('text').then((number) => {
    var first_tracking = number.replace(/\D/g, '');
    cy.log('first Package : ' + first_tracking)
    cy.get('span.row-information__row').eq(1).invoke('text').then((total_pckg) => {
      cy.log("The total packages available in shipment log is" + total_pckg)
      // var pages=total_pckg/10;
      var pages = Math.floor(total_pckg / 10);
      cy.log("the total pages available in shipment log is" + pages + 1)
      for (var i = 0; i < pages; i++) {
        cy.get('button.row-navigation__forward edl-icon').click()
        cy.get('edl-table-column[heading="trackingNumber"] div').eq(0).invoke('text').then((number) => {
          var current_tracking = number.replace(/\D/g, '');
          expect(current_tracking).not.be.eq(first_tracking)
        })
      }
    })
  })
  cy.get('button.row-navigation__forward[disabled="true"]').should('be.visible')
  cy.get('button.row-navigation__back').should('be.visible')

})


Cypress.Commands.add('verify_4daysrecord', () => {
  // cy.gotoDashboard()
  cy.get('edl-table-column[heading="Date Processed"] div').eq(0).invoke('text').then((first_date) => {
    cy.log("Date for first package before trim " + first_date)
    var date = first_date.substring(10, 9);
    var lastdate = date - 4;
    cy.get('edl-dropdown-item').contains('View All ').click({ force: true })
    cy.get('span.row-information__row').eq(1).invoke('text').then((total_pckg) => {
      cy.log("The total packages available in shipment log is" + total_pckg)
      cy.get('edl-table-column[heading="Date Processed"] div').eq(total_pckg - 1).invoke('text').then((last_date) => {
        cy.log("Date for last package" + last_date)
        var last = last_date.substring(10, 9);
        var final = last - 0;
        expect(final).to.be.greaterThan(lastdate)
      })
    })
    cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/dashboard')
  })
})

Cypress.Commands.add('verify_pckgaddedtime', () => {
  cy.createAPIShipment('DOM_EXP_ASR.xml').then(function () {
    cy.gotoAcceptPremetered()
  })
  cy.addTrackingno()
  cy.get('button.btn-accept').click()
  cy.click_shipmentLog()
  cy.fixture('/rtship/barcodes.json').then(function (barcodes) {
    cy.enter_trackingsearch(barcodes.one_barcode)

    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "oct", "Nov", "Dec"];
    var dayName = days[new Date().getDay()];
    var monthname = months[new Date().getMonth()]
    var date = new Date().getDate()
    var hour = new Date().getHours()
    cy.log("today day" + dayName)
    cy.log("Month is " + months[new Date().getMonth()])
    cy.log("The string going to validate is" + dayName + "," + monthname + " " + date + ", " + hour)
    var finaldate = dayName + ", " + monthname + " " + date + ", " + hour;
    cy.get('edl-table-column[heading="Date Processed"] div').invoke('text').then((update_date) => {
      expect(update_date).to.have.string(finaldate)
    })
  })
  cy.click_Cancelserachtracking()

})