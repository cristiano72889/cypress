import { elements as el } from "./elements"


class Inventory {
  adicionarProduto(itemName) {
    cy.get(el.addToCart(itemName)).click()
  }
  removerProduto (itemName) {
     cy.get(el.removeToCart(itemName)).click()

  }

}

export default new Inventory()