const cartCounter = document.getElementById('cart-count');
const addCartButtons = document.querySelectorAll('.add-cart');

let itemCount = 0;

addCartButtons.forEach((button) => {
  button.addEventListener('click', () => {
    itemCount += 1;
    cartCounter.textContent = itemCount;
  });
});
