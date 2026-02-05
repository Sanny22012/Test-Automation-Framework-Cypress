
var token;
Cypress.Commands.add("RPPS_ShipmentSummariesCall", (token, data) => {
    cy.readFile("cypress/resources/API_Config_File.json").then((val) => { 
        cy.request({
            method: "POST",
            url: val.RPPS_ShipSummaries,
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
            },
            body: data,
            failOnStatusCode: false
        })
    })
})
Cypress.Commands.add("RPPS_premeteredopenshipments", (token,todaysDate,trknum,oneD_barcode) => {
    cy.readFile("cypress/resources/API_Config_File.json").then((val) => {
        cy.request({
            method: "POST",
            url: val.RPPS_OpenPremetered,
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
            },
            body: {
                "createPremeteredOpenShipmentRequest": {
                    "headerDetails": {
                         "workstationDetails": {
                            "deviceId": "DNEKO-FUSE",
                            "softwareId": "RESA",
                            "appName": "FUSE",
                            "appVersionId": "2160",
                             "meterNumber": "123456789"
                        },
                        "guid": "SDNEKO-DNEKO-FUSE-b8b172cf-045c-4432-b651-6dc0b72486f9",
                        "teamMemberId": "3939970",
                        "requestDateTime": todaysDate+"T10:48:05.825+00:00"
                    },
                    "locationDetails": {
                        "groundAfterPickup": false,
                        "expressAfterPickup": false,
                        "cityCenterAccountNumber": "075200005",
                        "groundAccountNumber": "",
                        "transactionLocationInfo": {
                            "code": "DNEK",
                            "address": {
                                 "streetLines": [
                                    "2963 N AIRFIELD DR"
                                ],
                                "city": "Dallas",
                                "stateOrProvinceCode": "TX",
                                "postalCode": "75023",
                                "countryCode": "US",
                                "addressClassification": "BUSINESS"
                            }
                        },
                        "servingLocationInfo": {
                            "code": "DNEK",
                            "address": {
                                 "streetLines": [
                                    "2963 N AIRFIELD DR"
                                ],
                                "city": "Dallas",
                                "stateOrProvinceCode": "TX",
                                "postalCode": "75023",
                                "countryCode": "US",
                                "addressClassification": "BUSINESS"
                            }
                        }
                    },
                    "requestedShipment": {
                        "barcode": oneD_barcode,
                        "formId": "0430",
                        "trackingNumber": trknum,
                        "specialHandlingDetail": "FEDEX_DAMAGE_KNOWN",
                        "carrierType": oneD_barcode.startsWith("9") ? "GROUND" : "EXPRESS",
                        "reprintAstra": true,
                        
                        "childPackages": []
                    },
                    "reLabelSpecification": {
                        "formatType": "OPERATIONAL_LABEL",
                        "imageType": "PNG",
                        "stockType": "PAPER_4X6",
                        "printingOrientation": "TOP_EDGE_OF_TEXT_FIRST",
                        "copiesToPrint" : 1
                    }
                }
            },
            failOnStatusCode: false
        })
    })
})
Cypress.Commands.add('generatePaymentRefId', () => {
    const uuid = () => Cypress._.random(0, 1e6)
    const paymentRefId = `Ref${uuid()}`
    return paymentRefId
})
Cypress.Commands.add("RPPS_Checkout",(todaysDate,loc,trk_no,token,barcode)=>{
    cy.readFile("cypress/resources/API_Config_File.json").then((val) => {
    cy.request({
      method: "POST",
      url: val.RPPS_Checkout,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: {
        "premeteredShipmentCheckoutRequest": {
            "headerDetails": {
                "workstationDetails": {
                    "deviceId": "DNEKO-FUSE",
                    "softwareId": "ROSA",
                    "appName": "FUSE",
                    "appVersionId": "2120",
                    "meterNumber": "123456789"
                },
                "guid": "SDNEK-DNEK-FUSE-16fe3a6a-e427-48ca-9449-7880ad0198",
                "teamMemberId": "3932968",
                "requestDateTime": todaysDate+"T10:48:05.825+00:00"
            },
            "locationDetails": {
                "groundAfterPickup": false,
                "expressAfterPickup": false,
                "cityCenterAccountNumber": "075200005",
                "groundAccountNumber": "1234",
                "transactionLocationInfo": {
                    "code": loc,
                    "address": {
                        "streetLines": [
                            "2963 N AIRFIELD DR"
                        ],
                        "city": "Dallas",
                        "stateOrProvinceCode": "TX",
                        "postalCode": "75023",
                        "countryCode": "US",
                        "addressClassification": "BUSINESS"
                    }
                },
                "servingLocationInfo": {
                    "code": loc,
                    "address": {
                        "streetLines": [
                            "2963 N AIRFIELD DR"
                        ],
                        "city": "Dallas",
                        "stateOrProvinceCode": "TX",
                        "postalCode": "75023",
                        "countryCode": "US",
                        "addressClassification": "BUSINESS"
                    }
                }
            },
            "shipmentLineItems": [
                {
                    "referenceId": trk_no,
                    "masterTrackingId": {
                        "trackingNumber": trk_no,
                        "barcode": barcode,
                        "sequence": 958
                    }
                }
            ],
            "payment": {
                "paymentRefId": trk_no+"Ref"+trk_no
            }
        }
    },
    failOnStatusCode: false
    })
    })
  })
  