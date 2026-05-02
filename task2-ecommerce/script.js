let quantity = 1;

function increaseQty(){
  quantity++;
  document.getElementById("quantity").innerText = quantity;
}

function decreaseQty(){

  if(quantity > 1){
    quantity--;
    document.getElementById("quantity").innerText = quantity;
  }
}

function addToCart(){

  document.getElementById("cart-message").innerText =
  quantity + " item(s) added to cart";
}