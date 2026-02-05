Cypress.Commands.add('select_Size', (expectedSize) => {
    cy.get('edl-accordion#Size .accordion-list__selected-choice').invoke('text').then((actualSize) => {
        if (actualSize.trim() != expectedSize.trim()) {
            cy.log("Actual size: " + actualSize)
            cy.log("Expected size: " + expectedSize)
            cy.get('edl-accordion#Size button[aria-label="Edit Size"]').click().then(() => {
                cy.get('edl-accordion#Size div.choice__label-text').contains(expectedSize.trim()).click()
                cy.get('edl-accordion#Size button[aria-label="Close Size"]').click({ force: true })
            })

        }
    })
})
Cypress.Commands.add('select_Paper', (expectedPaper, expectedType) => {
    cy.get('edl-accordion#Paper .accordion-list__selected-choice').invoke('text').then((actualPaper) => {
        if (actualPaper.trim() != expectedPaper.trim()) {
            cy.log("Actual paper: " + actualPaper)
            cy.log("Expected paper: " + expectedPaper)
            cy.get('edl-accordion#Paper button').contains('Edit', { matchCase: false }).click().then(() => {
                cy.get('edl-accordion#Paper').find('edl-accordion-list').each(($opt, index, $li) => {
                    var type = $opt.find('.accordion-head div.accordion-list__choicegroup-label').text()
                    if (type.trim() == expectedType.trim()) {
                        $opt.find('.accordion-head div.accordion-list__choicegroup-label').click()
                        cy.get('edl-accordion#Paper edl-accordion-list:nth-of-type(' + (index + 1) + ') .accordion-body .choice__label-text')
                            .contains(expectedPaper.trim(), { matchCase: false }).click()
                        cy.get('edl-accordion#Paper button').contains('Close', { matchCase: false }).click({ force: true })
                    }

                })
            })
        }
    })
})

Cypress.Commands.add('select_Color', (expectedColor) => {
    cy.get('edl-accordion[id="Color/Black & White"] .accordion-list__selected-choice').invoke('text').then((actualColor) => {
        if (actualColor.trim() != expectedColor.trim()) {
            cy.log("Actual color: " + actualColor)
            cy.log("Expected color: " + expectedColor)
            cy.get('edl-accordion[id="Color/Black & White"] button[aria-label="Edit Color/Black & White"]').click().then(() => {
                cy.get('edl-accordion[id="Color/Black & White"] div.choice__label-text').contains(expectedColor, { matchCase: false }).click()
                cy.get('edl-accordion[id="Color/Black & White"] button').contains('Close', { matchCase: false }).click({ force: true })
            })

        }
    })
})
Cypress.Commands.add('select_Sides', (expectedSides) => {
    cy.get('body').then(($body) => {
        if ($body.find('edl-accordion#Sides:visible').length > 0) {
            cy.get('edl-accordion#Sides .accordion-list__selected-choice').invoke('text').then((actualSides) => {
                if (actualSides.trim() != expectedSides.trim()) {
                    cy.log("Actual sides: " + actualSides)
                    cy.log("Expected sides: " + expectedSides)
                    cy.get('edl-accordion#Sides button').contains('Edit', { matchCase: false }).click().then(() => {
                        cy.get('edl-accordion#Sides div.choice__label-text').contains(expectedSides, { matchCase: false }).click()
                        cy.get('edl-accordion#Sides button').contains('Close', { matchCase: false }).click({ force: true })
                    })

                }
            })

        }
    })

})
Cypress.Commands.add('select_Orientation', (expectedOrie) => {
    cy.get('edl-accordion#Orientation .accordion-list__selected-choice').invoke('text').then((actualOrie) => {

        if (actualOrie.trim() != expectedOrie.trim()) {
            cy.log("Actual Orientation: " + actualOrie)
            cy.log("Expected Orientation: " + expectedOrie)
            cy.get('edl-accordion#Orientation button').contains('Edit', { matchCase: false }).click().then(() => {
                cy.get('edl-accordion#Orientation div.choice__label-text').contains(expectedOrie.trim(), { matchCase: false }).click()
                cy.get('edl-accordion#Orientation button').contains('Close', { matchCase: false }).click({ force: true })
            })

        }
    })
})
Cypress.Commands.add('select_PaperType', (expectedType) => {
    cy.get('edl-accordion[id="Paper Type"] .accordion-list__selected-choice').invoke('text').then((actualType) => {
        if (actualType.trim() != expectedType.trim()) {
            cy.get('edl-accordion[id="Paper Type"] button').contains('Edit', { matchCase: false }).click().then(() => {
                cy.get('edl-accordion[id="Paper Type"] div.choice__label-text').contains(expectedType, { matchCase: false }).click({ force: true })
                cy.get('edl-accordion[id="Paper Type"] button').contains('Close', { matchCase: false }).click({ force: true })
            })

        }
    })
})




Cypress.Commands.add('select_PrintProperties', (jsonname, i) => {
    //read printproperties keys one by one
    cy.fixture('/orderentry/jsons/' + jsonname).then(function (data) {
        if (data.productInfo[i].hasOwnProperty('printProperties')) {
            //Click on Print Properties label
            cy.get('edl-accordion[id="Print Properties"]').click()
            let printOptions = data.productInfo[i].printProperties
            let key
            for (key in printOptions) {
                switch (key) {
                    case "size":
                        cy.select_Size(printOptions.size);
                        break;

                    case "paper":
                        if (printOptions.paper.hasOwnProperty('paper')) {
                            cy.select_Paper(printOptions.paper.paper, printOptions.paper.type);
                        }
                        else {
                            cy.select_PaperType(printOptions.paper.type);
                        }
                        break;

                    case "color":
                        cy.select_Color(printOptions.color);
                        break;

                    case "sides":
                        cy.select_Sides(printOptions.sides);
                        break;

                    case "orientation":
                        let expectedChoice = printOptions.orientation
                        if (data.productInfo[i].product_Name.includes('Poster')) {
                            if (expectedChoice == 'Portrait ') {
                                expectedChoice = 'Vertical';

                            }
                            else if (expectedChoice == 'Landscape ') {
                                expectedChoice = 'Horizontal';

                            }
                        }
                        cy.select_Orientation(expectedChoice);
                        break;
                }

            }

        }
    })
})
Cypress.Commands.add('select_FinishingProperties', (jsonname, i) => {
    //read printproperties keys one by one
    cy.fixture('/orderentry/jsons/' + jsonname).then(function (data) {
        if (data.productInfo[i].hasOwnProperty('finishingProperties')) {
            let finishOptions = data.productInfo[i].finishingProperties
            //  if (finishOptions.length > 0) {
            //Click on Finishing Properties label
            cy.get('edl-accordion h3').contains('Finishing').click()
            let key

            for (key in finishOptions) {
                switch (key) {
                    case "binding":
                        cy.get('edl-accordion[id="Binding & Stapling"] div.accordion-list__selected-choice').invoke('text').then((selectedChoice) => {
                            if (finishOptions.binding.type.trim() !== selectedChoice.trim()) {
                                if (finishOptions.binding.type.trim() == 'Coil' || finishOptions.binding.type.trim() == 'Comb') {
                                    cy.select_BindingCovers(finishOptions.binding)
                                }

                                else if (finishOptions.binding.type.trim() == '3-Ring Binder') {
                                    cy.select_3RingBinder(finishOptions.binding)
                                }

                            }

                        })

                        break;

                    case "stapling":
                        cy.select_Stapling(finishOptions.stapling)
                        break;


                    case "cutting":
                        cy.select_Cutting(finishOptions.cutting)
                        break;

                    case "lamination":
                        cy.select_Lamination(finishOptions.lamination)
                        break;

                    case "folding":
                        cy.select_Folding(finishOptions.folding)
                        break;

                    case "holePunching":
                        cy.select_HolePunching(finishOptions.holePunching);
                        break;

                    case "mounting":
                        cy.select_Mounting(finishOptions.mounting)
                        break;

                    case "grommets":
                        cy.select_Grommets(finishOptions.grommets)
                        break;

                }

            }

            // }

        }
    })
})


Cypress.Commands.add('select_HolePunching', (holepunchingInfo) => {
    cy.get('edl-accordion[id="Hole Punching"] div.accordion-list__selected-choice').invoke('text').then((actualChoice) => {
        if (actualChoice.trim() !== holepunchingInfo.trim()) {
            cy.log("hole punching")
            cy.get('edl-accordion[id="Hole Punching"] div.accordion-list__feature-label').click();
            cy.get('edl-accordion[id="Hole Punching"] div.choice__label-text').contains(holepunchingInfo, { matchCase: false }).click({ force: true })
            cy.get('edl-accordion[id="Hole Punching"] button[aria-label="Close Hole Punching"]').click({ force: true })

        }
    })
})
Cypress.Commands.add('select_Cutting', (cuttingInfo) => {
    cy.get('edl-accordion[id="Cutting"] div.accordion-list__selected-choice').invoke('text').then((actualChoice) => {
        if (actualChoice.trim() !== cuttingInfo.trim()) {
            cy.get('edl-accordion[id="Cutting"] div.accordion-list__feature-label').click();
            cy.get('edl-accordion[id="Cutting"] div.choice__label-text').contains(cuttingInfo, { matchCase: false }).click({ force: true })
            cy.get('edl-accordion[id="Cutting"] button[aria-label="Close Cutting"]').click({ force: true })

        }
    })
})
Cypress.Commands.add('select_Lamination', (laminationInfo) => {
    cy.get('edl-accordion[id="Lamination"] div.accordion-list__selected-choice').invoke('text').then((actualChoice) => {
        if (actualChoice.trim() != laminationInfo.trim()) {
            cy.get('edl-accordion[id="Lamination"] div.accordion-list__feature-label').click();
            cy.get('edl-accordion[id="Lamination"] div.choice__label-text').contains(laminationInfo, { matchCase: false }).click({ force: true })
            cy.get('edl-accordion[id="Lamination"] button[aria-label="Close Lamination"]').click({ force: true })

        }
    })
})
/*"folding": {
                "type": "Z-Fold",
                "direction": "Text In"
            }},
            */
Cypress.Commands.add('select_Folding', (foldingInfo) => {
    cy.get('edl-accordion[id="Folding"] div.accordion-list__selected-choice').invoke('text').then((actualChoice) => {
        if (actualChoice.trim() !== foldingInfo.type.trim()) {
            cy.get('edl-accordion[id="Folding"] div.accordion-list__feature-label').click();
            let j
            if (foldingInfo.type.localeCompare('Half-Fold') == 0) {
                j = 0;
            }
            else if (foldingInfo.type.localeCompare('Z-Fold') == 0) {
                j = 1;
            }
            else if (foldingInfo.type.localeCompare('Tri-Fold') == 0) {
                j = 2;
            }
            cy.get('edl-accordion[id="Folding"] div.choice__label-text').each(($opt, index, $li) => {
                if ($opt.text() == foldingInfo.type) {
                    $opt.click();

                    cy.get('edl-accordion[id="Folding"] edl-dropdown').eq(j).click().then(() => {
                        cy.log("This is index: " + index)
                        cy.get('edl-accordion[id="Folding"] edl-dropdown').eq(j).find('edl-dropdown-item').contains(foldingInfo.direction).click()
                    })
                    cy.get('edl-accordion[id="Folding"] button[aria-label="Close Folding"]').click({ force: true })

                }
            })
        }
    })

})

Cypress.Commands.add('select_Stapling', (stapleInfo) => {
    cy.get('edl-accordion[id="Binding & Stapling"] div.accordion-list__feature-label').click()
    cy.get('edl-accordion[id="Binding & Stapling"] div.choice__label-text').contains('Staple').click()
    cy.get('edl-accordion[id="Binding & Stapling"] edl-dropdown').each(($b, index, $list) => {
        if ($b.text().includes('Stapling Options')) {
            cy.get('edl-accordion[id="Binding & Stapling"] edl-dropdown').eq(index).click().then(() => {
                cy.get('edl-accordion[id="Binding & Stapling"] edl-dropdown').eq(index).find('edl-dropdown-item').contains(stapleInfo).click()
            })

        }
    })
    cy.get('edl-accordion[id="Binding & Stapling"] button[aria-label="Close Binding & Stapling"]').click()
})

Cypress.Commands.add('select_BindingCovers', (bindingInfo) => {
    //Select Coil or Comb option
    cy.get('edl-accordion[id="Binding & Stapling"] div.accordion-list__feature-label').click()
    cy.get('edl-accordion[id="Binding & Stapling"] div.choice__label-text').contains(bindingInfo.type).click()
    cy.get('edl-accordion[id="Binding & Stapling"] button[aria-label="Close Binding & Stapling"]').click()

    //select frontbinding cover
    if (bindingInfo.hasOwnProperty('frontBindingCover')) {
        var fbInfo = bindingInfo.frontBindingCover
        cy.get('edl-accordion[id="Front Binding Covers"] div.accordion-list__selected-choice').invoke('text').then((actualChoice) => {
            if (actualChoice.trim() !== fbInfo.paper.trim()) {
                cy.get('edl-accordion[id="Front Binding Covers"] div.accordion-list__text').click()
                cy.get('edl-accordion[id="Front Binding Covers"]').find('div.accordion-list__choicegroup-label').each(($opt, index, $li) => {
                    var bindingType = $opt.text()
                    if (fbInfo.type.trim() == bindingType.trim()) {
                        cy.get("edl-accordion[id='Front Binding Covers'] div.accordion-list__choicegroup-label").eq(index).click()
                        // $opt.click();
                        cy.get('edl-accordion[id="Front Binding Covers"] edl-accordion-list:nth-of-type(' + (index + 1) + ') .accordion-body .choice__label-text').contains(fbInfo.paper.trim(), { matchCase: false }).click({ force: true })
                        cy.get('edl-accordion[id="Front Binding Covers"] button').contains('Close', { matchCase: false }).click({ force: true })
                    }

                })


            }
        })
    }
    if (bindingInfo.hasOwnProperty('backBindingCover')) {
        var bbInfo = bindingInfo.backBindingCover
        cy.get('edl-accordion[id="Back Binding Covers"] div.accordion-list__selected-choice').invoke('text').then((actualChoice) => {
            if (actualChoice.trim() !== bbInfo.paper.trim()) {
                cy.get('edl-accordion[id="Back Binding Covers"] div.accordion-list__text').click()
                cy.get("edl-accordion[id='Back Binding Covers']").find('div.accordion-list__choicegroup-label').each(($opt, index, $li) => {
                    var bindingType = $opt.text()
                    if (bbInfo.type.trim() == bindingType.trim()) {
                        cy.get("edl-accordion[id='Back Binding Covers'] div.accordion-list__choicegroup-label").eq(index).click()
                        // $opt.click()
                        cy.get('edl-accordion[id="Back Binding Covers"] edl-accordion-list:nth-of-type(' + (index + 1) + ') .accordion-body .choice__label-text').contains(bbInfo.paper.trim(), { matchCase: false }).click({ force: true })
                        cy.get('edl-accordion[id="Back Binding Covers"] button').contains('Close', { matchCase: false }).click({ force: true })
                    }

                })


            }
        })
    }
    if (bindingInfo.hasOwnProperty('printFirstPageOnCover')) {
        var pagecoverInfo = bindingInfo.printFirstPageOnCover
        cy.log("Selecting Print first page on cover as")
        cy.get('edl-accordion[id="Print First Page on Cover"] div.accordion-list__selected-choice').invoke('text').then((actualChoice) => {
            if (actualChoice.trim() !== pagecoverInfo.trim()) {
                cy.get('edl-accordion[id="Print First Page on Cover"] div.accordion-list__text.accordion-list__text--enabled').click()
                cy.get('edl-accordion[id="Print First Page on Cover"] div.choice__label-text').contains(pagecoverInfo.trim()).click()
                cy.get('edl-accordion[id="Print First Page on Cover"] button').contains('Close').click()

            }
        })
    }

})

Cypress.Commands.add('select_3RingBinder', (bindingInfo) => {
    cy.get('edl-accordion[id="Binding & Stapling"] div.accordion-list__feature-label').click()
    cy.get('edl-accordion[id="Binding & Stapling"] div.choice__label-text').contains(bindingInfo.type.trim()).click()
    //cy.get('edl-accordion[id="Binding & Stapling"] button[aria-label="Close Binding & Stapling"]').click()

    cy.get('edl-accordion[id="Binding & Stapling"] p.color-picker__selected').invoke('text').then((binderColor) => {
        if (binderColor.trim().toLowerCase() !== bindingInfo.color.trim().toLowerCase()) {
            cy.get('edl-accordion[id="Binding & Stapling"] edl-swatch:nth-of-type(2) div.swatch').click({ force: true })

        }
        cy.get('edl-accordion[id="Binding & Stapling"] edl-dropdown edl-dropdown-item')
            .contains(bindingInfo.thickness, { matchCase: false }).click({ force: true })
        if (bindingInfo.printFirstPageOnClearCover.trim() == "Yes") {
            cy.log("Selecting first page on clear cover as Yes");
            cy.get('edl-accordion[id="Binding & Stapling"] edl-icon[icon="check"]').click()
        }
        if (bindingInfo.hasOwnProperty('binderSpine')) {
            cy.log("Adding binder spine");
            let bspineInfo = bindingInfo.binderSpine
            cy.get('button').contains('add/edit binder spine').click().then(() => {
                cy.get('edl-accordion[id="Binder Spine"] div.accordion-list__feature-label').click()
            })

            cy.get('edl-accordion[id="Binder Spine"] div.choice__label-text').contains('Print Text on Spine').click().then(() => {
                if (bspineInfo.printText !== '') {
                    cy.get('edl-accordion[id="Binder Spine"] input[placeholder="Enter Text Here"]').clear().type(bspineInfo.printText)
                }
                if (bspineInfo.fontType !== '') {
                    cy.get('edl-dropdown#font-type input').click({ force: true }).then(() => {
                        cy.get('edl-dropdown#font-type edl-dropdown-item').contains(bspineInfo.fontType, { matchCase: false }).click()
                    })

                }
                if (bspineInfo.fontSize !== '') {
                    cy.get('edl-dropdown#font-size input').click({ force: true }).then(() => {
                        cy.get('edl-dropdown#font-size edl-dropdown-item').contains(bspineInfo.fontSize, { matchCase: false }).click()
                    })
                }
                if (bspineInfo.fontStyleBold == "Yes") {
                    cy.get('div.binder-spine-options__font-style button').contains('B', { matchCase: false }).click()
                }
                if (bspineInfo.fontStyleItalic == "Yes") {
                    cy.get('div.binder-spine-options__font-style button').contains('I', { matchCase: false }).click()
                }
                if (bspineInfo.fontStyleUnderline == "Yes") {
                    cy.get('div.binder-spine-options__font-style button').contains('U', { matchCase: false }).click()
                }
                if (bspineInfo.fontColor !== '') {
                    switch (bspineInfo.fontColor) {
                        case 'black': {
                            cy.get('edl-accordion[id="Binder Spine"] div.swatch-container div.outer-ring').eq(0).click()
                            break;
                        }
                        case 'blue': {
                            cy.get('edl-accordion[id="Binder Spine"] div.swatch-container div.outer-ring').eq(1).click()
                            break;
                        }
                        case 'green': {
                            cy.get('edl-accordion[id="Binder Spine"] div.swatch-container div.outer-ring').eq(2).click()
                            break;
                        }
                        case 'red': {
                            cy.get('edl-accordion[id="Binder Spine"] div.swatch-container div.outer-ring').eq(3).click()
                            break;
                        }
                    }
                }

            })
            cy.get('edl-accordion[id="Binder Spine"] button[aria-label="Close Binder Spine"]').click()
        }
    })
})

/*"product_Name": "Multi Sheet",
        "blankSheet": [{
            "paper": "Orchid (24 lb.)",
            "start": "21",
            "end": "21"
        }],
        "tabs": [{
            "isItalics": "No",
            "size": "8pt",
            "isUnderline": "No",
            "start": "26",
            "end": "26",
            "line2": "Syntel Inc",
            "line1": "FedEx",
            "isBold": "No",
            "font": "Arial"
        }],*/

Cypress.Commands.add('select_Tabs', (jsonname, itr) => {
    //read printproperties keys one by one
    cy.fixture('/orderentry/jsons/' + jsonname).then(function (data) {
        if (data.productInfo[itr].hasOwnProperty('tabs')) {
            let tabs_count = data.productInfo[itr].tabs.length
            if (tabs_count > 0) {
                //click on Tabs and Blanksheets label
                cy.get('div.accordion-head > h3').eq(3).should('contain.text', 'Tabs & Blank Sheets');
                cy.get('edl-accordion[id="Tabs & Blank Sheets"]').click();

                for (let i = 0; i < tabs_count; i++) {
                    let tabinfo = data.productInfo[itr].tabs[i]
                    if (i == 0) {
                        cy.log("it is clicking for first time");
                        cy.get('#Tabs > div.accordion-head  button').click();
                    }
                    if (i > 0) {
                        cy.log("it is clicking on add tab")
                        cy.get('#Tabs Button').contains('Add Another Tab').click()
                    }
                    cy.scrollTo('center')
                    
                    cy.get('#Tabs input[type=number]').eq(i).clear().type(tabinfo.start)
                    cy.get('#Tabs  input[placeholder="Enter Text Here"]').eq(i).clear().type(tabinfo.line1, ({ force: true }))
                    /*cy.get('#Tabs button.tab-options__add-second-line-btn').click().then(() => {
                     cy.get('#Tabs input[aria-label="Line 2"]').eq(i).type(tabinfo.line2)
                    
                    })*/
                    cy.scrollTo('center')
                    cy.get('#Tabs edl-dropdown div[aria-owns="font-type"]').eq(i).click().then(() => {
                            cy.get('#Tabs edl-dropdown div[aria-owns="font-type"]').eq(i).find('edl-dropdown-item').contains(tabinfo.font, { matchCase: false }).click()
                            //cy.get('')
                        })
                    
                    cy.get('#Tabs edl-dropdown div[aria-owns="font-size"]').eq(i).click().then(() => {
                       // $b.click()
                        cy.get('#Tabs edl-dropdown div[aria-owns="font-size"]').eq(i).find('edl-dropdown-item').contains(tabinfo.size, { matchCase: false }).click()
                    })
                    if (tabinfo.isBold.trim() == 'Yes') {
                        cy.get('#Tabs div.tab-options__font-style').eq(0).find('button').contains('B').click()
                    }
                    if (tabinfo.isItalics.trim() == 'Yes') {
                        cy.get('#Tabs div.tab-options__font-style').eq(0).find('button').contains('I').click()
                    }
                    if (tabinfo.isUnderline.trim() == 'Yes') {
                        cy.get('#Tabs div.tab-options__font-style').eq(0).find('button').contains('U').click()
                    }
                    //cy.get('button[aria-label="Close Tabs"]').click()
                    cy.get('#Tabs edl-icon.active').click()

                    //cy.get('#Tabs Button').contains('Add Another Tab').should('be.enabled')
                }
            }
        }
    })
})

Cypress.Commands.add('select_Blanksheets', (jsonname, itr) => {
    //read printproperties keys one by one
    cy.fixture('/orderentry/jsons/' + jsonname).then(function (data) {
        if (data.productInfo[itr].hasOwnProperty('blankSheet')) {
            let bs_count = data.productInfo[itr].blankSheet.length
            if (bs_count > 0) {
                cy.get('div.accordion-head > h3').eq(3).should('contain.text', 'Tabs & Blank Sheets');
                cy.get('edl-accordion[id="Tabs & Blank Sheets"]').click();
                /*cy.get('#Blank\ Sheets div.accordion-list__feature-label').eq(0).invoke('text').then((txt) => {
                    expect(txt).to.equal(' BLANK SHEETS ');
                })*/
                for (let i = 0; i < bs_count; i++) {
                    let bsinfo = data.productInfo[itr].blankSheet[i]
                    if (i == 0) {
                        console.log("it is clicking for first time");
                        cy.get('edl-accordion[id="Blank Sheets"]').click();
                    }
                    if (i > 0) {
                        console.log("it is clicking on add blanksheet")
                        cy.get('#Blank\ Sheets Button').contains('Add Another Blank Sheet').click()
                    }
                    cy.get('edl-accordion[id="Blank Sheets"] input[type=number]').eq(i).should('be.visible').clear().type(bsinfo.start)
                    cy.get('edl-accordion[id="Blank Sheets"] edl-dropdown.blanksheet-options__paper-type-dropdown').eq(i).click().then(() => {
                        cy.get('edl-accordion[id="Blank Sheets"] edl-dropdown edl-dropdown-item').contains(bsinfo.paper).click()
                    })

                    cy.get('edl-accordion[id="Blank Sheets"] Button').contains('Add Another Blank Sheet').should('be.enabled');

                }


            }
        }
    })
})

Cypress.Commands.add('select_Grommets', (expectedGrommet) => {
    cy.get('#Grommets div.accordion-list__selected-choice').invoke('text').then((actualGrommet) => {
        if (actualGrommet.trim() != expectedGrommet.trim()) {
            cy.get('#Grommets > div.accordion-head button').click()
            cy.get('#Grommets div.choice__label-text').contains(expectedGrommet, { matchCase: false }).click({ force: true })
            cy.get('#Grommets button').contains('Close', { matchCase: false }).click({ force: true })
        }
    })

})

Cypress.Commands.add('select_Mounting', (expectedMounting) => {
    cy.get('#Mounting div.accordion-list__selected-choice').invoke('text').then((actualMounting) => {
        if (actualMounting.trim() !== expectedMounting.trim()) {
            cy.get('#Mounting > div.accordion-head button').click()
            cy.get('#Mounting div.choice__label-text').contains(expectedMounting, { matchCase: false }).click({ force: true })
            cy.get('#Mounting > div.accordion-head button').contains('Close', { matchCase: false }).click({ force: true })
        }
    })
})
Cypress.Commands.add('updateQuantity', (jsonname, i) => {
    cy.fixture('/orderentry/jsons/' + jsonname).then((data) => {
        if (data.productInfo[i].qty > 1) {
            cy.get('p.smallFooter__price-drawer__total-number').should('be.visible')
            cy.get('button.price-drawer__drawer-btn').should('be.enabled').click({ force: true })
            // cy.get('edl-number-input > div > label').should('contain.text', 'Quantity')
            cy.get('edl-number-input.smallFooter__price-drawer__quantity-input > div > input[type=number]').clear().type(data.productInfo[i].qty).tab({ shift: true })
            // cy.get('edl-number-input > div > label').click().then(() => {
            cy.get('edl-circle-spinner.spinner', { timeout: 10000 }).should('not.be.visible')
            cy.get('p.smallFooter__price-drawer__total-number').should('be.visible').invoke('text').then((price) => {
                let totalprice = price
                cy.log("Toatl price is " + totalprice)
            })
            // })
        }

    })
})

Cypress.Commands.add('view_PriceDetails', (jsonname, i) => {
    cy.fixture('/orderentry/' + jsonname).then((data) => {
        ///cy.get('edl-menu > div > div > button').click()
        cy.get('edl-menu-item').contains('Price Details').click()
        cy.get('h2.main--header--title').should('contain.text', 'Price Details')
        cy.get('p.main--header--description').should('contain.text', 'Price does not include delivery, packing, and tax.')
        cy.get('edl-table-column.main--content--heading--item').should('contain.text', 'ITEM DESCRIPTION')
        cy.get('edl-table-column.main--content--col--item').should('contain.text', data.productInfo[i].product_Name)
        cy.get('edl-table-column.main--content--heading--quantity').should('contain.text', 'QTY')
        cy.get('edl-table-column.main--content--col--quantity').should('contain.text', data.productInfo[i].qty)
        cy.get('edl-table-column.main--content--heading--total').should('contain.text', 'TOTAL')
        cy.get('edl-table-column.main--content--col--total').should('contain.text', totalprice)
        cy.get('button').contains('close').click()
    })
})
Cypress.Commands.add('click_AddToOrder', () => {
    //cy.get('button.smallFooter__price-drawer__cart.smallFooter__price-drawer__btn').contains('Add To Order').should('be.enabled').click()
    cy.contains('Add To Order').click()
})
Cypress.Commands.add('Order_Summary', (jsonname) => {

    cy.get('app-header > header > div > h2').eq(0).invoke('text').then((txt) => {
        expect(txt).to.equal(' Order Summary ')
    })
    cy.get('edl-message-block').find('div.message-title').invoke('text').then((txt) => {
        expect(txt).to.equal('Missing Order Information')
    })
    cy.get('edl-message-block').find('span').invoke('text').then((txt) => {
        expect(txt).to.equal(' Customer details and due date are required to submit the order. ')
    })
    cy.get('h3.review-order-summary__order-info-title').eq(0).then((txt) => {
        expect(txt).to.equal('Order Information')
    })
    cy.get('div.review-order__production > h3').eq(0).then((txt) => {
        expect(txt).to.equal('Production')
    })
    cy.get('button').contains(' More Options ').click()
    // cy.get('a').contains('Add Product').click()
    //cy.get('a').contains('Cancel Order').click()
    cy.get('edl-table-column.product-item__product-name>h4').eq(0).should('contain.text', data.projectname)
    cy.get('edl-table-column.product-item__product-name>p.product-item__product--document').eq(0).should('contain.text', data.documentname)
    cy.get('edl-table-column.product-item__product-col>h4').eq(0).should('contain.text', data.productname)


    cy.get('div.review-order__action-buttons button').contains(' SUBMIT ORDER ').click()

})

Cypress.Commands.add('click_SubmitOrder', (tc, todayDate) => {
    cy.fixture('/orderentry/jsons/' + tc.jsonname).then(function (data) {

        // Start a server to begin routing responses to cy.route() and to change the behavior of network requests
        cy.clock()
        cy.server()
        cy.route('POST', '/order/fedexoffice/v2/ordersubmissions').as('post')
        cy.get('div.review-order__action-buttons button').contains('SUBMIT ORDER', { matchCase: false }).should('be.enabled').click({ force: true }).then(() => {
            cy.get('edl-circle-spinner.spinner', { timeout: 3000 }).should('not.be.visible')
            cy.get('.visible > .modal > .header > .close-container > edl-icon').click()

        })


        cy.wait("@post", { timeout: 300000 });
        cy.get('@post').then(xhr => {
            expect(xhr.status, 'Successful POST').to.equal(200)
            expect(xhr.url, 'Post url').to.match(/\/ordersubmissions/)
            cy.log(JSON.stringify(xhr.response.body))
            console.log(JSON.stringify(xhr.response.body))
            var jsonobj = xhr.response.body
            var ordernum = jsonobj.output.orderSubmission.orderNumber
            cy.log("Order Number is: " + ordernum);
            cy.writeFile('cypress/output/OEResults_' + todayDate + '.csv', tc.testcaseid + "," + ordernum + '\r\n', { flag: 'a+' })
            //cy.get('div.review-order__submit-modal--success-circle').should('be.visible').then(() => {
            //cy.reload()   
            //})

        })
    })



})