const popup = document.querySelector('.popup');
const openBtn = document.querySelector('#open-btn');
const closeBtn = popup.querySelector('.popup__close');

const activeClass = 'active';

const openPopup = (trigger, activeClass) => {
  trigger.addEventListener('click', () => {
    popup?.classList.add(activeClass);
  });
};

const closePopup = (activeClass) => {
  popup?.classList.remove(activeClass);
};

openPopup(openBtn, activeClass);

closeBtn.addEventListener('click', () => {
  closePopup(activeClass);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && popup?.classList.contains(activeClass)) {
    // Доп проверка о том, что попап активен.
    closePopup(activeClass);
  }
});

document.addEventListener('click', (e) => {
  if (e.target === popup) {
    closePopup(activeClass);
  }
});

// Вынесены обработчики вне функции , дабы каждый раз при вызове не создавались допом.
