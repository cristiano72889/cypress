import { elements as el} from "./elements"

class Login {

    visitarPagina() {
        cy.visit('https://saucedemo.com')
    }

    preenchercredenciaissValidas(){
    cy.get(el.username).type('standard_user')
    cy.get(el.password).type('secret_sauce')
    cy.get(el.loginbutton).click()
    }

    preenchercredenciaissInvalidas(){
    cy.get(el.username).type('standard_user')
    cy.get(el.password).type('1113')
    cy.get(el.loginbutton).click()
    cy.screenshot('no passe')

    }
    validarErroCredencialInvalida(){      
    cy.get(el.erroMessage)
    .should('contain.text','Username and password do not match any user in this service')
    cy.url().should('eq','https://www.saucedemo.com/cart.html')
    cy.screenshot('no passe')

    }
}

export default new Login()