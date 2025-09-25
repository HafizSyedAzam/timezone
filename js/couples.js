const cards = [
    { img: "../imgs/coupl1.webp", alt: "Men Watch", price: "40$", bid: "Current Bid" },
    { img: "../imgs/coupl2.webp", alt: "Women Watch", price: "58$", bid: "Current Bid" },
    { img: "../imgs/coupl3.webp", alt: "Jewellery", price: "42$", bid: "Current Bid" },
    { img: "../imgs/coupl4.webp", alt: "Handbag", price: "35$", bid: "Current Bid" },
    { img: "../imgs/coupl5.webp", alt: "Men Watch", price: "40$", bid: "Current Bid" },
    { img: "../imgs/coupl6.webp", alt: "Women Watch", price: "58$", bid: "Current Bid" },
    { img: "../imgs/coupl7.webp", alt: "Jewellery", price: "42$", bid: "Current Bid" },
    { img: "../imgs/coupl8.webp", alt: "Handbag", price: "35$", bid: "Current Bid" },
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