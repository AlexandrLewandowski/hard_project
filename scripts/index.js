
const cardTemplate = document.querySelector('#card-template'); // почему не getElementById
const placesList = document.querySelector('.places__list');
  function createCard(cardData, handleDelete) {
    const cardElement = cardTemplate.content.cloneNode(true);
    const cardTitle = cardElement.querySelector('.card__title'); // ищет h2
    const cardImage = cardElement.querySelector('.card__image'); // ищет img
    const cardDeleteButton = cardElement.querySelector('.card__delete-button'); // ищет btn удаления

    cardTitle.textContent = cardData.name; // заголовок h2
    cardImage.src = cardData.link;  //img
    cardImage.alt = cardData.name; // alt

    cardDeleteButton.addEventListener('click', function () {
      handleDelete(cardElement);
    });
    return cardElement;
  }

  const handleDelete = (cardElement) => {
      cardElement.remove();
    }

    const initialCards = [
      { name: 'Архыз', link: 'url1.jpg' },
      { name: 'Челябинская область', link: 'url2.jpg' },
      { name: 'Иваново', link: 'https://pictures.s3.yandex.net/frontend-developer/cards-compressed/ivanovo.jpg' },
      { name: 'Камчатка', link: 'https://pictures.s3.yandex.net/frontend-developer/cards-compressed/kamchatka.jpg' },
      { name: 'Холмогорский район', link: 'https://pictures.s3.yandex.net/frontend-developer/cards-compressed/kholmogorsky-rayon.jpg' },
      { name: 'Байкал', link: 'https://pictures.s3.yandex.net/frontend-developer/cards-compressed/baikal.jpg' }
    ];

    initialCards.forEach(cardData => {
      placesList.appendChild(createCard(cardData, handleDelete));
    });

    console.log(createCard(initialCards[0], handleDelete(initialCards[0])));