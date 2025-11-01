// ===== ПЕРЕМЕННЫЕ ДЛЯ КАРУСЕЛЕЙ =====
// Переменные для карусели "Самые популярные автомобили"
let currentSlide = 0;
const slides = document.querySelector('#mostSearchedSlides');
const slideCount = document.querySelectorAll('#mostSearchedSlides .slide').length;

// Переменные для карусели "Последние автомобили"
let currentSlideLatest = 0;
const slidesLatest = document.querySelector('#latestCarsSlides');
const slideCountLatest = document.querySelectorAll('#latestCarsSlides .slide').length;

// ===== ФУНКЦИИ ДЛЯ КАРУСЕЛЕЙ =====
// Функция перехода к слайду для карусели "Самые популярные автомобили"
function goToSlide(slideIndex) {
    // Проверка границ слайдов
    if (slideIndex < 0) {
        slideIndex = slideCount - 1;
    } else if (slideIndex >= slideCount) {
        slideIndex = 0;
    }
    
    // Обновление текущего слайда и применение трансформации
    currentSlide = slideIndex;
    slides.style.transform = `translateX(${-currentSlide * 100}%)`;
}

// Функция перехода к слайду для карусели "Последние автомобили"
function goToSlideLatest(slideIndex) {
    // Проверка границ слайдов
    if (slideIndex < 0) {
        slideIndex = slideCountLatest - 1;
    } else if (slideIndex >= slideCountLatest) {
        slideIndex = 0;
    }
    
    // Обновление текущего слайда и применение трансформации
    currentSlideLatest = slideIndex;
    slidesLatest.style.transform = `translateX(${-currentSlideLatest * 100}%)`;
}

// ===== ФУНКЦИИ ДЛЯ ВЫПАДАЮЩИХ МЕНЮ =====
// Функция переключения отображения выпадающего меню навигации
function toggleDropdown(dropdownId) {
    // Скрытие всех открытых выпадающих меню
    var dropdowns = document.getElementsByClassName("dropdown-content");
    for (var i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.id !== dropdownId) {
            openDropdown.classList.remove('show');
        }
    }
    
    // Переключение отображения выбранного меню
    document.getElementById(dropdownId).classList.toggle("show");
}

// Функция переключения отображения выпадающего меню фильтров
function toggleFilterDropdown(dropdownId) {
    // Скрытие всех открытых меню фильтров
    var dropdowns = document.getElementsByClassName("filter-dropdown-content");
    for (var i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.id !== dropdownId) {
            openDropdown.classList.remove('filter-show');
        }
    }
    
    // Переключение отображения выбранного меню фильтров
    document.getElementById(dropdownId).classList.toggle("filter-show");
}

// ===== ФУНКЦИЯ ДЛЯ УВЕДОМЛЕНИЙ =====
// Функция отображения уведомления при нажатии на кнопку
function showNotification(text) {
    var notification = document.getElementById("notification");
    notification.textContent = text;
    notification.style.display = "block";
    
    // Автоматическое скрытие уведомления через 3 секунды
    setTimeout(function() {
        notification.style.display = "none";
    }, 3000);
}

// ===== ОБРАБОТЧИК КЛИКОВ ПО СТРАНИЦЕ =====
// Закрытие меню при клике вне его области
window.onclick = function(event) {
    // Проверка, был ли клик вне кнопок навигации и фильтров
    if (!event.target.matches('.nav-button') && !event.target.matches('.filter-button') && 
        !event.target.matches('.nav-button *') && !event.target.matches('.filter-button *')) {
        
        // Закрытие всех выпадающих меню навигации
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
        
        // Закрытие всех выпадающих меню фильтров
        var filterDropdowns = document.getElementsByClassName("filter-dropdown-content");
        for (var i = 0; i < filterDropdowns.length; i++) {
            var openFilterDropdown = filterDropdowns[i];
            if (openFilterDropdown.classList.contains('filter-show')) {
                openFilterDropdown.classList.remove('filter-show');
            }
        }
    }
}

// ===== ИНИЦИАЛИЗАЦИЯ КАРУСЕЛЕЙ =====
// Установка начального положения каруселей при загрузке страницы
window.addEventListener('load', function() {
    goToSlide(0);
    goToSlideLatest(0);
});



// Функции для блока Tab (если нужна дополнительная функциональность)

// Инициализация вкладок при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Bootstrap уже автоматически инициализирует вкладки
    // Здесь можно добавить дополнительную логику, если нужно
    
    // Пример: Отслеживание переключения вкладок
    const tabEls = document.querySelectorAll('button[data-bs-toggle="tab"]');
    tabEls.forEach(tabEl => {
        tabEl.addEventListener('shown.bs.tab', function (event) {
            // Действие после переключения вкладки
            console.log('Активная вкладка:', event.target.id);
            
            // Можно добавить аналитику или другие действия
            // trackTabChange(event.target.id);
        });
    });
});

// Функция для отслеживания переключения вкладок (пример)
function trackTabChange(tabId) {
    // Здесь можно добавить код для аналитики
    // Например, отправка данных в Google Analytics
    console.log('Пользователь переключился на вкладку:', tabId);
}

// Функция для программного переключения вкладок
function switchToTab(tabId) {
    const tabTrigger = document.getElementById(tabId);
    if (tabTrigger) {
        const tab = new bootstrap.Tab(tabTrigger);
        tab.show();
    }
}

// Добавление класса активной вкладке при загрузке страницы
window.addEventListener('load', function() {
    // Убедимся, что первая вкладка активна
    const firstTab = document.querySelector('#servicesTab .nav-link');
    if (firstTab && !firstTab.classList.contains('active')) {
        firstTab.classList.add('active');
    }
    
    const firstTabPane = document.querySelector('#servicesTabContent .tab-pane');
    if (firstTabPane && !firstTabPane.classList.contains('active')) {
        firstTabPane.classList.add('active', 'show');
    }
});





// Дополнительные функции для аккордеона
document.addEventListener('DOMContentLoaded', function() {
    // Автоматическое открытие первого элемента аккордеона
    const firstAccordionItem = document.querySelector('#faqAccordion .accordion-item:first-child .accordion-button');
    if (firstAccordionItem) {
        firstAccordionItem.classList.remove('collapsed');
        firstAccordionItem.setAttribute('aria-expanded', 'true');
        const firstCollapse = document.querySelector('#faqAccordion .accordion-collapse:first-child');
        if (firstCollapse) {
            firstCollapse.classList.add('show');
        }
    }

    // Добавление анимации при открытии/закрытии элементов аккордеона
    const accordionButtons = document.querySelectorAll('.accordion-button');
    accordionButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Добавляем небольшую задержку для плавной анимации
            setTimeout(() => {
                const icon = this.querySelector('.accordion-icon');
                if (icon) {
                    if (this.classList.contains('collapsed')) {
                        icon.textContent = '+';
                    } else {
                        icon.textContent = '-';
                    }
                }
            }, 150);
        });
    });

    // Функция для поиска по аккордеону
    const faqSearch = document.getElementById('faqSearch');
    if (faqSearch) {
        faqSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const accordionItems = document.querySelectorAll('.accordion-item');
            
            accordionItems.forEach(item => {
                const question = item.querySelector('.accordion-button').textContent.toLowerCase();
                const answer = item.querySelector('.accordion-body').textContent.toLowerCase();
                
                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                    
                    // Автоматически открываем найденные элементы
                    if (searchTerm.length > 0) {
                        const button = item.querySelector('.accordion-button');
                        if (button.classList.contains('collapsed')) {
                            button.click();
                        }
                    }
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
});



// Функция для показа уведомления при отправке формы
function showSubmitNotification() {
    const notification = document.getElementById('submitNotification');
    
    // Показываем уведомление
    notification.style.display = 'block';
    
    // Автоматически скрываем через 5 секунд
    setTimeout(() => {
        notification.style.display = 'none';
    }, 5000);
    
    // Можно также использовать Bootstrap alert методы:
    // const bsAlert = new bootstrap.Alert(notification);
}

// Обработчик для формы входа
document.addEventListener('DOMContentLoaded', function() {
    const signInForm = document.querySelector('#signInModal form');
    
    if (signInForm) {
        signInForm.addEventListener('submit', function(event) {
            // Предотвращаем реальную отправку формы (для демонстрации)
            event.preventDefault();
            
            // Проверяем валидность формы
            if (this.checkValidity()) {
                // Показываем уведомление
                showSubmitNotification();
                
                // Закрываем модальное окно через 2 секунды
                setTimeout(() => {
                    const modal = bootstrap.Modal.getInstance(document.getElementById('signInModal'));
                    modal.hide();
                    
                    // Очищаем форму
                    this.reset();
                    this.classList.remove('was-validated');
                }, 2000);
            } else {
                // Если форма не валидна, показываем стандартную валидацию Bootstrap
                this.classList.add('was-validated');
            }
        });
    }
});