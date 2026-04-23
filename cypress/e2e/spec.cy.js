describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://saucedemo.com')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'). click()
    cy.get('[data-test="remove-sauce-labs-backpack"]').click()
    cy.url().should('eq','https://www.saucedemo.com/inventory.html')
  })
  it('no passe',() => {
    cy.visit('https://saucedemo.com')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_1113')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('be.visible')
  })
  it('carrinho',() => {
    cy.visit('https://saucedemo.com')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('.shopping_cart_badge').should('be.visible').and('have.text','1')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.url().should('eq','https://www.saucedemo.com/cart.html')
    cy.contains('Sauce Labs Backpack').should('be.visible')
   

    
  })
})