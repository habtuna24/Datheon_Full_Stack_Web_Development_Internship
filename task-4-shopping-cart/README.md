<div align="center">

# 🛍️ ShopEase: Product Catalog & Shopping Cart

**A responsive e-commerce storefront with live product data, filtering and a slide-out cart.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## 📖 Overview

ShopEase is a front-end e-commerce store built with **vanilla HTML, CSS and JavaScript (ES6+)**. It fetches real product data from the [FakeStoreAPI](https://fakestoreapi.com/products), displays it in a responsive grid, and includes a full shopping cart with quantity controls, tax and shipping calculation, and a simulated checkout.

## ✨ Features

- 🌐 **Live data** fetched asynchronously from FakeStoreAPI (`async/await` with error handling and a retry button)
- 🧱 **Product cards** with image, rating stars, price and badges (Top Rated, Best Seller)
- 🗂️ **Category filters:** Electronics, Jewelry and Clothing
- 🔍 **Search** and **sorting** (price low to high, high to low, top rated)
- 🛒 **Slide-out cart drawer** with a live item counter badge on the navbar
- ➕➖ **Quantity controls** and item removal
- 🧮 **Automatic calculation** of subtotal, 10% tax and shipping (free over $100)
- 💾 **Cart saved in localStorage**, so it survives page reloads
- 🧾 **Simulated checkout** with a modal form and order confirmation
- 📱 **Responsive CSS Grid layout** for mobile, tablet and desktop

## 🛠️ Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure |
| CSS3 (Grid, Flexbox) | Responsive layout, drawer and animations |
| JavaScript (ES6+) | State management and cart logic |
| Fetch API, async/await | Loading product data |
| localStorage API | Saving the cart |

🌐 **Live demo:** [shopping-cart](https://habtuna24.github.io/Datheon_Full_Stack_Web_Development_Internship/task-4-shopping-cart/)

## 🚀 Getting Started

No installation is needed. An internet connection is required to load the products.

1. **Clone** the repository:
   ```bash
   git clone https://github.com/habtuna24/Datheon_Full_Stack_Web_Development_Internship.git
   cd Datheon_Full_Stack_Web_Development_Internship/task-4-shopping-cart
   ```
2. **Open** the folder and double-click `index.html`.

## 📁 Project Structure

```
shopping-cart/
├── index.html    # Page structure, cart drawer and checkout modal
├── style.css     # Styling, grid layout and animations
├── script.js     # Fetching, filtering and cart logic
└── README.md     # Project documentation
```

## 🧠 How It Works

- **State:** `products` (from the API), `cart` (a list of `{ id, qty }`), plus the current category, search term and sort option.
- **Cart actions:** `addToCart()`, `removeFromCart()`, `updateQuantity()` and `calculateTotal()` update the state, then `renderCart()` redraws the drawer.
- **Totals:** subtotal + 10% tax + $5 shipping, which is free when the subtotal is $100 or more.
- **Safety:** all product text is inserted with `textContent`, which prevents HTML injection.

## 🔮 Future Improvements

- Product detail pages
- Wishlist / favorites
- Discount codes
- Dark mode

## 👤 Author

**Habtamu Teklehaymanot**
GitHub: [@habtuna24](https://github.com/habtuna24)

---

<div align="center">

Built as part of the Datheon Full Stack Web Development Internship.

</div>
