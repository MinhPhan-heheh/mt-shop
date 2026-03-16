// Lấy giỏ hàng từ localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Thêm sản phẩm vào giỏ
function addToCart(productName, price) {
  cart.push({ name: productName, price: price });

  // Lưu lại
  localStorage.setItem("cart", JSON.stringify(cart));

  // Cập nhật số lượng
  updateCartCount();

  alert("🛒 Đã thêm " + productName + " vào giỏ hàng!");
}

// Cập nhật số lượng giỏ
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.innerText = cart.length;
  }
}

// Load lại khi mở trang
window.onload = updateCartCount;
