"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const HomeOR_1 = require("../objectRepository/HomeOR");
const HomeValidation_1 = require("../validation/HomeValidation");
const WaitSupporter_1 = require("../services/WaitSupporter");
const protractor_1 = require("protractor");
const CommonPO_1 = require("./CommonPO");
class HomePO {
    /**
    *
    * @param testdata
    * @param action
    * @description method to perform all actions in home page
    */
    HomeAction(testdata, action, baseurl) {
        switch (action.getId()) {
            case "select_Catalog":
                {
                    protractor_1.browser.waitForAngular();
                    this.clickCatalog();
                    let cp = new CommonPO_1.CommonPO();
                    cp.close();
                    break;
                }
            case "select_Upload":
                {
                    protractor_1.browser.waitForAngular();
                    this.clickUpload();
                    let cp = new CommonPO_1.CommonPO();
                    cp.close();
                    break;
                }
            case "browse_Design":
                {
                    //browser.waitForAngular();
                    this.clickBrowseDesign();
                    let cp = new CommonPO_1.CommonPO();
                    cp.close();
                    break;
                }
            case "homePage_Validation":
                {
                    let homeValidation = new HomeValidation_1.HomeValidation();
                    homeValidation.homePageValidate();
                    break;
                }
            case "retail_upload":
                {
                    //this.clickretailupload(baseurl);
                    this.clickretailupload();
                    let cp = new CommonPO_1.CommonPO();
                    cp.close();
                    break;
                }
        }
    }
    /**
     * @description method to click on browse catalog button
     */
    clickCatalog() {
        let homeOR = new HomeOR_1.HomeOR();
        let waitsupporter = new WaitSupporter_1.WaitSupporter();
        waitsupporter.waitForElementPresence("//button[text()='Browse Catalog']");
        homeOR.getCatalogbtn().click();
    }
    /**
     * @description method to click on upload files button
     */
    clickUpload() {
        let homeOR = new HomeOR_1.HomeOR();
        let waitsupporter = new WaitSupporter_1.WaitSupporter();
        waitsupporter.waitForElementPresence("//button[text()=' Print Products']");
        homeOR.getUploadBtn().click();
    }
    clickBrowseDesign() {
        let homeOR = new HomeOR_1.HomeOR();
        let waitsupporter = new WaitSupporter_1.WaitSupporter();
        waitsupporter.waitForElementPresence("//a[text()= ' Browse Designs ']");
        //Add click button
        homeOR.getBrowseDesign().click();
    }
    //clickretailupload(baseurl:string)
    clickretailupload() {
        let homeOR = new HomeOR_1.HomeOR();
        let waitsupporter = new WaitSupporter_1.WaitSupporter();
        // browser.driver.get(baseurl).then(function()
        // {
        //   browser.sleep(40000);
        //   // browser.refresh();
        // });
        waitsupporter.waitForElementPresence("//edl-icon[@icon= 'upload']");
        homeOR.getUploadLink().click();
    }
}
exports.HomePO = HomePO;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiSG9tZVBPLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiSG9tZVBPLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBQUEsdURBQW1EO0FBSW5ELGlFQUE4RDtBQUM5RCw2REFBMEQ7QUFDMUQsMkNBQWlEO0FBQ2pELHlDQUFzQztBQUN0QyxNQUFhLE1BQU07SUFDZjs7Ozs7TUFLRTtJQUNGLFVBQVUsQ0FBQyxRQUFrQixFQUFFLE1BQWMsRUFBRSxPQUFlO1FBQzFELFFBQVEsTUFBTSxDQUFDLEtBQUssRUFBRSxFQUFFO1lBQ3BCLEtBQUssZ0JBQWdCO2dCQUNqQjtvQkFDSSxvQkFBTyxDQUFDLGNBQWMsRUFBRSxDQUFDO29CQUN6QixJQUFJLENBQUMsWUFBWSxFQUFFLENBQUM7b0JBQ3BCLElBQUksRUFBRSxHQUFHLElBQUksbUJBQVEsRUFBRSxDQUFDO29CQUN4QixFQUFFLENBQUMsS0FBSyxFQUFFLENBQUM7b0JBQ1gsTUFBTTtpQkFDVDtZQUNMLEtBQUssZUFBZTtnQkFDaEI7b0JBQ0ksb0JBQU8sQ0FBQyxjQUFjLEVBQUUsQ0FBQztvQkFDekIsSUFBSSxDQUFDLFdBQVcsRUFBRSxDQUFDO29CQUNuQixJQUFJLEVBQUUsR0FBRyxJQUFJLG1CQUFRLEVBQUUsQ0FBQztvQkFDeEIsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDO29CQUNYLE1BQU07aUJBQ1Q7WUFDTCxLQUFLLGVBQWU7Z0JBQ2hCO29CQUNJLDJCQUEyQjtvQkFDM0IsSUFBSSxDQUFDLGlCQUFpQixFQUFFLENBQUM7b0JBQ3pCLElBQUksRUFBRSxHQUFHLElBQUksbUJBQVEsRUFBRSxDQUFDO29CQUN4QixFQUFFLENBQUMsS0FBSyxFQUFFLENBQUM7b0JBQ1gsTUFBTTtpQkFDVDtZQUNMLEtBQUsscUJBQXFCO2dCQUN0QjtvQkFDSSxJQUFJLGNBQWMsR0FBRyxJQUFJLCtCQUFjLEVBQUUsQ0FBQztvQkFDMUMsY0FBYyxDQUFDLGdCQUFnQixFQUFFLENBQUM7b0JBQ2xDLE1BQU07aUJBQ1Q7WUFDTCxLQUFLLGVBQWU7Z0JBQ2hCO29CQUNJLGtDQUFrQztvQkFDbEMsSUFBSSxDQUFDLGlCQUFpQixFQUFFLENBQUM7b0JBQ3pCLElBQUksRUFBRSxHQUFHLElBQUksbUJBQVEsRUFBRSxDQUFDO29CQUN4QixFQUFFLENBQUMsS0FBSyxFQUFFLENBQUM7b0JBQ1gsTUFBTTtpQkFDVDtTQUNSO0lBQ0wsQ0FBQztJQUNEOztPQUVHO0lBQ0gsWUFBWTtRQUNSLElBQUksTUFBTSxHQUFHLElBQUksZUFBTSxFQUFFLENBQUM7UUFDMUIsSUFBSSxhQUFhLEdBQUcsSUFBSSw2QkFBYSxFQUFFLENBQUM7UUFDeEMsYUFBYSxDQUFDLHNCQUFzQixDQUFDLG1DQUFtQyxDQUFDLENBQUM7UUFDMUUsTUFBTSxDQUFDLGFBQWEsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDO0lBQ25DLENBQUM7SUFDRDs7T0FFRztJQUNILFdBQVc7UUFDUCxJQUFJLE1BQU0sR0FBRyxJQUFJLGVBQU0sRUFBRSxDQUFDO1FBQzFCLElBQUksYUFBYSxHQUFHLElBQUksNkJBQWEsRUFBRSxDQUFDO1FBQ3hDLGFBQWEsQ0FBQyxzQkFBc0IsQ0FBQyxvQ0FBb0MsQ0FBQyxDQUFDO1FBQzNFLE1BQU0sQ0FBQyxZQUFZLEVBQUUsQ0FBQyxLQUFLLEVBQUUsQ0FBQztJQUNsQyxDQUFDO0lBRUQsaUJBQWlCO1FBQ2IsSUFBSSxNQUFNLEdBQUcsSUFBSSxlQUFNLEVBQUUsQ0FBQztRQUMxQixJQUFJLGFBQWEsR0FBRyxJQUFJLDZCQUFhLEVBQUUsQ0FBQztRQUV4QyxhQUFhLENBQUMsc0JBQXNCLENBQUMsaUNBQWlDLENBQUMsQ0FBQztRQUV4RSxrQkFBa0I7UUFDbEIsTUFBTSxDQUFDLGVBQWUsRUFBRSxDQUFDLEtBQUssRUFBRSxDQUFDO0lBRXJDLENBQUM7SUFFRCxtQ0FBbUM7SUFDbkMsaUJBQWlCO1FBQ2IsSUFBSSxNQUFNLEdBQUcsSUFBSSxlQUFNLEVBQUUsQ0FBQztRQUMxQixJQUFJLGFBQWEsR0FBRyxJQUFJLDZCQUFhLEVBQUUsQ0FBQztRQUN4Qyw4Q0FBOEM7UUFDOUMsSUFBSTtRQUNKLDBCQUEwQjtRQUMxQiwwQkFBMEI7UUFDMUIsTUFBTTtRQUVOLGFBQWEsQ0FBQyxzQkFBc0IsQ0FBQyw2QkFBNkIsQ0FBQyxDQUFDO1FBQ3BFLE1BQU0sQ0FBQyxhQUFhLEVBQUUsQ0FBQyxLQUFLLEVBQUUsQ0FBQztJQUNuQyxDQUFDO0NBR0o7QUE5RkQsd0JBOEZDIn0=