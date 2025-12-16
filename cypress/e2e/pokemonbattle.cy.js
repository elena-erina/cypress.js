describe('Функции покупка аватар на сайте https://pokemonbattle.ru/login', function () {

   it('1.Верный логин и верный пароль', function () {
        cy.visit('https://pokemonbattle.ru/login/');// зашли на сайт
        

        cy.get('#k_email').type(User_login);//ввели верный логин
        cy.get('#k_password').type('User_password');// ввели верный пароль
        cy.get('.MuiButton-root').click()// нажали на кнопку войти

        cy.get('.header_card_trainer').click()// нажали на карточку тренера, чтобы провалиться
        cy.get('[data-qa="shop"]').click()// нажали на кнопку "Смена аватара"

        cy.get('.available > button').first().click();// выбрали первый доступный аватар

        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('5467929858074128');//ввели номер карты для оплаты
        cy.get(':nth-child(1) > .style_1_base_input').type('12/25');// ввели срок действия
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125');// ввели cvv-код
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('Kubo Kot');// ввели имя владельца карты
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click()// нажали на кнопку оплатить
        
        cy.get('.style_1_base_input').type('56456')// ввели код из пуша или смс
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click()// нажали кнопку "Оплатить"
        cy.get('.payment_status_top_title').contains('Покупка прошла успешно');// проверить, что пользователю виден текст



        
      })
    })
      //зайти на сайт
      // ввести логин
      //ввести пароль
      // зайти в карточку своего тренера
      // нажать кнопку "Смена аватара"
      // выбрать любой доступный аватар
      // нажать кнопку "Купить"
      // ввести номер карты
      // ввести срок действия карты
      // ввести cvv карты
      // ввести и и фамилию владельца карты
      // нажать кнопку оплатить

