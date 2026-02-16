const elements = require('../../fixtures/registerUser.json');

class RegisterPage {
  visit() {
    cy.visit('/');
  }

  openRegisterModal() {
    cy.get('.ihdmxA').click();
  }

  fillEmail(email) {
    cy.get(elements.input_email)
      .last()
      .type(email, { force: true });
  }

  fillName(name) {
    cy.get(elements.input_name)
      .type(name, { force: true });
  }

  fillPassword(password) {
    cy.get(elements.input_password)
      .last()
      .type(password, { force: true });
  }

  fillPasswordConfirmation(password) {
    cy.get(elements.input_password_confirmation)
      .type(password, { force: true });
  }

  toggleAddBalance() {
    cy.get('#toggleAddBalance').click({ force: true });
  }

  submit() {
    cy.contains('Cadastrar').click({ force: true });
  }

  register({ email, name, password, addBalance = false }) {
    if (email) this.fillEmail(email);
    if (name) this.fillName(name);
    if (password) {
      this.fillPassword(password);
      this.fillPasswordConfirmation(password);
    }
    if (addBalance) this.toggleAddBalance();

    this.submit();
  }

  successMessageShouldBeVisible() {
    cy.get('#modalText')
      .should('be.visible')
      .contains('criada com sucesso');
  }

  requiredFieldMessageShouldBeVisible() {
    cy.contains('É campo obrigatório')
      .should('have.css', 'visibility', 'visible');
  }

  invalidEmailMessageShouldBeVisible() {
    cy.contains('Formato inválido')
      .should('have.css', 'visibility', 'visible');
  }
}

export default new RegisterPage();
