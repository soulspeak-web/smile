// Мобильное меню
// Ждем, пока весь HTML-документ будет загружен и разобран
document.addEventListener('DOMContentLoaded', function() {
    const burgerButton = document.querySelector('.burger-menu');// Находим кнопку бургера (меню)
    const navMenu = document.querySelector('.nav'); // Находим навигационное меню
    const navLinks = document.querySelectorAll('.nav__link'); // Находим все ссылки в навигационном меню
    
    // Функция переключения состояния меню
    function toggleMenu() {
      burgerButton.classList.toggle('active'); // Переключаем класс active у кнопки бургера
      navMenu.classList.toggle('active'); // Переключаем класс active у навигационного меню
      document.body.classList.toggle('no-scroll');// Запрещаем прокрутку страницы при открытом меню
    }
    
    // Обработчик клика на кнопку меню
    burgerButton.addEventListener('click', toggleMenu);
    
    // Закрытие меню при клике на ссылку
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {// Проверяем, открыто ли меню, и если да, то закрываем его
          toggleMenu();
        }
      });
    });
    
    // Закрытие меню при клике вне меню
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('active') && // Проверяем, открыто ли меню и был ли клик вне меню и кнопки бургера
          !e.target.closest('.nav') && 
          !e.target.closest('.burger-menu')) {
        toggleMenu(); // Закрываем меню
      }
    });
  });