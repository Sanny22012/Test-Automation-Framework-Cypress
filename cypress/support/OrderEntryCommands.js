import 'cypress-file-upload';

Cypress.Commands.add('click_CreateOrder', () => {
    //cy.get('edl-side-nav-item')
    //cy.get('edl-side-nav-item .flyout-items-container edl-flyout-menu-item a').should('contain.text',"Create Order").then(() => {
    //     cy.get('edl-side-nav-item .flyout-items-container edl-flyout-menu-item a').contains('Create Order').click()
    // })

    cy.get('edl-side-nav-item span.nav-item__title').contains('Print').click().then(() => {
        cy.get('edl-flyout-menu-item a').contains('Create Order').click().then(() => {
            cy.log("It is clicked on Print-> Create Order menu item")
            cy.url().then((currenturl) => {
                cy.log("This is current url: " + currenturl)
                if (currenturl.includes('dashboard')) {
                    var newurl = currenturl.replace("dashboard", "print-order-entry/print-products")
                    cy.log("After modified url: " + newurl)
                    //add {failOnStatusCode: false} will ignore the status because Cypress will stop the the run by any 40X status so with {failOnStatusCode: false} will told cypress to continue
                    //cy.visit(newurl, { failOnStatusCode: false })
                    cy.url().should('include', '/print-order-entry/print-products')
                }
            })
        })
    })


})
Cypress.Commands.add('select_Product', (jsonname, i) => {
    cy.fixture('/orderentry/jsons/' + jsonname).then(function (data) {
        if (data.productInfo[i].product_Name == 'Multi Sheet') {
            cy.get('div.product__title').contains("Custom & More", { matchCase: false }, { timeout: 10000 }).trigger('mouseover').click()
            // cy.get('edl-icon[icon="cart"]').trigger('mouseover').click()
        }
        else if (data.productInfo[i].product_Name == 'Posters') {
            cy.get('div.product__title').contains("Poster Prints", { matchCase: false }, { timeout: 10000 }).trigger('mouseover').click()
            // cy.get('edl-icon[icon="cart"]').trigger('mouseover').click()
        }
        else {
            cy.get('div.product__title', { timeout: 40000 }).contains(data.productInfo[i].product_Name, { matchCase: false }, { timeout: 10000 }).click()
        }
    })

})
Cypress.Commands.add('add_Customer', (jsonname) => {
    cy.fixture('/orderentry/jsons/' + jsonname).then(function (data) {
        let customerinfo = data.contactinfo[0]
        cy.enter_CustomerDetails(customerinfo)
    })

})
Cypress.Commands.add('enter_CustomerDetails', (customerinfo) => {
    cy.get('button.header__actions--btn').contains('Customer').click({ force: true })
    cy.get('div.customer-modal__content div>input[name="firstName"]').clear().type(customerinfo.firstName)
    cy.get('div.customer-modal__content div>input[name="lastName"]').clear().type(customerinfo.lastName)
    cy.get('div.customer-modal__content div>input[name="phoneNumber"]').clear().type(customerinfo.phoneNumber)
    //cy.get('div.customer-modal__content div>input[name="phoneExt"]').clear().type("")
    cy.get('div.customer-modal__content div>input[name="organization"]').clear().type(customerinfo.company)
    cy.get('div.customer-modal__button-group button').contains('Save').click({ force: true })

})
Cypress.Commands.add('edit_Customer', () => {
    cy.get('button.review-order-summary__edit-modal--btn.eyebrow-xsmall').contains('Edit').click().then(() => {
        cy.fixture('/orderentry/jsons/' + jsonname).then(function (data) {
            let customerinfo = data.contactinfo[1]
            cy.enter_CustomerDetails(customerinfo)
        })
    })


})

Cypress.Commands.add('add_DueDate', () => {
    cy.get('button.header__actions--btn').contains('Due Date').click({ force: true }).then(() => {
        cy.set_DueDate(7).then(() => {
            //Due Date UI validation
            /* cy.get('div.row.header__actions--datename-display h3').invoke('text').then((due_display_time) => {
                 expect(due_display_time.trim()).to.be.equal((month.substr(0, 3) + " " + todaydate.getDate() + "," + duetime).trim())
             })*/
        })
    })
})
Cypress.Commands.add('edit_DueDate', () => {
    cy.get('div.review-order-summary__due-date button').contains('Edit').click().then(() => {
        cy.set_DueDate(7).then(() => {
            //Edit Due Date UI validation
            cy.get('div.row.header__actions--datename-display h3').invoke('text').then((due_display_time) => {
                expect(due_display_time.trim()).to.be.equal((month.substr(0, 3) + " " + todaydate.getDate() + "," + duetime).trim())
            })
        })
    })

})

Cypress.Commands.add('set_DueDate', (noofdays) => {
    // sample format: Tuesday, January 5, 2021
    var todaydate = new Date();
    todaydate.setDate(todaydate.getDate() + noofdays);
    var weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    const locale = 'en-us';
    const month = todaydate.toLocaleString(locale, { month: 'long' });
    const day = todaydate.getDay();
    const date_day = todaydate.getDate()
    const requesteddate = weekdays[day] + ', ' + month + ' ' + todaydate.getDate() + ', ' + todaydate.getFullYear();
    var duetime

    cy.log("Today date : " + todaydate)
    cy.get('div.month-header div').invoke('text').then((currentmonth) => {
        cy.log("Current month is: " + currentmonth)
        cy.log("Requested date: " + requesteddate)
        let temp = [];
        temp = currentmonth.split(" ", 2);
        if (requesteddate.indexOf(temp[0]) == -1) {
            console.log("It is clicking on next month");
            cy.get('div.popout-calender div.month-header button.next_month').click({ force: true });
        }
        cy.get("div.popout-calender div.table-body tr td div[aria-label='" + requesteddate + "']").click({ force: true })
        cy.get('div.popout-calender div.time-container li').eq(2).invoke('text').then((time) => {
            duetime = time
            cy.get('div.popout-calender div.time-container li').eq(2).click({ force: true })

        })
        cy.get('button').contains('Save Due Date').click()

    })
})


Cypress.Commands.add('upload_File', (jsonname, i) => {
    cy.fixture('/orderentry/jsons/' + jsonname).then(function (data) {
        var file_name = data.documents[i].fileName
        var yourFixturePath = '/orderentry/uploadfiles/' + file_name;
        cy.get('div.upload-area').find("input[type='file']").attachFile(yourFixturePath)
        cy.get('body').then(($body) => {
            if ($body.find('div.project-file-item__inner-details:visible').length > 0) {
                cy.get('div.project-file-item__inner-details').its('length').then((len) => {
                    cy.log("Number of files uploaded in selected product " + len)
                    cy.get('div.project-file-item__inner-details').find('span').eq(len - 1).contains(file_name).then(() => {
                        cy.get('div.project-file-item__inner-details button').should('have.length', len)
                        cy.get('div.project-file-item__inner-details button').eq(len - 1).should('have.text', "Remove")
                    })
                })
            }
            else {
                cy.get('div.browse-recent-files-btn.browse-buttons').eq(1).click()
                cy.get('div.single-project-mgnt__files-area h2').should('be.visible')
                cy.get('div.available-file-item').each(($b, index, $list) => {
                    var file = $b.find('span').text()
                    // $b.find('edl-checkbox edl-icon[icon="check"]').should('not.be.disable')
                    if (file == file_name) {
                        cy.log("index name: " + index)
                        cy.contains('complete',{matchCase: false}).should('be.visible')
                        // cy.wrap($b).find('edl-checkbox').should('be.enabeld',{timeout:10000}).click()
                        cy.wait(1000)
                        cy.get('div.available-file-item').find('edl-checkbox edl-icon[icon="check"]').eq(index).should('not.be.disabled').click({ force: true })
                       cy.get('button').contains('Add to Project').click()
                    }

                })
            }

        })

    })
})
Cypress.Commands.add('click_Setup_Project', () => {
    cy.get('button').contains('Set Up Project', { timeout: 3000 }).should('be.enabled').click({ force: true })
    cy.get('edl-circle-spinner.spinner', { timeout: 10000 }).should('not.be.visible')

})

Cypress.Commands.add('click_Remove', (filename, boolval) => {
    cy.get('div.project-file-item__inner-details').each(($b, index, $li) => {
        var file = $b.find('span').text()
        if (file == filename) {
            cy.log("index name: " + index)
            cy.get('div.project-file-item__inner-details button').eq(index).should('have.text', "Remove").click()
            if (boolval == "Yes") {
                cy.get('div.workspace-confirm-remove button.confirm-btn-yes').eq(index + 2).click()
            } else {
                //cy.get('div.workspace-confirm-remove button.confirm-btn-yes').eq(index+2).click()
            }
        }
    })
    cy.get('div.project-file-item').contains('2_Page_8.5_11.xlsx').then(() => {
        cy.log("true")
    })

})

Cypress.Commands.add('change_ProductName', (newproductname) => {
    cy.get('button.workspace-project-header__edit-button').click().then(() => {
        cy.get('div.workspace-project-header__form-input input').clear().type(newproductname)
        cy.get('div.workspace-project-header__form-buttons button').contains('save').click()

    })

})

Cypress.Commands.add('file_Conversion', (jsonname, i) => {
    cy.fixture('/orderentry/jsons/' + jsonname).then(function (data) {
        cy.get('body').then(($body) => {
            if ($body.find('app-convert-normalization edl-radio-group:visible').length > 0) {
                cy.get('app-convert-normalization h2')
                    .should('be.visible')
                    .and('contain', 'Convert to Standard Size')
                cy.get('app-convert-normalization edl-radio-group div.radio-label').contains(data.documents[i].normalization).click()
                cy.get('button').contains('Continue').click()
                if (data.documents[i].normalization == "Don't convert - Keep this size") {
                    cy.get('app-convert-print-instructions textarea').clear().type('print instructions')
                    cy.get('button.instructions-continue-button').contains('Continue').click({ force: true })

                }
            }
            else if ($body.find('app-convert-normalization edl-dropdown:visible').length > 0) {
                cy.get('app-convert-normalization h2')
                    .should('be.visible')
                    .and('contain', 'Convert to Standard Size')
                cy.get('edl-dropdown[placeholder="Select an option"]').click().then(() => {
                    cy.get('edl-dropdown-item div').contains(data.documents[i].normalization, { matchCase: false }).click()
                    cy.get('button').contains('Continue').click()
                    if (data.documents[i].normalization == "Don't convert - Keep this size") {
                        cy.get('app-convert-print-instructions textarea').clear().type('print instructions')
                        cy.get('button.instructions-continue-button').contains('Continue').click({ force: true })

                    }

                })
            }

        })


    })
})
Cypress.Commands.add('select_PPT_Handout', (jsonname, i) => {
    cy.fixture('/orderentry/jsons/' + jsonname).then((data) => {
        cy.get('body').then(($body) => {
            if ($body.find('app-convert-ppt-settings .app-convert-ppt-settings:visible').length > 0) {
                cy.get('div.app-convert-ppt-settings__element-heading').invoke('text').then((txt) => {
                    expect(txt).to.equal(data.documents[i].fileName)
                })
                cy.get('div edl-icon[icon="' + data.documents[i].layout + '"]').click({ force: true })

                cy.get('button.app-convert-ppt-settings__element-next-button').then($btn => {
                    if ($btn.is('disabled')) {
                        cy.get('label > div.radio-label').contains(data.documents[i].layoutOrientation, { matchCase: false }).click({ force: true })
                    }
                })
                //cy.get('div.checkbox-label').contains('Frame Slides').check()
                cy.get('edl-checkbox.app-convert-ppt-settings__element-checkbox label').click()
                cy.get('button.app-convert-ppt-settings__element-next-button').click()


            }
        })
    })

})
