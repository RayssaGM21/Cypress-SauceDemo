describe('Funcionalidade: Produtos', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.get('[data-test="username"]').type(Cypress.env("usuarios").valido.username);
        cy.get('[data-test="password"]').type(Cypress.env("usuarios").valido.password);
        cy.get('[data-test="login-button"]').click();

        cy.url().should('include', '/inventory.html');
    });

    // 1
    it('Dado que o usuário está logado Quando navegar para a tela de listagem de produtos Então todos os produtos devem ser mostrados após login', () => {
        cy.get('.inventory_item').should('have.length', 6);
        cy.get('.inventory_item_name').each(($el) => {
            cy.wrap($el).should('be.visible');
        });
    });

    // 2
    it('Dado que o usuário está logado Quando aplicar o filtro de Ordenação A → Z Então os produtos devem ser listados em ordem alfabética crescente', () => {
        cy.get('[data-test="product-sort-container"]').select('az');

        cy.get('.inventory_item_name').then(($elements) => {
            const nomes = [...$elements].map(el => el.innerText.trim());
            const ordenado = [...nomes].sort();
            expect(nomes).to.deep.equal(ordenado);
        });
    });

    // 3
    it('Dado que o usuário está logado Quando aplicar o filtro de Ordenação Z → A Então os produtos devem ser listados em ordem alfabética decrescente', () => {
        cy.get('[data-test="product-sort-container"]').select('za');

        cy.get('.inventory_item_name').then(($elements) => {
            const nomes = [...$elements].map(el => el.innerText.trim());
            const ordenado = [...nomes].sort().reverse();
            expect(nomes).to.deep.equal(ordenado);
        });
    });
});