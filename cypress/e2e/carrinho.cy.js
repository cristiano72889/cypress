import Login from "../pages/login"
import Herder from "../pages/header"
import Inventory from "../pages/inventory"
import Cart from "../pages/cart"



describe('Carrinho', () => {

  beforeEach(() => {
    // Arrange
    Login.visitarPagina()
    Login.preenchercredenciaissValidas()

})

  it('Adicionar produto ao carrinho com sucesso', () => {
    // Act
    Inventory.adicionarProduto('Sauce Labs Backpack')

    // Assert

    const qtdQuemTemNoCarrinho =1 

    Herder.validarQueCarrinhoPossuiItens(qtdQuemTemNoCarrinho)
    Herder.navegarParaCarrinho()
    Cart.validarProdutoPresentNoCarrinho()
    

  })

  it('Remover produto do carrinho com sucesso', () => {
    // Arrange

    Inventory.adicionarProduto('Sauce Labs Backpack')

    // Act
    Inventory.removerProduto('Sauce Labs Backpack')
    // Assert
    Herder.validarQueNaoCarrinhoPossuiItens()

  })
  
})

