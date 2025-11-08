describe('Funcionalidade: Checkout', () => {

    const dadosCheckout = {
        nome: 'Maria',
        sobrenome: 'Silva',
        cep: '12345-678'
    };

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type(Cypress.env("usuarios").valido.username);
        cy.get('[data-test="password"]').type(Cypress.env("usuarios").valido.password);
        cy.get('[data-test="login-button"]').click();

        cy.url().should('include', '/inventory.html');

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        cy.get('.shopping_cart_link').click();

        cy.get('.cart_item').should('have.length.at.least', 1);

        cy.get('[data-test="checkout"]').click();
        cy.url().should('include', '/checkout-step-one.html');
    });

    // 1
    it('Dado que o usuário está logado Quando preencher dados válidos no checkout Então deve avançar para página de revisão', () => {
        cy.get('[data-test="firstName"]').type(dadosCheckout.nome);
        cy.get('[data-test="lastName"]').type(dadosCheckout.sobrenome);
        cy.get('[data-test="postalCode"]').type(dadosCheckout.cep);
        cy.get('[data-test="continue"]').click();

        cy.url().should('include', '/checkout-step-two.html');
        cy.get('.summary_info').should('be.visible');
    });

    // 2
    it('Dado que o usuário está logado Quando não preencher campos no checkout Então deve exibir aviso de dados obrigatórios', () => {
        cy.get('[data-test="continue"]').click();

        cy.get('[data-test="error"]').should('be.visible')
            .and('contain.text', 'Error: First Name is required');
    });

    // 3
    it('Dado que o usuário está logado Quando finalizar compra Então deve exibir mensagem “Thank you for your order!”', () => {
        cy.get('[data-test="firstName"]').type(dadosCheckout.nome);
        cy.get('[data-test="lastName"]').type(dadosCheckout.sobrenome);
        cy.get('[data-test="postalCode"]').type(dadosCheckout.cep);
        cy.get('[data-test="continue"]').click();

        cy.get('[data-test="finish"]').click();

        cy.url().should('include', '/checkout-complete.html');
        cy.get('.complete-header').should('contain.text', 'Thank you for your order!');
    });

    // 4
    it('Dado que o usuário está logado Quando cancelar checkout Então deve retornar para lista de produtos', () => {
        cy.get('[data-test="firstName"]').type(dadosCheckout.nome);
        cy.get('[data-test="lastName"]').type(dadosCheckout.sobrenome);
        cy.get('[data-test="postalCode"]').type(dadosCheckout.cep);
        cy.get('[data-test="cancel"]').click();

        cy.url().should('include', '/cart.html');
        cy.get('.title').should('contain.text', 'Your Cart');
    });
});