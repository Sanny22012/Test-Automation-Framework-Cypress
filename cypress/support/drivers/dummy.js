const testData = require("../fixtures/test_data/data.json")

testData.forEach((testCase) => {
    describe("Dynamic Data Test", () => {
        beforeEach(() => {
            cy.visit('/login')
            cy.login({
                username: 'username',
                password: 'password'
            });
        });

        it("Makes sure the ${ testCase.title }} is visible", function () {
            cy.visit("${ testCase.Location }")
            cy.contains(`Welcome to the ${testCase.Title}`).should("be.visible")
        });
    });
});