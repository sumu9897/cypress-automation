describe("Sauce Demo", () => {
  it("should log in and display products", () => {
    cy.visit("https://www.saucedemo.com/");

    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    cy.url().should("include", "/inventory.html");

    cy.get(".title").should("contain.text", "Products");
  });
});
