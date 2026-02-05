//import OutputJsonParse from 'E:/fuse-shipping-automation/cypress/support/OutputJsonParse.js'
//const InvoiceJson_1 = require('E:/fuse-shipping-automation/cypress/support/OutputJsonParse.js');


Cypress.Commands.add('loginOSC', () => {

    
    cy.get('#username').type("5250631")
    cy.get('#password').type("5250631")
    cy.get('#submit').click()

})
// Cypress.Commands.add('loginOktaApiFuse', () => {
//     cy.loginOktaApiFuse();
//     cy.visit('https://fuse-order-entry-test.devapp.paas.fedex.com/oe/login')
//     //cy.wait(90000);
//     cy.get('body').find('#custom-input-0',{timeout:150000}).should('be.visible')   
//     cy.log("Login Done");
//     cy.get('#custom-input-0').type('PLNAA')
//     cy.wait(2000)
//     cy.get('button').click()

// })

Cypress.Commands.add('selectorderManagement', () => {
    cy.get('a > div').click()
})

Cypress.Commands.add('validateHeader', () => {
    const { softAssert, softExpect } = chai;

    cy.get('h2[class="header__title ng-star-inserted"]').invoke('text').then((text) => {

        softExpect(text).to.eq("Order Management");
    })


})

Cypress.Commands.add('validateSearchDropdown', () => {

    cy.get('#custom-dropdown-0').should('have.value', 'Name')
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-0 > .dropdown-item-container').should('have.text', 'Job Number ')
    cy.get('#custom-dropdown-0-1 > .dropdown-item-container').should('have.text', 'Order Number ')
    cy.get('#custom-dropdown-0-2 > .dropdown-item-container').should('have.text', 'Name ')
    cy.get('#custom-dropdown-0-3 > .dropdown-item-container').should('have.text', 'Phone ')
    cy.get('#custom-dropdown-0-4 > .dropdown-item-container').should('have.text', 'Store ')
})

Cypress.Commands.add("validatesearchOptions_placeholders", () => {
    cy.get('#custom-dropdown-0-0 > .dropdown-item-container').click()
    cy.get('.input-wrapper > #order-input').invoke('attr', 'placeholder').should('contain', 'Enter the 16 digit job number')
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-1 > .dropdown-item-container').click()
    cy.get('.input-wrapper > #order-input').invoke('attr', 'placeholder').should('contain', 'Enter the 16 digit order number')
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-2 > .dropdown-item-container').click()
    cy.get('.input-wrapper > #order-input').invoke('attr', 'placeholder').should('contain', 'Enter the first and last name')
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-3 > .dropdown-item-container').click()
    cy.get('.phoneno-container > #phone-number').invoke('attr', 'placeholder').should('contain', '(___) ___-____')
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-4 > .dropdown-item-container').click()
    cy.get('.input-wrapper > #order-input').invoke('attr', 'placeholder').should('contain', 'Enter store number')

})
var enddate
var pastDate
Cypress.Commands.add("validate_calendarsdaterange", () => {
    const { softAssert, softExpect } = chai;
    var today = new Date();
    var dd = ("0" + today.getDate()).slice(-2)
    //var mm = ("0" + (today.getMonth() + 1)).slice(-2)
    var mm = today.getMonth() + 1
    var yyyy = today.getFullYear();
    enddate = mm + '/' + dd + '/' + yyyy;


    pastDate = today.getDate() - 14;
    today.setDate(pastDate);
    var dd = ("0" + today.getDate()).slice(-2)
    //var mm =("0" + (today.getMonth() + 1)).slice(-2)
    var mm = today.getMonth() + 1
    var yyyy = today.getFullYear();
    var startdate = mm + '/' + dd + '/' + yyyy;

    cy.get('.field-container > #dateRange').invoke('val').then((value) => {
        cy.log(value)
        softExpect(value).to.eq(startdate + " — " + enddate)
    })
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-2 > .dropdown-item-container').click()
    cy.get('.field-container > #dateRange').invoke('val').then((value) => {
        cy.log(value)
        softExpect(value).to.eq(startdate + " — " + enddate)
    })
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-3 > .dropdown-item-container').click()
    cy.get('.field-container > #dateRange').invoke('val').then((value) => {
        cy.log(value)
        softExpect(value).to.eq(startdate + " — " + enddate)
    })

})

Cypress.Commands.add('order_search', (Tc_No) => {
    cy.fixture('OrderMgmt\\Response\\' + Tc_No + '_response.json').then(function (data) {
        cy.xpath('//input[@role="combobox"]').click()
        cy.xpath('//div[@class="options-panel"]//edl-dropdown-item[2]//div').click()
        cy.log(data.output)
        cy.get('#order-input').type(data.output.orderGTN)

        cy.get('.search__button > edl-icon').click()
        cy.wait(5000)
        cy.get('.cross-icon').click()

    })


})
var orderdatedisplay
var firdate
var todaydate

Cypress.Commands.add('name_search', () => {
    const { softAssert, softExpect } = chai;
    var totalarr = [];
    var totalRecords
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-2 > .dropdown-item-container').click()
    cy.get('#order-input').type("kalyani Pydi")
    cy.get('.search__button > edl-icon').click()
cy.wait(15000)
    cy.get('.search-result').invoke('text').then((value) => {
        totalarr = value.split(" ")
        totalRecords = totalarr[0]

        for (let i = 1; i <= totalRecords; i++) {
            cy.xpath('//edl-table-row[' + i + ']//edl-table-column[@heading="CUSTOMER"]//a').invoke('text').then((custname) => {
                softExpect(custname).to.eq("Kalyani Pydi")
            })


            cy.xpath('//edl-table-row[' + i + ']//edl-table-column[@heading="ORDER DATE"]').invoke('text').then((datevalue) => {
                var moment = require('moment');
                let dispdate = moment(datevalue).format();
                var today = new Date();
                let ordeDate = dispdate.toString().substring(5, 10) + "-2021";
                orderdatedisplay = Date.parse(ordeDate);
                todaydate = Date.parse(enddate);
                firdate = Date.parse(pastDate);
                softExpect(orderdatedisplay <= todaydate && orderdatedisplay >= firdate).to.be.true

            })

        }


    })

    cy.get('.cross-icon').click()

})
Cypress.Commands.add('phone_search', () => {
    const { softAssert, softExpect } = chai;
    var totalarr = [];
    var totalRecords
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-3 > .dropdown-item-container').click()
    cy.get('.phoneno-container > #phone-number').type("7896541230")
    cy.get('.search__button > edl-icon').click()
    cy.wait(15000)
    cy.get('.search-result').invoke('text').then((value) => {
        totalarr = value.split(" ")
        totalRecords = totalarr[0]

        for (let i = 1; i <= totalRecords; i++) {
            cy.xpath("//edl-table-row[" + i + "]//edl-table-column[@heading='CUSTOMER']//div//span").invoke('text').then((phonenumber) => {
                softExpect(phonenumber).to.eq("(789) 654-1230")
            })
            cy.xpath('//edl-table-row[' + i + ']//edl-table-column[@heading="ORDER DATE"]').invoke('text').then((datevalue) => {


                softExpect(orderdatedisplay <= todaydate && orderdatedisplay >= firdate).to.be.true

            })

        }

    })

    cy.get('.cross-icon').click()

})
Cypress.Commands.add('store_search', () => {
    const { softAssert, softExpect } = chai;
    var totalarr = [];
    var totalRecords
    cy.get('#custom-dropdown-0').click()
    cy.get('#custom-dropdown-0-4 > .dropdown-item-container').click()
    cy.get('.input-wrapper > #order-input').type("9924")
    cy.get('.search__button > edl-icon').click()
    cy.wait(15000)
    cy.get('.search-result').invoke('text').then((value) => {
        totalarr = value.split(" ")
        totalRecords = totalarr[0]

        for (let i = 1; i <= totalRecords; i++) {
            cy.xpath('//edl-table-row[' + i + ']//edl-table-column[@heading="LOCATION"]//div').invoke('text').then((store) => {
                softExpect(store).to.eq("9924")
            })
            cy.xpath('//edl-table-row[' + i + ']//edl-table-column[@heading="ORDER DATE"]').invoke('text').then((datevalue) => {


                softExpect(orderdatedisplay <= todaydate && orderdatedisplay >= firdate).to.be.true

            })

        }

    })

    cy.get('.cross-icon').click()

})


Cypress.Commands.add('order_search_header_validation', () => {
    const { softAssert, softExpect } = chai;
    cy.get('h3').invoke('text').then((value) => {
        softExpect(value).to.eq("Search Results")
    })
    cy.get('.order-column > .column-title > .column-heading').invoke('text').then((value) => {
        softExpect(value).to.eq("ORDER NUMBER")
    })
    cy.get('.customer-column > .column-title > .column-heading').invoke('text').then((value) => {
        softExpect(value).to.eq("CUSTOMER")
    })
    cy.get('.status-column > .column-title > .column-heading').invoke('text').then((value) => {
        softExpect(value).to.eq("STATUS")
    })
    cy.get('.due-date-column > .column-title > .column-heading').invoke('text').then((value) => {
        softExpect(value).to.eq(" DUE DATE")
    })
    cy.get('.location-column > .column-title').invoke('text').then((value) => {
        softExpect(value).to.eq(" LOCATION ")
    })
    cy.get('.notes-column > .column-title').invoke('text').then((value) => {
        softExpect(value).to.eq(" NOTES ")
    })
    cy.get('.order-date-column > .column-title > .column-heading').invoke('text').then((value) => {
        softExpect(value).to.eq(" ORDER DATE")
    })


    })
 
Cypress.Commands.add('notes_container_validation', (Tc_No) => {
    const { softAssert, softExpect } = chai;

    cy.fixture('OrderMgmt\\Response\\' + Tc_No + '_response.json').then(function (data) {
        cy.get('#custom-dropdown-0').click()
        cy.get('#custom-dropdown-0-1 > .dropdown-item-container').click()

        cy.get('.input-wrapper > #order-input').type(data.output.orderGTN)
        cy.get('.search__button > edl-icon').click()


        cy.wait(5000)
        cy.get('.note-container').click()
        cy.wait(2000)
        cy.xpath("//div[@class='information']/span[@class='id']").invoke('text').then((value) => {
            softExpect(value).to.eq("# " + data.output.orderGTN)

        })
        cy.get('textarea').type("Note1")
        cy.get('.cancel-button').should('be.enabled')
        cy.get('.send-button').should('be.enabled')

        
        cy.get('.cancel-button').click()
        cy.get('.confirmation > .header').invoke('text').then((value) => {
            softExpect(value).to.eq("Are you sure?")
        })
        cy.get('.confirmation >.message').invoke('text').then((value) => {
            softExpect(value).to.eq(" Cancelling this message will delete the information you have entered. ")

        })
        cy.get('.close-button').should('be.enabled')
        cy.get('.return-button').should('be.enabled')
        cy.get('.return-button').click()
        cy.get('textarea').invoke('val').then((value) => {
            softExpect(value).to.eq("Note1")
        })
        cy.get('.cancel-button').click()
        cy.get('.close-button').click()
        cy.get('textarea').invoke('val').then((value) => {
            softExpect(value).to.eq('')
        })
        cy.get('textarea').type("Notes2")
        cy.get('.send-button').click()
        cy.wait(5000)
        cy.get(':nth-child(1) > .message-info > .message').invoke('text').then((value) => {
            softExpect(value).to.eq("Notes2")
        })


    })
})

Cypress.Commands.add('navigate_detailscreen', () =>{
    
    cy.get('.order-number').click()
    cy.wait(5000)
})

Cypress.Commands.add('order_search_after_action', (Tc_No) => {
    cy.fixture('OrderMgmt\\Response\\' + Tc_No + '_response.json').then(function (data) {
        cy.xpath('//input[@role="combobox"]').click()
        cy.xpath('//div[@class="options-panel"]//edl-dropdown-item[2]//div').click()
        cy.log(data.output)
        cy.get('#order-input').type(data.output.orderGTN)
        cy.wait(180000)
        cy.get('.search__button > edl-icon').click()
        cy.wait(5000)
        cy.get('.cross-icon').click()

    })
})

//order search field validation start here 
Cypress.Commands.add('order_search_field_validation', (Tc_No) => {
    const { softAssert, softExpect } = chai;
    cy.fixture('OrderMgmt\\Response\\' + Tc_No + '_response.json').then(function (data) {
      
        cy.get('.order-number').invoke('text').then((value) => {
            softExpect(value).to.eq(data.output.orderGTN)
        })

    })
    cy.fixture('OrderMgmt\\Request\\' + Tc_No + '_request.json').then(function (data) {
      
        cy.get('.customer').invoke('text').then((value) => {
            softExpect(value).to.eq(data.order.orderContact.firstName+" "+data.order.orderContact.lastName)
        })
        cy.get('.phone').invoke('text').then((value) => {
            softExpect(value).to.eq(data.order.orderContact.phone)
        })

    })
    

    

})
//order search field validation end here 














