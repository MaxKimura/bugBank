const elements = require('../../fixtures/login.json');

class LoginPage {
  visit() {
    cy.visit('/');
  }

  fillEmail(email) {
    cy.get(elements.input_email)
      .first()
      .type(email);
  }

  fillPassword(password) {
    cy.get(elements.input_password)
      .first()
      .type(password);
  }

  submit() {
    cy.contains('Acessar').click();
  }

  login(email, password) {
    this.fillEmail(email);
    this.fillPassword(password);
    this.submit();
  }

  errorMessageShouldBeVisible() {
    cy.get('.styles__ContainerContent-sc-8zteav-1')
      .should('be.visible')
      .contains('Usuário ou senha inválido');
  }
  
}

export default new LoginPage();
