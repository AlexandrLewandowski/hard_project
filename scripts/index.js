document.addEventListener('DOMContentLoaded', () => {
  const placesList = document.querySelector('.places__list');
  const cardTemplate = document.querySelector('#card-template').content;

  function createCard(cardData) {
    const cardElement = cardTemplate.querySelector('.card').cloneNode(true);
    const cardTitle = cardElement.querySelector('.card__title');
    const cardImage = cardElement.querySelector('.card__image');

    cardTitle.textContent = cardData.name;
    cardImage.src = cardData.link;
    cardImage.alt = cardData.name;

    const likeButton = cardElement.querySelector('.card__like-button');
    likeButton.addEventListener('click', () => {
      likeButton.classList.toggle('card__like-button_is-active');
    });

    const deleteButton = cardElement.querySelector('.card__delete-button');
    deleteButton.addEventListener('click', () => {
      cardElement.remove();
    });

    return cardElement;
  }

  initialCards.forEach((cardData) => {
    placesList.append(createCard(cardData));
  });

  console.log('Карточки добавлены:', initialCards.length);
});
