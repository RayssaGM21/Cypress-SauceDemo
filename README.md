# Automação Web com Cypress — SauceDemo

Este projeto contém a automação dos testes end-to-end do site [**SauceDemo**](https://www.saucedemo.com/) utilizando o framework **Cypress**.
Foi desenvolvido como **atividade avaliativa** da disciplina de Automação Web, cobrindo as principais funcionalidades do sistema.

---

### Tecnologias utilizadas

* [Node.js](https://nodejs.org/)
* [Cypress](https://www.cypress.io/)
* JavaScript (ES6)

---

### Estrutura do Projeto

```
cypress/
 └── e2e/
      ├── login.cy.js
      ├── products.cy.js
      ├── cart.cy.js
      └── checkout.cy.js
```

**Descrição dos arquivos:**

* **login.cy.js** → Testes da funcionalidade de Login
* **products.cy.js** → Testes da exibição e ordenação de produtos
* **cart.cy.js** → Testes de adição, remoção e visualização do carrinho
* **checkout.cy.js** → Testes do fluxo de checkout (preenchimento, finalização e cancelamento)

---

### Funcionalidades testadas

#### Login

* Login com credenciais válidas → redireciona para a página de produtos
* Login com senha inválida → exibe mensagem de erro
* Login com usuário bloqueado → mostra aviso de bloqueio
* Login com campos vazios → impede login e exibe alerta

#### Produtos

* Exibição da lista de produtos após login
* Ordenação **A → Z** e **Z → A** validando a sequência alfabética

#### Carrinho

* Adicionar 1 produto → contador do carrinho = 1
* Adicionar 2 produtos → contador do carrinho = 2
* Remover produto → contador é atualizado
* Visualizar carrinho → itens adicionados são exibidos corretamente

#### Checkout

* Preencher dados válidos → avança para a página de revisão
* Campos vazios → exibe mensagem de erro obrigatória
* Finalizar compra → exibe mensagem “Thank you for your order!”
* Cancelar checkout → retorna à página de produtos

---

### Como executar o projeto

#### Clonar o repositório

```bash
git clone https://github.com/RayssaGM21/Cypress-SauceDemo.git
cd Cypress-SauceDemo
```

#### Instalar as dependências

```bash
npm install
```

#### Abrir o Cypress

```bash
npx cypress open
```

> Em seguida, selecione o navegador e clique em um dos arquivos de teste (`login.cy.js`, `products.cy.js`, etc.) para executá-los.

---

### Boas práticas aplicadas

* Uso de `beforeEach` para setup inicial de cada teste
* Dados de usuário e checkout armazenados em variáveis
* Asserts claros com `.should()` e `.contain.text()`
* Testes independentes e organizados por funcionalidade

---

### Autor

**Rayssa Gomides MArconato RA: 2001130**
Projeto desenvolvido para a atividade de **Automação Web com Cypress**
Sistema testado: [https://www.saucedemo.com/](https://www.saucedemo.com/)

