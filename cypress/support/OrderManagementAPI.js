


Cypress.Commands.add('OrderMgmtAPIService', () => {
    var APIurl
    var level = Cypress.env('level');
    cy.fixture('./properties/properties.json').then((data) => {
        cy.log(data.fuse);
        for (let item of data.fuse) {
            if (level == item.level) {
              APIurl=item.NGAPI
               cy.log(APIurl)
            }
        }
    });
    cy.fixture('OrderMgmt\\ExecuteFunction.json').then(function (data) {
        for (let i = 0; i < data.testcases.length; i++) {
            var jsonrequestfile = data.testcases[i].file + "_request.json";
            var requestpath = "OrderMgmt\\Request\\" + jsonrequestfile;
            cy.fixture(requestpath).then(myFixture => {
                

                cy.request({
                    method: 'POST',
                    //url: 'https://apibase.idev.fedex.com/order/fedexoffice/v1/orders',
                    url: APIurl,
                    body: myFixture,
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer l7xx4b4fa6f5dd154474ab540904a4753a7a'
                    },
                })
            }).then((response) => {
                cy.log(response.body)
                cy.writeFile('E:\\fuse-shipping-automation\\cypress\\fixtures\\OrderMgmt\\Response\\' + data.testcases[i].file + '_response.json', response.body)
            })
        }

    })

})