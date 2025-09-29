// ✅ Product Class
class Product {
  constructor(name, category, price, discount = null) {
    this.name = name;
    this.category = category;
    this.price = price;
    this.discount = discount;
  }

  getFinalPrice() {
    return this.discount ?? this.price;
  }

  display() {
    return `${this.name} (${this.category}) - ₱${this.getFinalPrice().toFixed(2)}`;
  }
}

// ✅ Sample Product List
const products = [
  new Product("Dog Leash", "Accessories", 299),
  new Product("Natural Dog Shampoo", "Bestseller", 550, 470),
  new Product("Cat Tree Tower", "New Arrivals", 2500, 2300),
  new Product("Rubber Ball", "Toys", 199),
  new Product("Gourmet Dog Treats", "Limited Time", 399, 299)
];

// ✅ Display products in console
products.forEach(product => console.log(product.display()));

// ✅ Contact Form Class
class ContactForm {
  constructor(selector) {
    this.form = document.querySelector(selector);
    if (!this.form) return;

    this.nameInput = this.form.querySelector('input[type="text"]');
    this.emailInput = this.form.querySelector('input[type="email"]');
    this.messageInput = this.form.querySelector('textarea');

    this.form.addEventListener("submit", this.handleSubmit.bind(this));
  }

  handleSubmit(e) {
    e.preventDefault();
    const name = this.nameInput.value.trim();
    const email = this.emailInput.value.trim();
    const message = this.messageInput.value.trim();

    if (!name || !email || !message) {
      alert("Please fill out all fields.");
      return;
    }

    alert(`Thank you, ${name}! Your message has been sent successfully.`);
  }
}

// ✅ Dropdown Toggle Class
class DropdownToggle {
  constructor(buttonSelector) {
    this.buttons = document.querySelectorAll(buttonSelector);
    this.init();
  }

  init() {
    this.buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const content = btn.nextElementSibling;
        content.style.display = content.style.display === "block" ? "none" : "block";
      });
    });
  }
}

// ✅ Modal Logic
function scrollToShopAndShowModal() {
  const shopSection = document.getElementById('shop');
  const modal = document.getElementById('shopModal');
  shopSection.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    modal.classList.remove('hidden');
  }, 600);
}

function closeModal() {
  document.getElementById('shopModal').classList.add('hidden');
}

// ✅ Initialize Everything on DOM Load
document.addEventListener("DOMContentLoaded", () => {
  new ContactForm(".contact-right form");
  new DropdownToggle(".dropdown-btn");
});
