describe("Demo Applitools", () => {
  it("should log in and display products", () => {
    cy.visit("https://demo.applitools.com/");

    cy.get("#username").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#log-in").click();

    cy.url().should("include", "/app.html");
    cy.get(".logo-label").should("contain.text", "ACME");
  });
});
