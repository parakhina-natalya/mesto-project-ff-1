import { initialCards } from './cards.js';
import './pages/index.css';

// @todo: Темплейт карточки
const cardTemplate = document.querySelector("#card-template");
const cardElement = cardTemplate.content.querySelector(".card");

// @todo: DOM узлы
const placesList = document.querySelector(".places__list");

// @todo: Функция удаления карточки
const removeCard = (item) => {
  item.remove();
};

// @todo: Функция создания карточки
const createCard = (data, deleteCallback) => {
  const card = cardElement.cloneNode(true);
  const deleteButton = card.querySelector(".card__delete-button");

  card.querySelector(".card__image").src = data.link;
  card.querySelector(".card__title").textContent = data.title;

  deleteButton.addEventListener("click", function () {
    deleteCallback(card);
  });

  return card;
};

// @todo: Вывести карточки на страницу
initialCards.forEach((item) => {
  const card = createCard(item, removeCard);
  placesList.append(card);
});
