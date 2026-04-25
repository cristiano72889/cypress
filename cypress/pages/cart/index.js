import { elements } from "../cart/elements";


class Cart {

    validarUrl(){

        cy.url().should('eq','https://www.saucedemo.com/cart.html')
        cy.screenshot()
    }
    validarProdutoPresentNoCarrinho() {

        cy.contains('Sauce Labs Backpack').should('be.visible')
        cy.screenshot('produto adicionado')
       


    }




}
export default new Cart()
