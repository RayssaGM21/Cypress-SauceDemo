const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
    },
    baseUrl: "https://www.saucedemo.com/",
  },

  env: {
    usuarios: {
      valido: {
        username: "standard_user",
        password: "secret_sauce",
      },
      senhaInvalida: {
        username: "standard_user",
        password: "senha_errada",
      },
      bloqueado: {
        username: "locked_out_user",
        password: "secret_sauce",
      },
    },
  },
});