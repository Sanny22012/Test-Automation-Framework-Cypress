import RTShipDriver from '../support/drivers/RTShipDriver';

// Cypress.Commands.add('execute_RTShip_Testcase', (testcase) => {
//     const rtShipDriver = new RTShipDriver();
//     rtShipDriver.executeTestcase(testcase);
// });

Cypress.Commands.add('ParcelManagement', (jsonname) => {
    cy.log('Attempting to open Parcel Management');
    cy.xpath("//button[.//span[normalize-space()='Parcel Management']]")
        .should('be.visible')
        .click({ force: true });

    cy.xpath("//button[contains(text(),'Parcel Home')]")
        .should('be.visible')
        .click({ force: true });

    cy.wait(2000);
    cy.log("Parcel Home")
});

Cypress.Commands.add('select_Inbound', (jsonname) => {
    cy.fixture('/rtship/jsons/' + jsonname).then(function (data) {
        if (data.sposRequest.Inbound.hasOwnProperty('Inbound_Receive')) {
            // cy.createAPIShipment_chk('DOMEXP_Fedex2D.xml').then(function (trackingNumber) {
            //     cy.log('Generated DomExp Barcode');
            //     cy.log("Tracking Number is: " + trackingNumber);

            cy.log('Fetching Bearer Token');
            cy.request({
                method: 'POST',
                url: 'https://taz-service-test.devapp.paas.fedex.com/oauth/token',
                form: true,
                body: {
                    grant_type: 'client_credentials',
                    client_id: '3534869_RETAIL_PREMETERED_PROCESSING_SERVICE',
                    client_secret: 'SXU83ynrgzLXDK7G6wNXRAjUUUAf2bbG'
                }
            }).then((tokenResponse) => {

                const bearerToken = tokenResponse.body.access_token;
                cy.log('Bearer Token received: ' + bearerToken);

                cy.log('Reading API configuration from DOM_SPS.json');
                cy.readFile('cypress/fixtures/rtship/jsons/DOM_SPS.json').then((DOM_SPS) => {
                    cy.log('File Content:', JSON.stringify(DOM_SPS));

                    cy.request({
                        method: DOM_SPS.method,
                        url: DOM_SPS.url,
                        body: DOM_SPS.body,
                        headers: {
                            ...DOM_SPS.headers,
                            Authorization: `Bearer ${bearerToken}`
                        }
                    }).then((response) => {
                        cy.log('API Response:', JSON.stringify(response.body));
                        const trackingNumber = response.body.output.openShipment.referenceId;
                        cy.log("Tracking Number:" + trackingNumber);

                        //             });
                        // });

                        cy.xpath("//div[@routerlink='./inbound']").click({ force: true });
                        cy.log("Inbound tab clicked");
                        cy.wait(2000);
                        cy.xpath("//edl-dashboard-card[@routerlink='./receive']").should('be.visible').click({ force: true });
                        cy.log("Inbound Receive clicked");
                        cy.wait(2000);
                        //cy.xpath("(//edl-icon[@icon='actions'])[1]").should('be.visible').click({ force: true });
                        // Get all elements that match the XPath and click on a random one

                        function getRandomValue(max) {
                            return Math.floor(Math.random() * max) + 1;
                        }
                        const randomNumber = getRandomValue(10);
                        cy.log("Random Number Generated: " + randomNumber);
                        cy.xpath("(//edl-icon[@icon='actions'])[" + randomNumber + "]").should('be.visible').click({ force: true });

                        // cy.xpath("//edl-icon[@icon='actions']")
                        //     .then(($elements) => {
                        //         // Get a random index from the list of elements
                        //         const randomIndex = Math.floor(Math.random() * $elements.length);
                        //         // Click on the random element
                        //         cy.wrap($elements[randomIndex]).click({ force: true });
                        //     });

                        cy.log("Inbound Receive Actions clicked");
                        cy.wait(2000);
                        // cy.xpath("(//edl-menu-item//a[normalize-space()='Edit Package'])[1]").should('be.visible').click({ force: true });
                        cy.xpath("//a[normalize-space()='Edit Package']").filter(':visible').first().click({ force: true });
                        cy.log("Edit Package clicked");
                        cy.wait(2000);
                        cy.xpath("//input[@aria-label='Tracking Number']").should('be.visible').click({ force: true }).clear().type(trackingNumber);
                        cy.xpath("(//span[normalize-space()='Save and Close'])[1]").click({ force: true });
                        cy.log("Tracking Number entered and saved");
                        cy.wait(2000);
                        cy.xpath("(//edl-icon[@icon='actions'])[1]").should('be.visible').click({ force: true });
                        // cy.xpath("(//edl-menu-item//a[normalize-space()='Edit Package'])[1]").should('be.visible').click({ force: true });
                        // cy.log("Edit Package clicked");
                        cy.xpath("(//edl-menu-item//a[normalize-space()='Process Package'])[1]").should('be.visible').click({ force: true });
                        cy.log("Process Package clicked");
                        cy.wait(2000);
                        cy.xpath("//span[normalize-space()='CLEAR']").click({ force: true });
                        cy.log("Inbound Package Processed and Cleared");
                        cy.xpath("//*[normalize-space(text())='Package Processing']").should('be.visible').then(() => {
                            cy.wait(2000);
                            cy.xpath("//input[@aria-label='Recipient Name']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Receive[0].recipientName);
                            cy.wait(1000);

                            cy.xpath("(//input[@aria-label='Carrier Name'])[2]").should('be.visible').click({ force: true });
                            cy.wait(2000);
                            const carrierName = data.sposRequest.Inbound.Inbound_Receive[0].carrierName;
                            cy.log("Carrier Name: " + carrierName);
                            cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + carrierName + "'])[2]").should('be.visible').click({ force: true });
                            cy.xpath("//input[@aria-label='Weight']").should('be.visible').clear().type(data.sposRequest.Inbound.Inbound_Receive[0].weight);

                            cy.xpath("//input[@aria-label='Parcel Type']").should('be.visible').click({ force: true });
                            cy.wait(2000);
                            const parcelType = data.sposRequest.Inbound.Inbound_Receive[0].parcelType;
                            cy.log("Parcel Type: " + parcelType);
                            cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + parcelType + "'])").should('be.visible').click({ force: true });

                            cy.xpath("//input[@aria-label='Group']").should('be.visible').click({ force: true });
                            cy.wait(2000);
                            const group = data.sposRequest.Inbound.Inbound_Receive[0].group;
                            cy.log("Group: " + group);
                            cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + group + "'])").should('be.visible').click({ force: true });

                            cy.xpath("//input[@aria-label='Recipient Phone (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Receive[0].recipientPhone);
                            cy.xpath("//input[@aria-label='Recipient Email (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Receive[0].recipientEmail);
                            cy.xpath("//input[@aria-label='Sender Name (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Receive[0].senderName);
                            cy.xpath("//input[@aria-label='Event Name (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Receive[0].eventName);
                            cy.xpath("//input[@aria-label='Room Number (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Receive[0].roomNumber);
                            cy.xpath("//input[@aria-label='Booth Number (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Receive[0].boothNumber);
                            cy.xpath("//input[@aria-label='Employee ID (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Receive[0].employeeID);
                            cy.xpath("(//span[normalize-space()='Save and Close'])[2]").should('be.visible').click({ force: true });
                            cy.log("Recipient details entered and saved");
                            cy.xpath("//*[contains(text(),'Package successfully processed')]").should('be.visible');
                            cy.log("Package successfully processed message displayed");
                        });
                    });
                });
            })


        }
        //================Inbound Receive End =================//

        //================Inbound Process Start =================//
        else if (data.sposRequest.Inbound.hasOwnProperty('Inbound_Process')) {
            cy.xpath("//div[@routerlink='./inbound']").click({ force: true });
            cy.log("Inbound tab clicked");
            cy.xpath("//edl-dashboard-card[@routerlink='./process']").click({ force: true });
            cy.log("Inbound Process clicked");
            cy.wait(2000);
            // cy.xpath("//input[@placeholder='Search by name, tracking number...']").should('be.visible').clear().type(data.sposRequest.Inbound.Inbound_Process[0].trackingNumber + '{enter}');
            // cy.log("Searched for Inbound Process Package");
            cy.xpath("(//edl-icon[@icon='actions'])[1]").click({ force: true });
            cy.log("Inbound Process Actions clicked");
            cy.wait(1000);
            cy.xpath("(//edl-menu-item//a[normalize-space()='Edit Package'])[1]").click({ force: true });
            cy.log("Edit Package clicked");
            // cy.xpath("//input[@aria-label='Tracking Number']").click({ force: true }).clear().type(data.sposRequest.Inbound_Receive.trackingNumber);
            // cy.xpath("(//span[normalize-space()='Save and Close'])[1]").click({ force: true });
            // cy.log("Tracking Number entered and saved");
            // cy.xpath("(//edl-menu-item//a[normalize-space()='Process Package'])[1]").click({ force: true });
            // cy.log("Process Package clicked");
            // cy.xpath("//span[normalize-space()='CLEAR']").click({ force: true });
            // cy.log("Inbound Package Processed and Cleared");
            cy.xpath("(//*[normalize-space(text())='Edit Package'])[11]").should('be.visible').then(() => {
                cy.wait(3000);
                cy.xpath("//input[@aria-label='Recipient Name']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Process[0].recipientName);
                cy.wait(2000);

                cy.xpath("(//input[@aria-label='Carrier Name'])").should('be.visible').click({ force: true });
                cy.wait(2000);
                const carrierName = data.sposRequest.Inbound.Inbound_Process[0].carrierName;
                cy.log("Carrier Name: " + carrierName);
                cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + carrierName + "'])").should('be.visible').click({ force: true });
                cy.xpath("//input[@aria-label='Weight']").should('be.visible').clear().type(data.sposRequest.Inbound.Inbound_Process[0].weight);

                cy.xpath("//input[@aria-label='Parcel Type']").should('be.visible').click({ force: true });
                cy.wait(2000);
                const parcelType = data.sposRequest.Inbound.Inbound_Process[0].parcelType;
                cy.log("Parcel Type: " + parcelType);
                cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + parcelType + "'])").should('be.visible').click({ force: true });

                cy.xpath("//input[@aria-label='Group']").should('be.visible').click({ force: true });
                cy.wait(2000);
                const group = data.sposRequest.Inbound.Inbound_Process[0].group;
                cy.log("Group: " + group);
                cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + group + "'])").should('be.visible').click({ force: true });

                cy.xpath("//input[@aria-label='Recipient Phone Number (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Process[0].recipientPhone);
                cy.xpath("//input[@aria-label='Recipient Email (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Process[0].recipientEmail);
                cy.xpath("//input[@aria-label='Sender Name (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Process[0].senderName);
                cy.xpath("//input[@aria-label='Event Name (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Process[0].eventName);
                cy.xpath("//input[@aria-label='Room Number (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Process[0].roomNumber);
                cy.xpath("//input[@aria-label='Booth Number (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Process[0].boothNumber);
                cy.xpath("//input[@aria-label='Employee ID (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Process[0].employeeID);
                cy.xpath("//span[normalize-space()='Save & Close']").click({ force: true });
                cy.log("Recipient details entered and saved");
                cy.wait(2000);
                cy.xpath("(//edl-icon[@icon='actions'])[1]").click({ force: true });
                cy.wait(1000);
                cy.xpath("(//edl-menu-item//a[normalize-space()='Stage Package'])[1]").click({ force: true });
                cy.xpath("//input[@aria-label='Location']").clear().type(data.sposRequest.Inbound.Inbound_Process[0].location);
                cy.xpath("//span[normalize-space()='Stage Packages']").click({ force: true });
            });


        }
        //================Inbound Stage Start =================//
        else if (data.sposRequest.Inbound.hasOwnProperty('Inbound_Stage')) {
            cy.xpath("//div[@routerlink='./inbound']").click({ force: true });
            cy.log("Inbound tab clicked");
            cy.xpath("//edl-dashboard-card[@routerlink='./stage']").click({ force: true });
            cy.log("Inbound Stage clicked");
            cy.xpath("(//edl-icon[@icon='actions'])[1]").click({ force: true });
            cy.log("Inbound Stage Actions clicked");
            cy.xpath("(//edl-menu-item//a[normalize-space()='Edit Package'])[1]").click({ force: true });
            cy.log("Edit Package clicked");
            // cy.xpath("//input[@aria-label='Tracking Number']").click({ force: true }).clear().type(data.sposRequest.Inbound_Receive.trackingNumber);
            // cy.xpath("(//span[normalize-space()='Save and Close'])[1]").click({ force: true });
            // cy.log("Tracking Number entered and saved");
            // cy.xpath("(//edl-menu-item//a[normalize-space()='Process Package'])[1]").click({ force: true });
            // cy.log("Process Package clicked");
            // cy.xpath("//span[normalize-space()='CLEAR']").click({ force: true });
            // cy.log("Inbound Package Processed and Cleared");
            cy.xpath("(//*[normalize-space(text())='Edit Package'])[11]").should('be.visible').then(() => {
                cy.wait(5000);
                cy.xpath("//input[@aria-label='Recipient Name']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Stage[0].recipientName);
                cy.wait(2000);

                cy.xpath("(//input[@aria-label='Carrier Name'])").should('be.visible').click({ force: true });
                cy.wait(2000);
                const carrierName = data.sposRequest.Inbound.Inbound_Stage[0].carrierName;
                cy.log("Carrier Name: " + carrierName);
                cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + carrierName + "'])").should('be.visible').click({ force: true });
                cy.xpath("//input[@aria-label='Weight']").should('be.visible').clear().type(data.sposRequest.Inbound.Inbound_Stage[0].weight);

                cy.xpath("//input[@aria-label='Parcel Type']").should('be.visible').click({ force: true });
                cy.wait(2000);
                const parcelType = data.sposRequest.Inbound.Inbound_Stage[0].parcelType;
                cy.log("Parcel Type: " + parcelType);
                cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + parcelType + "'])").should('be.visible').click({ force: true });

                cy.xpath("//input[@aria-label='Group']").should('be.visible').click({ force: true });
                cy.wait(2000);
                const group = data.sposRequest.Inbound.Inbound_Stage[0].group;
                cy.log("Group: " + group);
                cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + group + "'])[1]").should('be.visible').click({ force: true });

                cy.xpath("//input[@aria-label='Recipient Phone Number (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Stage[0].recipientPhone);
                cy.xpath("//input[@aria-label='Recipient Email (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Stage[0].recipientEmail);
                cy.xpath("//input[@aria-label='Sender Name (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Stage[0].senderName);
                cy.xpath("//input[@aria-label='Event Name (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Stage[0].eventName);
                cy.xpath("//input[@aria-label='Room Number (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Stage[0].roomNumber);
                cy.xpath("//input[@aria-label='Booth Number (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Stage[0].boothNumber);
                cy.xpath("//input[@aria-label='Employee ID (Optional)']").should('be.visible').should('be.enabled').clear().type(data.sposRequest.Inbound.Inbound_Stage[0].employeeID);
                cy.xpath("//span[normalize-space()='Save & Close']").click({ force: true });
                cy.log("Recipient details entered and saved");
                cy.wait(2000);
                cy.xpath("(//edl-icon[@icon='actions'])[1]").click({ force: true });
                cy.xpath("(//edl-menu-item//a[normalize-space()='Release Package'])[1]").click({ force: true });
                cy.xpath("(//input[@aria-label='Group'])[1]").should('be.visible').click({ force: true });
                cy.wait(2000);
                //const group = data.sposRequest.Inbound.Inbound_Stage[0].group;
                cy.log("Group: " + group);
                cy.xpath("(//div[@class='dropdown-item-container' and normalize-space()='" + group + "'])[1]").should('be.visible').click({ force: true });

                cy.xpath("//input[@aria-label='Release To']").clear().type(data.sposRequest.Inbound.Inbound_Stage[0].releaseTo);
                cy.xpath("(//input[@aria-label='Release Location'])[1]").clear().type(data.sposRequest.Inbound.Inbound_Stage[0].releaseLocation);
                cy.xpath("//button[contains(.,'Release')]").click({ force: true });
            });


        }

        //================Inbound Release=================//
        else if (data.sposRequest.Inbound.hasOwnProperty('Inbound_Release')) {
            cy.xpath("//div[@routerlink='./inbound']").click({ force: true });
            cy.log("Inbound tab clicked");
            cy.xpath("//edl-dashboard-card[@routerlink='./release']").click({ force: true });
            cy.log("Inbound Release clicked");
            cy.xpath("(//edl-icon[@icon='actions'])[1]").click({ force: true });
            cy.log("Inbound Release Actions clicked");
            cy.xpath("(//edl-menu-item//a[normalize-space()='Restage Package'])[1]").click({ force: true });
            cy.log("Restage Package clicked");
            cy.xpath("//input[@aria-label='Location']").clear().type(data.sposRequest.Inbound.Inbound_Release[0].location);
            cy.xpath("//span[normalize-space()='Stage Packages']").click({ force: true });
            cy.log("Recipient details entered and saved");

        }
    });
});


// Cypress.Commands.add('createAPIShipment_chk', (xmlname) => {
//   var y;
//   cy.readFile('cypress/resources/' + xmlname).then(val => {
//     cy.log("req is " + xmlname)
//     var result = cy.request({
//       method: 'POST',
//       url: 'https://wsdrt.idev.fedex.com:443/web-services',
//       headers: {
//         'Content-Type': 'text/xml',
//         'SOAPAction': 'http://fedex.com/ws/ship/v18/processShipment'
//       },
//       body: val
//     }).then(response => {
//       expect(response.status).to.eq(200)
//       var parser = new DOMParser();
//       var doc = parser.parseFromString(response.body, 'text/xml');
//     //   var x = doc.getElementsByTagName("TrackingNumber")[0].childNodes[0];
//     //   cy.log("The tracking number is>>" + x.nodeValue);
//     var trackingElem = doc.getElementsByTagName("TrackingNumber")[0];
// var trackingNumber = trackingElem && trackingElem.childNodes[0] ? trackingElem.childNodes[0].nodeValue : null;
// cy.log("The tracking number is>>" + (trackingNumber || 'NOT FOUND'));
//     // y = doc.getElementsByTagName("Value")[5].childNodes[0];
//     //   cy.log("The 1D barcode is" + y.nodeValue);
//     //   var z = doc.getElementsByTagName("Value")[4].childNodes[0];
//     //   cy.log("The 2D barcode is" + z.nodeValue);
//     var valueElems = doc.getElementsByTagName("Value");
// var oneBarcode = valueElems[5] && valueElems[5].childNodes[0] ? valueElems[5].childNodes[0].nodeValue : null;
// cy.log("The 1D barcode is " + (oneBarcode || 'NOT FOUND'));

// var twoBarcode = valueElems[4] && valueElems[4].childNodes[0] ? valueElems[4].childNodes[0].nodeValue : null;
// cy.log("The 2D barcode is " + (twoBarcode || 'NOT FOUND'));
//     // cy.writeFile('cypress/fixtures/barcodes.json', { one_barcode: y.nodeValue, two_barcode: z.nodeValue, tracking: x.nodeValue }).then(function () {
//     //     // location.reload();
//     //     return x.nodeValue;
//     //   })
//     cy.writeFile('cypress/fixtures/barcodes.json', {
//   one_barcode: oneBarcode,
//   two_barcode: twoBarcode,
//   tracking: trackingNumber
// }).then(function () {
//   // location.reload();
//   return trackingNumber;
// });
//     })
//   })
// });