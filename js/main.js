// Вывод сообщения в консоль при загрузке сайта
console.log("Сайт загружен");

// Изменение цвета фона шапки на светло-голубой
document.querySelector('.site-header').style.backgroundColor = 'lightblue';

// Добавление текущей даты в футер
const currentDate = new Date();
const formattedDate = `${currentDate.getDate().toString().padStart(2, '0')}.${(currentDate.getMonth() + 1).toString().padStart(2, '0')}.${currentDate.getFullYear()}`;
document.querySelector('.site-footer p').innerHTML = `&copy; 2026 Все права защищены. ${formattedDate}`;

// Обработчик клика на ссылки в навигации
document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', function() {
        console.log(this.textContent);
    });
});