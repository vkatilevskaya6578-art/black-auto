
// ===========================
// Интерактивная галерея
// ===========================

const photos = document.querySelectorAll(".gallery-photo");
const dialog = document.querySelector("#photo-dialog");
const largePhoto = document.querySelector("#large-photo");
const closeButton = document.querySelector("#close-photo");

// Увеличение фотографии
photos.forEach(photo => {

    photo.addEventListener("click", () => {

        largePhoto.style.backgroundPosition =
            getComputedStyle(photo).backgroundPosition;

        dialog.showModal();

    });

});

// Закрытие фотографии
closeButton.addEventListener("click", () => {

    dialog.close();

});


// ===========================
// Форма записи
// ===========================

const bookingForm = document.querySelector("#booking-form");
const formMessage = document.querySelector("#form-message");

bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();

    formMessage.textContent =
        "Тест пройден! Заявка не отправлена, данные не сохранены.";

    bookingForm.reset();

});
