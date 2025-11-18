document.addEventListener('DOMContentLoaded', function () {
    // Получаем элементы модального оверлея и кнопки
    const modalOverlay = document.querySelector('.modal-overlay'); // Оверлей для модальных окон
    const buttonsDetails = document.querySelectorAll('.button--details'); // Кнопки "Подробнее"
    const buttonsClose = document.querySelectorAll('.modal--close'); // Кнопки закрытия модальных окон
    const buttonsSubmit = document.querySelectorAll('.button--book'); // Кнопки для перехода к бронированию
    const formBooking = document.querySelectorAll('.booking-form'); // Формы бронирования
    const bookingModal = document.getElementById('bookingModal'); // Модальное окно бронирования
    const buttonsBookFinish = document.querySelectorAll('.button--book--finish'); // Кнопки завершения бронирования
	const buttonsBookService = document.querySelectorAll('.button--book--service'); // Кнопки для открытия окна бронирования
    const bookingForm = document.getElementById('bookingForm'); // Форма бронирования

    // Функция для открытия модальных окон
    function openModal(modal) {
        modalOverlay.classList.add('active'); // Активируем оверлей
        modal.classList.add('active'); // Активируем модальное окно
        document.body.style.overflow = 'hidden'; // Отключаем прокрутку страницы
    }

    // Функция для закрытия модальных окон
    function closeModal(modal) {
        modalOverlay.classList.remove('active'); // Деактивируем оверлей
        modal.classList.remove('active'); // Деактивируем модальное окно
        document.body.style.overflow = ''; // Включаем прокрутку страницы
    }

    // Обработка кнопок "Подробнее"
    buttonsDetails.forEach(button => {
        button.addEventListener('click', () => {
            const hall = button.getAttribute('data-hall'); // Получаем атрибут с номером зала
            const modal = document.getElementById(`info${hall}`); // Ищем соответствующее модальное окно
            openModal(modal); // Открываем модальное окно
        });
    });

    // Обработка форм бронирования (отключение стандартного действия подтверждения)
    formBooking.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Отменяем стандартное поведение формы
        });
    });

    // Обработка кнопок бронирования (форма для бронирования с именем и телефоном)
    buttonsBookFinish.forEach(button => {
        button.addEventListener('click', () => {
            const name = bookingForm.querySelector('#name').value.trim(); // Получаем имя
            const phone = bookingForm.querySelector('#phone').value.trim(); // Получаем телефон

            // Проверка на пустое имя
            if (!name) {
                alert("Имя не должно быть пустым.");
                return;
            }

            // Проверка на пустой телефон
            if (!phone) {
                alert("Телефон не должен быть пустым.");
                return;
            }

            // Регулярное выражение для проверки имени
            const nameRegex = /^[A-Za-zА-Яа-я]+$/;
            if (!nameRegex.test(name)) {
                alert("Имя должно содержать только буквы.");
                return;
            }

            // Регулярное выражение для проверки телефона
            const phoneRegex = /^[\+\(\)\d\s-]+$/;
            if (!phoneRegex.test(phone)) {
                alert("Номер телефона должен содержать только цифры, + и скобки.");
                return;
            }

            bookingForm.reset(); // Сбрасываем форму

            const modal = button.closest('.modal--info, .modal'); // Находим ближайшее модальное окно
            closeModal(modal); // Закрываем модальное окно
            alert('Спасибо за бронирование! Мы свяжемся с вами для подтверждения'); // Сообщение об успешном бронировании
        });
    });

    // Обработка кнопок закрытия модальных окон
    buttonsClose.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal--info, .modal'); // Находим ближайшее модальное окно
            bookingForm.reset(); // Сбрасываем форму при закрытии модального окна
            closeModal(modal); // Закрываем модальное окно
        });
    });

    // Обработка кнопок для перехода между модальными окнами с информацией о залах и бронированием
    buttonsSubmit.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal--info'); // Находим ближайшее модальное окно информации
            closeModal(modal); // Закрываем его
            openModal(bookingModal); // Открываем модальное окно бронирования
        });
    });

	// Обработка кнопки для открытия модального окна бронирования
	buttonsBookService.forEach(button => {
		button.addEventListener('click', () => {
			openModal(bookingModal); // Открываем модальное окно бронирования
		});
	});
});
