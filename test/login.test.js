import assert from 'node:assert';
import { Builder, Browser, By, Key, until } from 'selenium-webdriver'; // module VS commonjs const { Builder, Browser } = require('selenium-webdriver')

describe( 'Teste do Móodulo de Login', function() {

    it('Deve permitir o login com credenciais válidas', async () => {
        // Arrange (Criar constantes com credencias e mensagens esperadas)
        const driver = await new Builder().forBrowser(Browser.CHROME).build();
        await driver.get('https://quick-notes.club/'); 

        //Act (interagir com a aplicação fazendo login)
        await driver.findElement(By.id('login-email')).sendKeys('danielcolona@gmail.com');
        await driver.findElement(By.id('login-password')).sendKeys('dNM7pVgV3ACS95P', Key.RETURN);

        //Assert (Validar que o teste passou)
        await driver.wait(until.elementIsVisible(driver.findElement(By.id('user-name'))), 5000);
        const saudacao = await driver.findElement(By.id('user-name')).getText();
        assert.equal(saudacao, 'Hi, Daniel Colona')


    });
});

// Daniel Colona dNM7pVgV3ACS95P