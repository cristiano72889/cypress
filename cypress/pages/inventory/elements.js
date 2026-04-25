export const elements = {
  addToCart: (itemName) => `[data-test="add-to-cart-${transform(itemName)}"]`,
  removeToCart: (itemName) => `[data-test="remove-${transform(itemName)}"]`
}

function transform(texto) {
    return texto.replaceAll(' ','-').toLowerCase()
}