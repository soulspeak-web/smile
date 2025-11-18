// ---------------------------------------СЛАЙДЕРЫ ДЛЯ РАБОТ НАШИХ ФОТОГРАФОВ--------------------------------------- 
document.addEventListener('DOMContentLoaded', function() {
  // Слайдер работ фотографов
  document.querySelectorAll('.work-card').forEach(card => {
    // Находим все слайды и точки в карточке работы
    const slides = card.querySelectorAll('.work-card__slide'); // Все слайды в карточке
    const dots = card.querySelectorAll('.work-card__dot'); // Все точки для навигации
    const photographerEl = card.querySelector('.work-card__photographer'); // Элемент для отображения имени фотографа
    const locationEl = card.querySelector('.work-card__location'); // Элемент для отображения локации
    let currentIndex = 0; // Индекс текущего слайда

    // Функция для показа слайда по индексу
    const showSlide = (index) => {
      // Переключаем активные слайды
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index); // Активируем слайд, если его индекс совпадает
      });

      // Переключаем активные точки
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index); // Активируем точку, если ее индекс совпадает
      });

      // Получаем данные текущего слайда
      const activeSlide = slides[index];
      const photographer = activeSlide.dataset.photographer; // Имя фотографа из атрибута
      const location = activeSlide.dataset.location; // Локация из атрибута

      // Обновляем текст фотографа и локации
      if (photographer) {
        photographerEl.textContent = `Фотограф: ${photographer}`; // Устанавливаем текст фотографа
      }
      if (location) {
        locationEl.textContent = `Локация: ${location}`; // Устанавливаем текст локации
      }

      // Обновляем текущий индекс
      currentIndex = index; // Сохраняем текущий индекс
    };

    // Клик по точке для переключения слайда
    dots.forEach((dot, index) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation(); // Останавливаем всплытие события
        showSlide(index); // Показываем слайд по индексу точки
      });
    });

    // Клик по слайдеру для переключения на следующий слайд
    card.querySelector('.work-card__slider').addEventListener('click', () => {
      const nextIndex = (currentIndex + 1) % slides.length; // Следующий индекс (циклически)
      showSlide(nextIndex); // Показываем следующий слайд
    });

    // Инициализация: показываем первый слайд
    showSlide(currentIndex); // Показ первого слайда
  });
  
// ---------------------------------------СЛАЙДЕРЫ ДЛЯ ДОПОЛНИТЕЛЬНЫХ УСЛУГ--------------------------------------- 
  const serviceCards = document.querySelectorAll('.service-card'); // Получаем все карточки услуг
  
  serviceCards.forEach(card => {
    // Находим все слайды и кнопки в карточке услуги
    const slides = card.querySelectorAll('.service-card__slide'); // Все слайды в карточке услуги
    const prevButton = card.querySelector('.service-card__arrow--prev'); // Кнопка "Назад"
    const nextButton = card.querySelector('.service-card__arrow--next'); // Кнопка "Вперед"
    let currentIndex = 0; // Индекс текущего слайда
    
    // Функция для показа слайда по индексу
    function showSlide(index) {
      // Убираем активный класс со всех слайдов
      slides.forEach(slide => slide.classList.remove('active')); // Деактивируем все слайды
      
      // Обработка границ индекса
      if (index < 0) {
        index = slides.length - 1; // Если индекс меньше 0, переходим к последнему слайду
      } else if (index >= slides.length) {
        index = 0; // Если индекс больше или равен количеству слайдов, переходим к первому
      }
      
      // Показываем слайд по индексу
      slides[index].classList.add('active'); // Активируем слайд по индексу
      currentIndex = index; // Сохраняем текущий индекс
    }
    
    // Обработчики кнопок для переключения слайдов
    prevButton.addEventListener('click', (e) => {
      e.stopPropagation(); // Останавливаем всплытие события
      showSlide(currentIndex - 1); // Показываем предыдущий слайд
    });
    
    nextButton.addEventListener('click', (e) => {
      e.stopPropagation(); // Останавливаем всплытие события
      showSlide(currentIndex + 1); // Показываем следующий слайд
    });
  });
});