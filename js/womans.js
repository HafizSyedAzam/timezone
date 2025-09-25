const cards = [
    { img: "../imgs/womans1.webp", alt: "Men Watch", price: "40$", bid: "Current Bid" },
    { img: "../imgs/womans2.webp", alt: "Women Watch", price: "58$", bid: "Current Bid" },
    { img: "../imgs/womans3.webp", alt: "Jewellery", price: "42$", bid: "Current Bid" },
    { img: "../imgs/womans4.webp", alt: "Handbag", price: "35$", bid: "Current Bid" },
    { img: "../imgs/womans5.webp", alt: "Men Watch", price: "40$", bid: "Current Bid" },
    { img: "../imgs/womans6.webp", alt: "Women Watch", price: "58$", bid: "Current Bid" },
    { img: "../imgs/womans7.webp", alt: "Jewellery", price: "42$", bid: "Current Bid" },
    { img: "../imgs/womans8.webp", alt: "Handbag", price: "35$", bid: "Current Bid" },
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