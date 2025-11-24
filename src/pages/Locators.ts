export const LoginLocators = {
  username: '#user-name',
  password: '#password',
  loginBtn: '#login-button',
  errorMsg: '[data-test="error"]'
};

export const ProductsLocators = {
  productTitle: '.title',
  product: (product: string) => `//div[@class='inventory_item_name ' and text()='${product}']`,
  addToCart: (product: string) => `//div[@class='inventory_item_name ' and text()='${product}']/ancestor::div[@class='inventory_item']//button`,
  cartIconBadge : 'shopping_cart_badge',
  cartIcon: '.shopping_cart_link',
  sortSelect: '.product_sort_container',
  itemName: '.inventory_item_name',
  itemPrice: '.inventory_item_price'
};

export const CartLocators = {
  cartItem: '.cart_item',
  checkoutBtn: '[data-test="checkout"]',
  firstName: '[data-test="firstName"]',
  lastName: '[data-test="lastName"]',
  postalCode: '[data-test="postalCode"]',
  continueBtn: '[data-test="continue"]',
  finishBtn: '[data-test="finish"]',
  completeHeader: '.complete-header'
};