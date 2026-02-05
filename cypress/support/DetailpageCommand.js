//import 'cypress-iframe'

Cypress.Commands.add('select_action', (action_no) => {
    cy.get('.action-icon-job').click()
    if (action_no == 6) {
        cy.get('.style-menu > :nth-child(' + action_no + ') > a').click()
    }
    else {
        cy.get('.style-menu > :nth-child(' + action_no + ')').click()
    }



})

// 


Cypress.Commands.add('force_complete_popupbox', () => {
    const { softAssert, softExpect } = chai;
    cy.get('.force_complete_title').invoke('text').then((value) => {
        softExpect(value).to.eq("Force Complete")
    })
    cy.get('.force_complete_content').invoke('text').then((value) => {
        softExpect(value).to.eq("Are you sure you want to complete this order?")
    })
    cy.get('.force_complete_button-group > [secondary=""]').invoke('text').then((value) => {
        softExpect(value).to.eq("NO, CANCEL")
    })
    cy.get('.force_complete_button-group > .complete_button').invoke('text').then((value) => {
        softExpect(value).to.eq("YES, COMPLETE ORDER")
    })
})
Cypress.Commands.add('Nobutton_functionality', (action) => {
    const { softAssert, softExpect } = chai;
    switch (action) {
        case "forcecomplete":
            cy.get('.force_complete_button-group > [secondary=""]').click()
            break;
        case "cancel":
            cy.get('.cancel_order_button-group > [secondary=""]').click()
            break;

        case "redo":
            cy.get('.redo_button-group > [secondary=""]').click()
            break;


    }

    cy.xpath('//div[@ng-reflect-set-focused="false"]').should('be.exist');
})
Cypress.Commands.add('force_complete_yesbutton', () => {
    const { softAssert, softExpect } = chai;
    cy.get('.force_complete_button-group > .complete_button').click()

    cy.wait(2000)


})
var store
Cypress.Commands.add('action_sucess_message', (action) => {
    const { softAssert, softExpect } = chai;

    cy.get('.location-gtn > strong').invoke('text').then((value) => {
        store = value;
    })

    cy.get('.alerts__description').invoke('text').then((value) => {

        switch (action) {
            case "forcecomplete":
                {
                    softExpect(value).to.eq("The order at store " + store + " was successfully completed")
                    break;
                }

            case "cancel":
                {
                    softExpect(value).to.eq("Order " + jobGTN + " at store " + store + " has been cancelled")
                    break;
                }
            case "resend":
                {
                    cy.log(value)
                    break;
                }

            case "redo":
                {
                    softExpect(value).to.eq("A new job has been scheduled as a redo at Store " + store)
                    break;
                }




        }
    })


})
let rowCount
Cypress.Commands.add('count_joblines', () => {

    cy.get(".ng-star-inserted > edl-table-row").its('length').then((size) => {
        rowCount = size
        cy.log("size is " + size)

    });

})
//1612179450540
Cypress.Commands.add('status_at_detailscreen', (status) => {
    const { softAssert, softExpect } = chai;

    cy.log("rowCountis " + rowCount)
    cy.wait(5000)
    for (let i = 1; i <= rowCount; i++) {
        cy.xpath("//div[@class='ng-star-inserted']//edl-table-row[" + i + "]//edl-table-column[@class='status']//div").invoke('text').then((value) => {
            softExpect(value).to.eq(status)
        })
    }
})

Cypress.Commands.add('navigate_back', () => {

    cy.get('.header__back-link').click()
    cy.wait(5000)

})
Cypress.Commands.add('status_at_searchscreen_order_line', (status) => {
    const { softAssert, softExpect } = chai;

    cy.xpath("//div[@class='table-column-overflow status-value']").invoke('text').then((value) => {
        softExpect(value.toUpperCase()).to.eq(status)

    })

})
Cypress.Commands.add('expand_drilldown', () => {
    cy.get('.productline-icon').click()

})
Cypress.Commands.add('status_at_searchscreen_drilldown', (status) => {
    const { softAssert, softExpect } = chai;
    cy.log("rowCountis " + rowCount)
    cy.wait(5000)
    for (let i = 1; i <= rowCount; i++) {
        cy.xpath("//edl-table-element[@class='show-product-detail']/div/div[1]/edl-table-row[" + i + "]//edl-table-column[4]").invoke('text').then((value) => {
            softExpect(value).to.eq('STATUS' + status)
        })
    }
})

var jobGTN
Cypress.Commands.add('capture_JobGTN', () => {
    cy.get('.release-value').invoke('text').then((value) => {
        jobGTN = value
    })
})
Cypress.Commands.add('cancel_modal_popup', () => {
    const { softAssert, softExpect } = chai;
    cy.get('.cancel_order_content').invoke('text').then((value) => {
        softExpect(value).to.eq('Are you sure you want to cancel')
    })
    cy.get('.cancel_order_number > strong').invoke('text').then((value) => {
        softExpect(value).to.eq('Order ' + jobGTN)
    })

    cy.get('form.ng-valid > .input-block > .ng-untouched > .form-group > .ng-star-inserted').invoke('text').then((value) => {
        softExpect(value).to.eq('ADDITIONAL INFORMATION(OPTIONAL)')
    })
    cy.get('.subtext').invoke('text').then((value) => {
        softExpect(value).to.eq(' 2000 characters left ')
    })
    cy.get('.cancel_order_button-group > [secondary=""]').invoke('text').then((value) => {
        softExpect(value).to.eq('NO, KEEP ORDER')
    })
    cy.get('.cancel_order_button-group > .complete_button').invoke('text').then((value) => {
        softExpect(value).to.eq('YES, CANCEL')
    })
    cy.get('.cancel_order_button-group > .complete_button').should('be.disabled')
})

Cypress.Commands.add('cancel_reason_dropdown_button_enable', () => {


    cy.get('select').select('RC1001').should('have.value', 'RC1001')
    cy.get('select').select('RC1002').should('have.value', 'RC1002')
    cy.get('select').select('RC1003').should('have.value', 'RC1003')
    cy.get('.cancel_order_button-group > .complete_button').should('be.enabled')

})
Cypress.Commands.add('cancel_Yes_button', () => {
    const { softAssert, softExpect } = chai;
    cy.get('select').select('RC1001').should('have.value', 'RC1001')
    var note = "cancelling notes due to customer request has been made @OMS order-This order is getting cancelled through automation framework"
    var notsize = note.length
    cy.xpath('//textarea[@aria-label="ADDITIONAL INFORMATION(OPTIONAL)"]').type(note)
    var rem = 2000 - notsize
    cy.get('.subtext').invoke('text').then((value) => {
        softExpect(value).to.eq(' ' + rem + ' characters left ')
    })
    cy.get('.cancel_order_button-group > .complete_button').click()

})
Cypress.Commands.add('switch_activity_tab', () => {
    cy.get('#edl-tab-header-generated-1').click()


})


Cypress.Commands.add('Activity_validation', (action) => {
    const { softAssert, softExpect } = chai;
    var moment = require('moment');
    var currentdayname=moment().format('dddd');  
    switch (action) {
        case "cancel":
            {
                cy.get(':nth-child(1) > .left-column > .activity-type').invoke('text').then((value) => {
                    softExpect(value).to.eq(' CANCELLED ')
                })
                cy.get(':nth-child(1) > .left-column > .store-id').invoke('text').then((value) => {
                    softExpect(value).to.eq(store)
                })
                cy.get(':nth-child(1) > .right-column > .activity-description').invoke('text').then((value) => {
                    softExpect(value).to.eq("5250631 canceled the order.")
                })
                cy.get('.cancel-reason').invoke('text').then((value) => {
                    softExpect(value).to.eq("Customer Request")
                })
                break;

            }

        case "resend":
            {
                cy.get(':nth-child(2) > .left-column > .activity-type').invoke('text').then((value) => {
                    softExpect(value).to.eq(' TICKET RESENT ')
                })
                cy.get(':nth-child(2) > .right-column > .activity-description').invoke('text').then((value) => {
                    softExpect(value).to.eq('5250631 resent the job ticket to store.')
                })
                break;
            }

        case "redo":
            {
                cy.get(':nth-child(1) > .left-column > .activity-type').invoke('text').then((value) => {
                    softExpect(value).to.eq(' ORDER REDO ')
                })
                cy.get(':nth-child(1) > .right-column > .activity-description').invoke('text').then((value) => {
                    softExpect(value).to.eq('5250631 scheduled this order to be redone.')
                })
                cy.get('.activity-reason-small').invoke('text').then((value) => {
                    softExpect(value).to.eq('Redoing this order through automation toll @!@#$%%^&&***(())')
                })
                cy.get(':nth-child(1) > .right-column > .date-sub-heading').invoke('text').then((value) => {
                    softExpect(value).to.eq(currentdayname.substring(0,3)+", "+currentdate+" ")
                })
                break;
            }

    }




})
var currentdate
Cypress.Commands.add('capture_currentdate', () => {
    var moment = require('moment');
    var currdate = moment().format('lll');
    //cy.log(currdate)
    var currdateArr = []
    currdateArr = currdate.split(" ")
    currentdate = currdateArr[0] + " " + currdateArr[1] + " " + currdateArr[3] + " " + currdateArr[4]
    // cy.log(currentdate)
})
Cypress.Commands.add('navigate_invoice_screen', () => {

    cy.get('#edl-tab-header-generated-2').click()

})
Cypress.Commands.add('cancel_invoice_screen', () => {
    const { softAssert, softExpect } = chai;

    cy.get('.info-sub-cost > .font-amount-due').invoke('text').then((value) => {
        softExpect(value).to.eq("0.00")
    })

    cy.get('.invoice-order-refund').should('be.disabled')



})

Cypress.Commands.add('new_line_status', (status) => {
    const { softAssert, softExpect } = chai;
    for (let i = 1; i <= rowCount; i++) {
        cy.xpath("//div[@class='production-info-details']//div[@class='ng-star-inserted'][2]//edl-table-row[" + i + "]//edl-table-column[@class='status']//div").invoke('text').then((value) => {
            softExpect(value).to.eq(status)
        })
    }
})
var actvityno
Cypress.Commands.add('count_activity', () => {

    cy.get(".activity-container > .row activity-row ").its('length').then((size) => {
        actvityno = size
        cy.log("size is " + actvityno)

    });

})


Cypress.Commands.add('reassign_header', () => {
    const { softAssert, softExpect } = chai;
    cy.wait(5000)
    cy.get('.header__title').invoke('text').then((value) => {
        softExpect(value).to.eq("Reassign Order " + jobGTN)
        cy.wait(120000)
    })

})

Cypress.Commands.add('enter_location', (text) => {


    cy.get('input[id^="custom-input-"]').type(text).type('{enter}').trigger('input')

})

Cypress.Commands.add('redo_modalbox', () => {

    const { softAssert, softExpect } = chai;
    cy.get('.redo_title').invoke('text').then((value) => {
        softExpect(value).to.eq("Redo")
    })
    cy.get('.redo_content').invoke('text').then((value) => {
        softExpect(value).to.eq("Enter a reason for redoing this job and any additional print instructions")
    })
    cy.get('.additional_redo_box > .form-group > .ng-star-inserted').invoke('text').then((value) => {
        softExpect(value).to.eq("REASON FOR REDO")
    })
    cy.get('.form-group > textarea[aria-label="REASON FOR REDO"]').invoke('attr', 'placeholder').then((value) => {
        softExpect(value).to.eq("Reason ex.: Half of the customer’s flyers were misprinted.  Reprint instructions ex.: Only reprint 10 copies of the flyers. ")
    })
    cy.get('.redo_button-group > [secondary=""]').invoke('text').then((value) => {
        softExpect(value).to.eq("CANCEL")
    })
    cy.get('.redo_button-group > [secondary=""]').should('be.enabled')
    cy.get('.redo_button-group > .complete_button').invoke('text').then((value) => {
        softExpect(value).to.eq("REDO")
    })
    cy.get('.redo_button-group > .complete_button').should('be.disabled')
    cy.get('.form-group > textarea[aria-label="REASON FOR REDO"]').type("Redoing this order through automation toll @!@#$%%^&&***(()) ")
    cy.get('.redo_button-group > .complete_button').should('be.enabled')
})



Cypress.Commands.add('redo_yesButton', () => {

    const { softAssert, softExpect } = chai;
    cy.get('.form-group > textarea[aria-label="REASON FOR REDO"]').type("Redoing this order through automation toll @!@#$%%^&&***(()) ")
    cy.get('.redo_button-group > .complete_button').click()

})

Cypress.Commands.add('switch_detailscreen', () => {


    cy.get('#edl-tab-header-generated-0').click()

})
Cypress.Commands.add('addedNotes_action', (action) => {
    const { softAssert, softExpect } = chai;
    cy.get(':nth-child(1) > .message-info > .message').invoke('text').then((value) => {

        switch (action) {

            case "redo":
                softExpect(value).to.eq("Redoing this order through automation toll @!@#$%%^&&***(())")
                break;

        }

    })
})
Cypress.Commands.add('Notes_timeAndUsername', () => {

    const { softAssert, softExpect } = chai;
    cy.get(':nth-child(1) > .message-info >.name').invoke('text').then((value) => {
        softExpect(value).to.eq("5250631 ")
    })
    cy.get(':nth-child(1) > .message-info > .date').invoke('text').then((value) => {
        softExpect(value).to.eq(currentdate)


    })

})


Cypress.Commands.add('expand_prodDrilldown', () => {
    cy.get('.icon-desc').click()
})



