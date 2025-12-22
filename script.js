
document.querySelectorAll('.tabs__item').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    
    document.querySelectorAll('.tabs__item').forEach(el => el.classList.remove('tabs__item--active'));
    document.querySelectorAll('.tabs__content').forEach(el => el.classList.remove('tabs__content--active'));
    
    link.classList.add('tabs__item--active');
    document.querySelector(targetId).classList.add('tabs__content--active');
  });
});

const menuBtn = document.querySelector('.menu__btn');
const menuList = document.querySelector('.menu__list');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    menuList.classList.toggle('menu__list--active');
  });
}

const regionData = {
  france: [
    { artist: "Марсель Руссо", title: "Охота Амура", price: "14 500 руб", material: "Холст, масло (50×80)" },
    { artist: "Анри Селин", title: "Дама с собачкой", price: "16 500 руб", material: "Акрил, бумага (50×80)" },
    { artist: "Франсуа Дюпон", title: "Процедура", price: "20 000 руб", material: "Цветная литография (40×60)" },
    { artist: "Луи Детуш", title: "Роза", price: "12 000 руб", material: "Бумага, акрил (50×80)" },
    { artist: "Франсуа Дюпон", title: "Птичья трапеза", price: "22 500 руб", material: "Цветная литография (40×60)" },
    { artist: "Франсуа Дюпон", title: "Процедура", price: "20 000 руб", material: "Цветная литография (40×60)" }
  ],
  germany: [
    { artist: "Курт Вернер", title: "Над городом", price: "16 000 руб", material: "Цветная литография (40×60)" },
    { artist: "Макс Рихтер", title: "Птенцы", price: "14 500 руб", material: "Холст, масло (50×80)" },
    { artist: "Мартин Майер", title: "Среди листьев", price: "20 000 руб", material: "Цветная литография (40×60)" },
    { artist: "Герман Беккер", title: "Яркая птица", price: "13 000 руб", material: "Цветная литография (40×60)" },
    { artist: "Вульф Бауэр", title: "Дятлы", price: "20 000 руб", material: "Бумага, акрил (50×80)" },
    { artist: "Вальтер Хартманн", title: "Большие воды", price: "23 000 руб", material: "Бумага, акрил (50×80)" }
  ],
  england: [
    { artist: "Пол Смит", title: "Дикий зверь", price: "19 500 руб", material: "Акварель, бумага (50×80)" },
    { artist: "Джон Уайт", title: "Скалистый берег", price: "17 500 руб", material: "Цветная литография (40×60)" },
    { artist: "Джим Уотсон", title: "Река и горы", price: "20 500 руб", material: "Акварель, бумага (50×80)" },
    { artist: "Юджин Зиллион", title: "Белый попугай", price: "15 500 руб", material: "Цветная литография (40×60)" },
    { artist: "Эрик Гиллман", title: "Ночная рыба", price: "12 500 руб", material: "Бумага, акрил (50×80)" },
    { artist: "Альфред Барр", title: "Рыжий кот", price: "21 000 руб", material: "Цветная литография (40×60)" }
  ]
};

function renderArtworks() {
  document.querySelectorAll('.tabs__content-item-box').forEach(box => {
    const region = box.dataset.region;
    const index = parseInt(box.dataset.index);
    const data = regionData[region][index];

    const imgPath = `assets/${region}/tabs-${index + 1}.jpg`;
    box.innerHTML = `
      <img src="${imgPath}" alt="${data.title}" class="tabs__content-item-img">
      <p class="tabs__content-item-name">${data.artist}</p>
      <h5 class="tabs__content-item-title">${data.title}</h5>
      <p class="tabs__content-item-materials">${data.material}</p>
      <p class="tabs__content-item-price">${data.price}</p>
      <button class="tabs__content-item-button">В корзину</button>
    `;
  });
}

document.querySelectorAll('.footer__menu-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const region = link.dataset.region;
    const tabId = region === 'france' ? '#tab-1' : region === 'germany' ? '#tab-2' : '#tab-3';
    document.querySelector(`[href="${tabId}"]`).click();
    document.querySelector('#reproduction').scrollIntoView({ behavior: 'smooth' });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  renderArtworks();
});