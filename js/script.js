const cards = [
  { img: "./imgs/mans7.jpg", alt: "Men Watch", price: "40$", bid: "Current Bid" },
  { img: "./imgs/womans6.webp", alt: "Women Watch", price: "58$", bid: "Current Bid" },
  { img: "./imgs/mans9.jpg", alt: "Jewellery", price: "42$", bid: "Current Bid" },
  { img: "./imgs/coupl7.webp", alt: "Handbag", price: "35$", bid: "Current Bid" }
];

const mainCard = document.getElementById("Main_card");

for (let i = 0; i < cards.length; i++) {
  const item = cards[i];
  const div = document.createElement("div");
  div.className = "card-container";

  div.innerHTML = `
<a href="/" class="hero-image-container">
  <img class="hero-image" src="${item.img}" alt="${item.alt}">
</a>
<main class="main-content">
  <h1>${item.price}</h1>
  <h1>${item.bid}</h1>
  <div class="ratting-star">
    <i>★</i><i>★</i><i>★</i><i>★</i><i>★</i>
  </div>
  <div class="flex-row">
    <button class="cards-btn">Place Bid</button>
    <div class="time-left"></div>
  </div>
</main>
`;
  mainCard.appendChild(div);
}

// ----------------------------Feedback------------------------------------//

const testimonials = [
  {
    img: "./imgs/clint3.jpg",
    name: "Fahad Abbas",
    feedback: "Timeless redefined elegance for me. The craftsmanship and detailing in my watch are simply extraordinary.",
    stars: "⭐⭐⭐⭐⭐",
    label: "Customer"
  },
  {
    img: "./imgs/clint1.webp",
    name: "Hafiz Sumair",
    feedback: "I wear my Timeless watch to every occasion. It's not just a timepiece — it's a statement.",
    stars: "⭐⭐⭐⭐⭐",
    label: "Customer"
  },
  {
    img: "./imgs/clint4.jpg",
    name: "Abrar Khan",
    feedback: "The timeless design and premium build quality make it my favorite accessory. Highly recommended!",
    stars: "⭐⭐⭐⭐⭐",
    label: "Customer"
  }
];

const container = document.getElementById("testimonial-container");

for (let i = 0; i < testimonials.length; i++) {
  const t = testimonials[i];
  const div = document.createElement("div");
  div.className = `carousel-item ${i === 0 ? "active" : ""}`;
  div.innerHTML = `
      <div class="testimonial-card">
        <img src="${t.img}" alt="${t.name}" class="user-img">
        <div class="testimonial-content">
          <p class="user-stars">${t.stars}</p>
          <p class="user-name">${t.name}</p>
          <p class="user-feedback">"${t.feedback}"</p>
          <p class="customer-label">${t.label}</p>
        </div>
      </div>
    `;
  container.appendChild(div);
}
