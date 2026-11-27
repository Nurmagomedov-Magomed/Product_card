import { products } from "./products.js";

let count;
function getCount() {
  const userText = prompt("Введите число от 1 до 5");
  const realNumber = Number(userText);
  if (realNumber >= 1 && realNumber <= 5) {
    return realNumber;
  }
  {
    return getCount();
  }
}
count = getCount();

const template = document.querySelector("#clear-template");
const container = document.getElementsByClassName("products");

function renderCard(card) {
  const cloneTemplate = template.content.cloneNode(true);
  const name = cloneTemplate.querySelector(".card__name");
  name.textContent = card.name;
  const img = cloneTemplate.querySelector(".card__image");
  img.src = card.images;
  img.alt = `Товар ${card.name}`;
  const price = cloneTemplate.querySelector(".card__price span");
  price.textContent = `${card.price} ₽`;
  const description = cloneTemplate.querySelector(".card__description");
  description.textContent = card.description;
  const compounds = cloneTemplate.querySelectorAll(".compound__list li");
  card.compound.forEach((element, index) => {
    if (compounds[index]) {
      compounds[index].textContent = element;
    }
  });
  return cloneTemplate;
}

for (let i = 0; i < count; i++) {
  const readyCard = renderCard(products[i]);
  container[0].append(readyCard);
}
