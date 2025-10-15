// Получаем доступ к нужным элементам
const sliderContainer = document.querySelector('.slider-container');
const slideshow = document.querySelector('.slideshow');
const images = document.querySelectorAll('.slideshow img');
const prevButton = document.getElementById('prevBtn');
const nextButton = document.getElementById('nextBtn');
const counterText = document.querySelector('.counter');

// Начальная позиция
let currentIndex = 0;
updateCounter();

// Функция обновления индикатора номер изображения
function updateCounter() {
    counterText.textContent = `Изображение ${currentIndex + 1} из ${images.length}`;
}

// Функционал перемещения слайдов
function moveSlides(direction) {
    let newIndex = currentIndex + direction;

    // Зацикливание слайдера
    if (newIndex >= images.length) newIndex = 0;
    if (newIndex < 0) newIndex = images.length - 1;

    // Меняем позицию слайдов
    slideshow.style.transition = 'all 0.5s ease';
    slideshow.style.transform = `translateX(-${newIndex * 100}%)`;

    // Сохраняем новое состояние
    currentIndex = newIndex;
    updateCounter(); // обновляем счётчик
}

// Привязываем события к кнопкам
prevButton.addEventListener('click', () => moveSlides(-1));
nextButton.addEventListener('click', () => moveSlides(1));