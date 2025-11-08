describe('Funcionalidade: Login', () => {

    beforeEach(() => {
        cy.visit('/');
    });

    // 1
    it('Dado credenciais válidas Quando realizar Login Então deve redirecionar para página de produtos', () => {
        cy.get('[data-test="username"]').type(Cypress.env("usuarios").valido.username);
        cy.get('[data-test="password"]').type(Cypress.env("usuarios").valido.password);
        cy.get('[data-test="login-button"]').click();

        cy.url().should('include', '/inventory.html');
        cy.get('.title').should('contain.text', 'Products');
    });

    // 2
    it('Dado credenciais inválidas Quando realizar Login Então deve exibir mensagem de erro', () => {
        cy.get('[data-test="username"]').type(Cypress.env("usuarios").senhaInvalida.username);
        cy.get('[data-test="password"]').type(Cypress.env("usuarios").senhaInvalida.password);
        cy.get('[data-test="login-button"]').click();

        cy.get('[data-test="error"]').should('be.visible')
            .and('contain.text', 'Username and password do not match any user');
    });

    // 3
    it('Dado credenciais de um usuário bloqueado Quando realizar Login Então deve exibir mensagem “user has been locked out”', () => {
        cy.get('[data-test="username"]').type(Cypress.env("usuarios").bloqueado.username);
        cy.get('[data-test="password"]').type(Cypress.env("usuarios").bloqueado.password);
        cy.get('[data-test="login-button"]').click();

        cy.get('[data-test="error"]').should('be.visible')
            .and('contain.text', 'Epic sadface: Sorry, this user has been locked out.');
    });

    // 4
    it('Dado credenciais vazias Quando realizar Login Então deve impedir login e exibir alerta', () => {
        cy.get('[data-test="login-button"]').click();

        cy.get('[data-test="error"]').should('be.visible')
            .and('contain.text', 'Username is required');
    });
});