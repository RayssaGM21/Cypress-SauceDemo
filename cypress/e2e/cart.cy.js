describe('Funcionalidade: Carrinho', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type(Cypress.env("usuarios").valido.username);
        cy.get('[data-test="password"]').type(Cypress.env("usuarios").valido.password);
        cy.get('[data-test="login-button"]').click();

        cy.url().should('include', '/inventory.html');
    });

    // 1
    it('Dado que o usuário está logado Quando adicionar 1 produto ao carrinho Então o contador do carrinho deve ser igual a 1', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

        cy.get('.shopping_cart_badge').should('have.text', '1');
    });

    // 2
    it('Dado que o usuário está logado Quando adicionar 2 produtos ao carrinho Então o contador do carrinho deve ser igual a 2', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        cy.get('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

        cy.get('.shopping_cart_badge').should('have.text', '2');
    });

    // 3
    it('Dado que o usuário está logado Quando remover produto do carrinho Então o carrinho atualiza corretamente', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
        cy.get('.shopping_cart_badge').should('have.text', '1');

        cy.get('[data-test="remove-sauce-labs-fleece-jacket"]').click();

        cy.get('.shopping_cart_badge').should('not.exist');
    });

    // 4
    it('Dado que o usuário está logado Quando visualizar o carrinho Então os itens adicionados devem ser exibidos', () => {
        cy.get('[data-test="add-to-cart-sauce-labs-onesie"]').click();
        cy.get('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
        cy.get('.shopping_cart_badge').should('have.text', '2');

        cy.get('.shopping_cart_link').click();
        cy.url().should('include', '/cart.html');

        cy.get('.cart_item').should('have.length', 2);
        cy.get('.inventory_item_name').should(($names) => {
            const nomes = [...$names].map(el => el.innerText.trim());
            expect(nomes).to.include.members([
                'Sauce Labs Onesie',
                'Test.allTheThings() T-Shirt (Red)'
            ]);
        });
    });
});