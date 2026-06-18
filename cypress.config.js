require('dotenv').config();
const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor"); //add plugin para cucumber
const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild"); //add plugin para esbuild

async function setupNodeEvents(on, config) {
  await addCucumberPreprocessorPlugin(on, config);

  on(
    "file:preprocessor",
    createBundler({
      plugins: [createEsbuildPlugin(config)], //add plugin para esbuild
    })
  );

  on("before:browser:launch", (browser, launchOptions) => {
    if (browser.family === "chromium") {
      launchOptions.preferences = launchOptions.preferences || {};
      launchOptions.preferences.profile =
        launchOptions.preferences.profile || {};
      launchOptions.preferences.profile.default_content_setting_values = {
        ...launchOptions.preferences.profile.default_content_setting_values,
        geolocation: 1,
      };
    }

    return launchOptions;
  });

  return config;
}

module.exports = defineConfig({
  viewportWidth: 1366, //largura da viewport
  viewportHeight: 768, //altura da viewport
  defaultCommandTimeout: 10000, //tempo de espera para o comando default

  env: {
    CYPRESS_USERNAME: process.env.CYPRESS_USERNAME, //usuário
    CYPRESS_PASSWORD: process.env.CYPRESS_PASSWORD, //senha
    CYPRESS_DUX_ORIGIN: "https://qa-duxcloud.minervafoods.com", //url do duxcloud
  },

  e2e: {
    baseUrl: "https://qa-portalcomprador.minervafoods.com", //url da aplicação
    specPattern: "cypress/e2e/**/*.feature", //padrão de arquivos para os testess
    setupNodeEvents, //função para configurar o node events
  },
});