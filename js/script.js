// Select all relevant DOM elements
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const likeBtns = document.querySelectorAll(".fa-heart");
const totalPriceEl = document.querySelector(".total");

// Function to update total price
function updateTotal() {
  let total = 0;
  const cards = document.querySelectorAll(".card-body .card");
  cards.forEach((card) => {
    const unitPrice = parseFloat(card.querySelector(".unit-price").textContent);
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });
  totalPriceEl.textContent = `${total} $`;
}

// Plus button functionality
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.nextElementSibling;
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });
});

// Minus button functionality
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantityEl = btn.previousElementSibling;
    let currentQty = parseInt(quantityEl.textContent);
    if (currentQty > 0) {
      quantityEl.textContent = currentQty - 1;
      updateTotal();
    }
  });
});

// Delete button functionality
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".card-body").remove();
    updateTotal();
  });
});

// Like button functionality
likeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.style.color = btn.classList.contains("liked") ? "red" : "black";
  });
});
