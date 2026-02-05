
var map = new Map()
Cypress.Commands.add('fetch_productfeatures', (Tc_No) => {
    const { softAssert, softExpect } = chai;
    cy.fixture('OrderMgmt\\Request\\' + Tc_No + '_request.json').then(function (data) {

        cy.get('.product-name').invoke('text').then((value) => {
            softExpect(value).to.eq(data.order.products[0].name + " (" + data.order.products[0].qty + ")")
        })
        cy.get('.productline-description').invoke('text').then((value) => {
            softExpect(value).to.eq(data.order.products[0].userProductName)
        })

        var fetsize = Object.keys(data.order.products[0].features).length;

        cy.log(fetsize)
        for (let i = 0; i < fetsize; i++) {
            cy.log(data.order.products[0].features[i].name)
            switch (data.order.products[0].features[i].name) {
                case "Paper Size":
                    var chars = { '"': '', ' ': '' };
                    if (Object.keys(data.order.products[0].features[i].choice.properties).length == 4) {
                        cy.xpath("//div[@class='sub-heading parent-heading' and text()='PAPER SIZE']").invoke('text').then((value) => {

                            softExpect(value.replace(/[" ]/g, m => chars[m])).to.eq("PAPERSIZE" + data.order.products[0].features[i].choice.name)
                        })
                        for (let j = 0; j < 4; j++) {
                            var sizefeaturename;
                            var sizefeaturenamepath
                            sizefeaturename = data.order.products[0].features[i].choice.properties[j].name
                            sizefeaturenamepath = "'" + sizefeaturename.replaceAll('_', ' ') + "'"
                            if (sizefeaturename == 'DISPLAY_HEIGHT' || sizefeaturename == 'DISPLAY_WIDTH') {
                                cy.xpath("//div[@class='property-heading' and text()=" + sizefeaturenamepath + "]/../div[2]").invoke('text').then((value) => {
                                    softExpect(value).to.eq(data.order.products[0].features[i].choice.properties[j].value)

                                })
                            }
                        }
                    }
                    else {
                        cy.xpath("//div[@class='property-heading' and text()='PAPER SIZE']/..").invoke('text').then((value) => {

                            softExpect(value.replace(/[" ]/g, m => chars[m])).to.eq("PAPERSIZE" + data.order.products[0].features[i].choice.name)
                        })
                    }
                    break;
                    break;
                case "Print Color":
                    cy.xpath("//div[@class='property-heading' and text()='COLOR/BLACK & WHITE']").invoke('text').then((value) => {
                        softExpect(value).to.eq("COLOR/BLACK & WHITE")
                    })
                    cy.xpath("//div[@class='property-heading' and text()='COLOR/BLACK & WHITE']/../div[2]").invoke('text').then((value) => {
                        softExpect(value.replace('&', 'and')).to.eq(data.order.products[0].features[i].choice.name)
                    })

                    break;
                case "Prints Per Page":
                    cy.xpath("//div[@class='property-heading' and text()='PRINTS PER PAGE']").invoke('text').then((value) => {
                        softExpect(value).to.eq("PRINTS PER PAGE")
                    })
                    cy.xpath("//div[@class='property-heading' and text()='PRINTS PER PAGE']/../div[2]").invoke('text').then((value) => {
                        softExpect(value).to.eq(data.order.products[0].features[i].choice.name)
                    })
                    break;

                case "Orientation":
                    cy.xpath("//div[@class='property-heading' and text()='ORIENTATION']").invoke('text').then((value) => {
                        softExpect(value).to.eq("ORIENTATION")
                    })
                    cy.xpath("//div[@class='property-heading' and text()='ORIENTATION']/../div[2]").invoke('text').then((value) => {
                        if (value === 'Vertical' || value === 'Horizontal') {
                            softExpect(value).to.eq(data.order.products[0].features[i].choice.name)
                        }
                        else {
                            softExpect(value.toUpperCase()).to.eq(data.order.products[0].features[i].choice.properties[0].value)

                        }
                    })

                    break;

                case "Sides":
                    cy.xpath("//div[@class='property-heading' and text()='SIDES']").invoke('text').then((value) => {
                        softExpect(value).to.eq("SIDES")
                    })
                    cy.xpath("//div[@class='property-heading' and text()='SIDES']/../div[2]").invoke('text').then((value) => {
                        softExpect(value).to.eq(data.order.products[0].features[i].choice.name)
                    })
                    break;

                case "Cutting":
                    if (data.order.products[0].features[i].choice.name !== 'None') {
                        cy.xpath("//div[@class='property-heading' and text()='CUTTING']").invoke('text').then((value) => {
                            softExpect(value).to.eq("CUTTING")
                        })
                        cy.xpath("//div[@class='property-heading' and text()='CUTTING']/../div[2]").invoke('text').then((value) => {
                            var cutName
                            var jsonCut = data.order.products[0].features[i].choice.name
                            var jsonCutArr = []
                            jsonCutArr = jsonCut.split(" ")
                            if (jsonCutArr[0] === "1/2") {
                                cutName = 'Half'
                            }
                            else if (jsonCutArr[0] === "1/3") {
                                cutName = 'Third'
                            }
                            else if (jsonCutArr[0] === "1/4") {
                                cutName = 'Quarter'
                            }

                            softExpect(value).to.eq(cutName + " " + jsonCutArr[1])
                        })
                    }
                    else {
                        continue;
                    }
                    break;
                case "Lamination":
                    if (data.order.products[0].features[i].choice.name !== 'None') {
                        cy.xpath("//div[@class='property-heading' and text()='LAMINATION']").invoke('text').then((value) => {
                            softExpect(value).to.eq("LAMINATION")
                        })

                        if (data.order.products[0].id == "1445348490823") {
                            cy.xpath("//div[@class='property-heading' and text()='LAMINATION']/../div[2]").invoke('text').then((value) => {
                                softExpect(value).to.eq("Lamination (" + data.order.products[0].features[i].choice.name + ")")
                            })
                        }
                        else {
                            cy.xpath("//div[@class='property-heading' and text()='LAMINATION']/../div[2]").invoke('text').then((value) => {
                                softExpect(value.toUpperCase()).to.eq((data.order.products[0].features[i].choice.name).toUpperCase())

                            })
                        }
                    }
                    break;


                case "Folding":
                    if (data.order.products[0].features[i].choice.name !== 'None') {
                        cy.xpath("//div[@class='sub-heading parent-heading' and text()='FOLDING']").invoke('text').then((value) => {
                            softExpect(value).to.eq("FOLDING" + data.order.products[0].features[i].choice.name)
                        })
                        cy.xpath("//div[@class='property-heading' and text()='FOLDING DIRECTION']").invoke('text').then((value) => {
                            softExpect(value).to.eq('FOLDING DIRECTION')
                        })
                        cy.xpath("//div[@class='property-heading' and text()='FOLDING DIRECTION']/../div[2]").invoke('text').then((value) => {
                            softExpect(value.toUpperCase()).to.eq((data.order.products[0].features[i].choice.properties[1].value).replace('_', ' '))
                        })
                    }
                    break;

                case "Hole Punching":
                    if (data.order.products[0].features[i].choice.name !== 'None') {
                        cy.xpath("//div[@class='property-heading' and text()='HOLE PUNCHING']").invoke('text').then((value) => {
                            softExpect(value).to.eq("HOLE PUNCHING")
                        })

                        cy.xpath("//div[@class='property-heading' and text()='HOLE PUNCHING']/../div[2]").invoke('text').then((value) => {
                            var punch
                            if (data.order.products[0].features[i].choice.name == "2 Hole Left" || data.order.products[0].features[i].choice.name == "2 Hole Top") {
                                var punchName = []
                                punchName = (data.order.products[0].features[i].choice.name).split(" ")
                                punch = punchName[0] + " " + punchName[1] + " Punch " + punchName[2]
                            }
                            else {
                                punch = data.order.products[0].features[i].choice.name
                            }

                            softExpect(value).to.eq(punch)
                        })
                    }
                    break;

                case "Grommets":
                    if (data.order.products[0].features[i].choice.name !== 'None') {
                        cy.xpath("//div[@class='sub-heading parent-heading' and text()='GROMMETS']").invoke('text').then((value) => {
                            softExpect(value).to.eq("GROMMETSGrommets")
                        })

                        cy.xpath("//div[@class='property-heading' and text()='GROMMET COUNT BOTTOM EDGE']").invoke('text').then((value) => {

                            softExpect(value).to.eq("GROMMET COUNT BOTTOM EDGE")
                        })

                        cy.xpath("//div[@class='property-heading' and text()='GROMMET COUNT TOP EDGE']").invoke('text').then((value) => {

                            softExpect(value).to.eq("GROMMET COUNT TOP EDGE")
                        })

                        cy.xpath("//div[@class='property-heading' and text()='GROMMET TYPE']").invoke('text').then((value) => {

                            softExpect(value).to.eq("GROMMET TYPE")
                        })

                        for (let j = 0; j < 3; j++) {
                            var grommetfeaturename;
                            var grommetfeaturenamepath
                            grommetfeaturename = data.order.products[0].features[i].choice.properties[j].name
                            grommetfeaturenamepath = "'" + grommetfeaturename.replaceAll('_', ' ') + "'"
                            cy.xpath("//div[@class='property-heading' and text()=" + grommetfeaturenamepath + "]/../div[2]").invoke('text').then((value) => {
                                softExpect(value).to.eq(data.order.products[0].features[i].choice.properties[j].value)

                            })
                        }


                    }
                    break;
                case "Material Type":

                    cy.xpath("//div[@class='property-heading' and text()='MATERIAL TYPE']").invoke('text').then((value) => {
                        softExpect(value).to.eq("MATERIAL TYPE")
                    })

                    if (data.order.products[0].id == "1446058092992") {
                        cy.xpath("//div[@class='property-heading' and text()='MATERIAL TYPE']/../div[2]").invoke('text').then((value) => {
                            softExpect(value).to.eq(data.order.products[0].features[i].choice.name + " Sign")
                        })
                    }
                    else {
                        cy.xpath("//div[@class='property-heading' and text()='MATERIAL TYPE']/../div[2]").invoke('text').then((value) => {
                            softExpect(value).to.eq(data.order.products[0].features[i].choice.name)
                        })
                    }

                    break;
                case "Size":
                    if (Object.keys(data.order.products[0].features[i].choice.properties).length == 4) {
                        cy.xpath("//div[@class='sub-heading parent-heading' and text()='SIZE']").invoke('text').then((value) => {

                            softExpect(value.replaceAll("'", "")).to.eq("SIZE" + data.order.products[0].features[i].choice.name)
                        })
                        for (let j = 0; j < 4; j++) {
                            var sizefeaturename;
                            var sizefeaturenamepath
                            sizefeaturename = data.order.products[0].features[i].choice.properties[j].name
                            sizefeaturenamepath = "'" + sizefeaturename.replaceAll('_', ' ') + "'"
                            if (sizefeaturename == 'DISPLAY_HEIGHT' || sizefeaturename == 'DISPLAY_WIDTH') {
                                cy.xpath("//div[@class='property-heading' and text()=" + sizefeaturenamepath + "]/../div[2]").invoke('text').then((value) => {
                                    softExpect(value).to.eq(data.order.products[0].features[i].choice.properties[j].value)

                                })
                            }
                        }
                    }
                    else {
                        cy.xpath("//div[@class='property-heading' and text()='SIZE']/..").invoke('text').then((value) => {
                            var chars1 = { '"': '', ' ': '' };
                            softExpect(value.replace(/[" ]/g, m => chars1[m])).to.eq("SIZE" + data.order.products[0].features[i].choice.name)
                        })
                    }
                    break;

                case "Binding":
                    if (data.order.products[0].features[i].choice.name !== 'None') {
                        if (data.order.products[0].features[i].choice.name == "Staple") {
                            cy.xpath("//div[@class='sub-heading parent-heading' and text()='BINDING']").invoke('text').then((value) => {
                                softExpect(value).to.eq("BINDING" + data.order.products[0].features[i].choice.name)
                            })

                            cy.xpath("//div[@class='property-heading' and text()='STAPLING OPTIONS']/../div[2]").invoke('text').then((value) => {
                                for (let j = 0; j < 2; j++) {
                                    if (data.order.products[0].features[i].choice.properties[j].name == 'STAPLE') {
                                        softExpect(value.toUpperCase()).to.eq((data.order.products[0].features[i].choice.properties[j].value).replaceAll('_', ' '))
                                    }


                                }

                            })

                        }
                        else {
                            cy.xpath("//div[@class='property-heading' and text()='BINDING']/..").invoke('text').then((value) => {
                                softExpect(value).to.eq("BINDING" + data.order.products[0].features[i].choice.name)
                            })
                        }

                    }


                    break;

                case "Print First Page on Cover":
                    if (data.order.products[0].features[i].choice.name !== 'None') {
                        cy.xpath("//div[@class='property-heading' and text()='PRINT FIRST PAGE ON COVER']/..").invoke('text').then((value) => {
                            softExpect(value).to.eq("PRINT FIRST PAGE ON COVER" + data.order.products[0].features[i].choice.name)
                        })
                    }
                    break;

                case "Front Binding Covers":
                    if (data.order.products[0].features[i].choice.name !== 'No Cover') {
                        cy.xpath("//div[@class='sub-heading parent-heading' and text()='FRONT BINDING COVERS']").invoke('text').then((value) => {
                            softExpect(value.replaceAll(" ", "")).to.eq("FRONTBINDINGCOVERS" + (data.order.products[0].features[i].choice.name).replaceAll(' ', ''))
                        })

                        for (let j = 0; j < 2; j++) {
                            if (data.order.products[0].features[i].choice.properties[j] == "FRONT_COVER_MEDIA_TYPE") {
                                cy.xpath("//div[@class='property-heading' and text()='FRONT COVER MEDIA TYPE']/../div[2]").invoke('text').then((value) => {
                                    softExpect(value).to.eq(data.order.products[0].features[i].choice.properties[j].value)
                                })
                            }
                        }
                    }

                    break;
                case "Back Binding Covers":
                    if (data.order.products[0].features[i].choice.name !== 'No Cover') {
                        cy.xpath("//div[@class='sub-heading parent-heading' and text()='BACK BINDING COVERS']").invoke('text').then((value) => {
                            softExpect(value.replaceAll(" ", "")).to.eq("BACKBINDINGCOVERS" + (data.order.products[0].features[i].choice.name).replaceAll(' ', ''))
                        })

                        for (let j = 0; j < 2; j++) {
                            if (data.order.products[0].features[i].choice.properties[j] == "BACK_COVER_MEDIA_TYPE") {
                                cy.xpath("//div[@class='property-heading' and text()='BACK COVER MEDIA TYPE']/../div[2]").invoke('text').then((value) => {
                                    softExpect(value).to.eq(data.order.products[0].features[i].choice.properties[j].value)
                                })
                            }
                        }
                    }

                    break;



            }
        }

    })





})