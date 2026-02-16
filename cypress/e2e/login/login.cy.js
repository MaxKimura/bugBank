import LoginPage from '../../support/pages/loginPage'
import RegisterPage from '../../support/pages/registerPage';


describe('Login do sistema', () => {

  it('Login com sucesso', () => {
    RegisterPage.visit();
    RegisterPage.openRegisterModal();
    RegisterPage.register({
          email: Cypress.env('EMAIL'),
          name: Cypress.env('NOME_USUARIO'),
          password: Cypress.env('PASSWORD'),
          addBalance: true
        });
    
    RegisterPage.successMessageShouldBeVisible();

    LoginPage.visit();

    LoginPage.login(
      Cypress.env('EMAIL'),
      Cypress.env('PASSWORD')
    );
    cy.location('pathname').should('eq', '/home');
  });

  it('Login incorreto', () => {
    LoginPage.visit();
    LoginPage.login(
      Cypress.env('EMAIL'),
      Cypress.env('PASSWORD_INVALIDO')
    );

    LoginPage.errorMessageShouldBeVisible();
  });
});
