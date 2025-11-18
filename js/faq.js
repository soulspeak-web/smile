// Аккордеон для FAQ
// Ждем, пока весь HTML-документ будет загружен и разобран
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq__item');// Находим все элементы с классом .faq__item (вопросы и ответы)
    
    // Проходим по каждому элементу FAQ
    faqItems.forEach(item => {
      const question = item.querySelector('.faq__question');// Находим элемент с классом .faq__question внутри текущего элемента
      
      // Добавляем обработчик события клика на вопрос
      question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {// Закрываем другие открытые вопросы
          if (otherItem !== item && otherItem.classList.contains('active')) { // Проверяем, если это не текущий элемент и он открыт (имеет класс active)
            otherItem.classList.remove('active'); // Удаляем класс active, чтобы закрыть вопрос
          }
        });
        
        // Переключаем активное состояние текущего вопроса
        item.classList.toggle('active');
      });
    });
  });