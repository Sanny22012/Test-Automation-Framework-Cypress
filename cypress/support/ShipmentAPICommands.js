Cypress.Commands.add('createAPIShipment', (xmlname) => {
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
      cy.writeFile('cypress/fixtures/rtship/barcodes.json', { one_barcode: y.nodeValue, two_barcode: z.nodeValue, tracking: x.nodeValue }).then(function () {
        // location.reload(); 
      })
    })
  })
})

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


Cypress.Commands.add('createMultipleShipment', (xmlname, count) => {
  var t = []
  var b = []
  for (var i = 0; i < count; i++) {
    cy.readFile('cypress/resources/' + xmlname).then(val => {
      cy.log("Request is " + xmlname)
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
        var x = doc.getElementsByTagName("TrackingNumber")[0].childNodes[0];
        cy.log("The tracking number is " + x.nodeValue);
        var y = doc.getElementsByTagName("Value")[5].childNodes[0];
        cy.log("The 1D barcode is " + y.nodeValue);
        //t[i] = y.nodeValue
        t.push(x.nodeValue);
        b.push(y.nodeValue)
      })
    })

  }

  cy.writeFile('cypress/fixtures/rtship/multiplebarcode.json', { one_barcode: b, trackingno: t })
})