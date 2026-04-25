import Login from '../pages/login'


describe('template spec', () => {

  beforeEach(() => {     
    Login.visitarPagina()
    
    
  })
  it('passes', () => {
    Login.preenchercredenciaissValidas()

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'). click()
    cy.get('[data-test="remove-sauce-labs-backpack"]').click()



  })
  it('no passe',() => {   
  
    Login.preenchercredenciaissInvalidas()
   
  })
     
})