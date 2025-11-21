let menus = document.getElementById('menus');
let subset_3 = document.getElementById('subset_3');

let is_visible = false;

function showMenu(){
    if(is_visible == false){
        subset_3.classList.remove('hidden');
        subset_3.classList.add('visible');

        is_visible = true;
    }else{
        subset_3.classList.remove('visible');
        subset_3.classList.add('hidden');

        is_visible = false;
    }
}



document.addEventListener("DOMContentLoaded", function () {
  const cartIcon = document.getElementById("cart-icon");
  const cartDropdown = document.getElementById("cart-dropdown");
  const cartItemsList = document.getElementById("cart-items");

  
  cartIcon.addEventListener("click", function () {
    cartDropdown.style.display =
      cartDropdown.style.display === "block" ? "none" : "block";
  });

  const addToCartButtons = document.querySelectorAll(".chup");

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productCard = button.closest(".product-card");

      if (!productCard) return;

    
      const clonedCard = productCard.cloneNode(true);

      
      const oldButton = clonedCard.querySelector(".chup");
      if (oldButton) {
        oldButton.remove();
      }

     
      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.classList.add("remove-btn");

      removeBtn.addEventListener("click", function () {
        clonedCard.remove();
      });

      clonedCard.appendChild(removeBtn);

    
      cartItemsList.appendChild(clonedCard);
    });
  });
});