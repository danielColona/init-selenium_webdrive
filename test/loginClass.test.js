import assert from 'node:assert';
import { Builder, Browser, By, Key, until } from 'selenium-webdriver'; // module VS commonjs const { Builder, Browser } = require('selenium-webdriver')

// const { Builder, Browser, By, Key, until } = require('selenium-webdriver');

class LoginPage {
  #driver
  
  tabLogin = By.css('button[data-tab="login"]')
  campoEmail = By.id('login-email')
  campoPassword = By.id('login-password')
  botaoLogin = By.css('.btn-primary')
  
  constructor(driver) {
    this.#driver = driver
  }
  
  async clicarNaTabLogin() {
    await this.#driver.findElement(this.tabLogin).click();
  }
  
  async preencherEmail(email) {
    await this.#driver.findElement(this.campoEmail).sendKeys(email);
  }  
  
  async preencherSenha(senha) {
    await this.#driver.findElement(this.campoPassword).sendKeys(senha);
  }
  
  async efetuarLogin() {
    await this.#driver.findElement(this.botaoLogin).click();
  }
}

let driver = await new Builder().forBrowser(Browser.CHROME).build()
driver.get('https://quick-notes.club');

new LoginPage(driver)
       .clicarNaTabLogin()
       .preencherEmail('danielcolona@gmail.com')
       .preencherSenha('dNM7pVgV3ACS95P')
       .efetuarLogin()

