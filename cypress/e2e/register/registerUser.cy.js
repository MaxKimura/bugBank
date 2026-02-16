import RegisterPage from '../../support/pages/registerPage';

describe('Registro de usuário', () => {
  beforeEach(() => {
    RegisterPage.visit();
    RegisterPage.openRegisterModal();
  });

  it('Registro de usuário com sucesso', () => {
    RegisterPage.register({
      email: Cypress.env('EMAIL'),
      name: Cypress.env('NOME_USUARIO'),
      password: Cypress.env('PASSWORD'),
      addBalance: true
    });

    RegisterPage.successMessageShouldBeVisible();
  });

  it('Registro sem preenchimento de campos obrigatórios', () => {
    RegisterPage.register({
      name: Cypress.env('NOME_USUARIO'),
      addBalance: true
    });

    RegisterPage.requiredFieldMessageShouldBeVisible();
  });

  it('Registro com formato de e-mail inválido', () => {
    RegisterPage.register({
      email: Cypress.env('EMAIL_INVALIDO'),
      name: Cypress.env('NOME_USUARIO'),
      password: Cypress.env('PASSWORD')
    });

    RegisterPage.invalidEmailMessageShouldBeVisible();
  });
});
