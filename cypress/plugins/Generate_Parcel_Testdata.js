const fs = require("fs");
const path = require("path");

const carriers = ["Amazon", "DHL", "FedEx Express", "FedEx Freight", "FedEx Ground", "Local", "UPS", "USPS"];
const parcelTypes = ["Package", "Envelope", "Pallet", "Display Case", "Crate"];
const groups = ["Guest", "Event", "FXO Supplies", "Decorator", "Misdelivered", "Internal", "Gift", "Invalid Tracking Number", "Customer Satisfaction"];
const firstNames = ["John", "Emma", "Liam", "Ava"];
const products = ["Conference Materials", "Display Stand", "Sample Kit", "Promo Items"];

const randomChoice = arr => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate Inbound Data
const inboundRecords = [];

for (let i = 0; i < 1; i++) {
  const firstName = randomChoice(firstNames);
  
  const record = {
    recipientName: firstName,
    carrierName: randomChoice(carriers),
    weight: String(randomInt(1, 50)),
    parcelType: randomChoice(parcelTypes),
    group: randomChoice(groups),
    recipientEmail: `${firstName.toLowerCase()}@example.com`,
    recipientPhone: `0${randomInt(100000000, 999999999)}`,
    senderName: "Main St",
    eventName: randomChoice(products),
    roomNumber: "1111",
    boothNumber: "4321",
    employeeID: "1234"
  };

  inboundRecords.push(record);
}

// Create 4 Separate JSON
const inboundJsonFiles = {
  Inbound_Stage: {
    sposRequest: {
      testcase: { action: "login,add_Location,ParcelManagement,select_Inbound" },
      locationId: "JMDKX",
      Inbound: {
        Inbound_Receive: inboundRecords.map(record => ({
          ...record,
          releaseLocation: "A02",
          releaseTo: "Staging Area"
        }))
      }
    }
  },

  Inbound_Process: {
    sposRequest: {
      testcase: { action: "login,add_Location,ParcelManagement,select_Inbound" },
      locationId: "JMDKX",
      Inbound: {
        Inbound_Process: inboundRecords.map(record => ({
          ...record,
          location: "A02",
        }))
      }
    }
  },

  Inbound_Release: {
    sposRequest: {
      testcase: { action: "login,add_Location,ParcelManagement,select_Inbound" },
      locationId: "JMDKX",
      Inbound: { Inbound_Release: [{ location: "A02" }] }
    }
  },

  Inbound_Receive: {
    sposRequest: {
      testcase: { action: "login,add_Location,ParcelManagement,select_Inbound" },
      locationId: "JMDKX",
      Inbound: {
        Inbound_Receive: inboundRecords
      }
    }
  }
};

// Write JSONs
const outputFolder = path.join(__dirname, "../fixtures/rtship/jsons");

if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder, { recursive: true });
}

Object.entries(inboundJsonFiles).forEach(([fileName, content]) => {
  const filePath = path.join(outputFolder, `${fileName}.json`);
  fs.writeFileSync(filePath, JSON.stringify(content, null, 2));
});

console.log("✅ Inbound JSON files generated successfully");
