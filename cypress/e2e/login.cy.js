describe('Проверка авторизации', function () {

   it('1.Верный логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/');// зашли на сайт
        

        cy.get('#mail').type('german@dolnikov.ru');//ввели верный логин
        cy.get('#pass').type('qa_one_love1');// ввели верный пароль
        cy.get('#loginButton').click();// нажали на кнопку войти

        cy.get('#messageHeader').contains('Авторизация прошла успешно');// проверить что после авт виден текст
        cy.get('#messageHeader') .should('be.visible');
      cy.get('#exitMessageButton .exitIcon').should('be.visible')
      })


      it('2.Проверка восстановления пароля', function () {
        cy.visit('https://login.qa.studio/');// зашли на сайт
        
        cy.get('#forgotEmailButton').click();// нашли и нажали восстановить пароль
        cy.get('#mailForgot').type('german@dolnikov.ru')// нашли и ввели почту
        cy.get('#restoreEmailButton').click();// нашли и нажали кнопку отправить код

        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail')// пользователю виден текст
        cy.get('#messageHeader').should('be.visible');
        cy.get('#exitMessageButton .exitIcon').should('be.visible');
      })



    it('3.Верный логин и неверный пароль', function () {
        cy.visit('https://login.qa.studio/');// зашли на сайт
        
        cy.get('#mail').type('german@dolnikov.ru');//ввели верный логин
        cy.get('#pass').type('qa_one_love7');// ввели неверный пароль
        cy.get('#loginButton').click();// нажали на кнопку войти

        cy.get('#messageHeader').contains('Такого логина или пароля нет');// проверить что после авт виден текст
        cy.get('#messageHeader') .should('be.visible');
      cy.get('#exitMessageButton .exitIcon').should('be.visible')
      })

     it('4.Неверный логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/');// зашли на сайт
        
        cy.get('#mail').type('gurman@dolnikov.ru');//ввели неверный логин
        cy.get('#pass').type('qa_one_love7');// ввели верный пароль
        cy.get('#loginButton').click();// нажали на кнопку войти

        cy.get('#messageHeader').contains('Такого логина или пароля нет');// проверить что после авт виден текст
        cy.get('#messageHeader') .should('be.visible');
      cy.get('#exitMessageButton .exitIcon').should('be.visible')
      })


    it('5.Проверка, что в логине есть @', function () {
        cy.visit('https://login.qa.studio/');// зашли на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');// проверили цвет кнопки восст. пароль

        cy.get('#mail').type('germanlnikov.ru');//ввели логин без @
        cy.get('#pass').type('qa_one_love1');// ввели верный пароль
        cy.get('#loginButton').click();// нажали на кнопку войти

        cy.get('#messageHeader').contains('Нужно исправить проблему валидации');// проверить что после авт виден текст
        cy.get('#messageHeader').should('be.visible');
        cy.get('#exitMessageButton .exitIcon').should('be.visible');
      })

      it('6. Проверка на приведение к строчным буквам в логине', function () {
        cy.visit('https://login.qa.studio/');// зашли на сайт
        

        cy.get('#mail').type('GerMan@Dolnikov.ru');//ввели верный логин
        cy.get('#pass').type('qa_one_love1');// ввели верный пароль
        cy.get('#loginButton').click();// нажали на кнопку войти

        cy.get('#messageHeader').contains('Авторизация прошла успешно');// проверить что после авт виден текст
        cy.get('#messageHeader') .should('be.visible');
      cy.get('#exitMessageButton .exitIcon').should('be.visible')
      })




})
