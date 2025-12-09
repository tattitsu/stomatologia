// Основной файл JavaScript для анимаций и интерактива

document.addEventListener('DOMContentLoaded', function() {
    
    // ========== ПЕРЕМЕННЫЕ И ИНИЦИАЛИЗАЦИЯ ==========
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const appointmentBtn = document.getElementById('appointmentBtn');
    const heroAppointmentBtn = document.getElementById('heroAppointmentBtn');
    const serviceModal = document.getElementById('serviceModal');
    const modalClose = document.getElementById('modalClose');
    const docModalClose = document.getElementById('docModalClose');
    const scrollTopBtn = document.getElementById('scrollTop');
    const appointmentForm = document.getElementById('appointmentForm');
    const detailsBtns = document.querySelectorAll('.details-btn');
    const modalLinks = document.querySelectorAll('.modal-link');
    const documentModal = document.getElementById('documentModal');
    const openMapBtn = document.getElementById('openMapBtn');
    const serviceSelect = document.getElementById('service');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const doctorsContainer = document.querySelector('.doctors-container');
    const successNotification = document.getElementById('successNotification');
    const notificationClose = document.getElementById('notificationClose');
    const appointmentNumberSpan = document.getElementById('appointmentNumber');
    
    // Данные для модальных окон услуг
    const serviceData = {
        kids: {
            title: "Детская стоматология",
            description: "Создаем дружелюбную атмосферу для маленьких пациентов. Наши врачи найдут подход к каждому ребенку, превращая визит к стоматологу в увлекательное приключение.",
            features: [
                "Адаптация детей к лечению",
                "Лечение кариеса молочных и постоянных зубов",
                "Профилактика и обучение гигиене",
                "Исправление прикуса у детей",
                "Герметизация фиссур",
                "Фторирование зубов",
                "Игровая форма лечения",
                "Безболезненные методики"
            ],
            price: "от 1 500 ₽",
            duration: "30-60 минут",
            image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        hygiene: {
            title: "Гигиена и чистка",
            description: "Профессиональная гигиена полости рта - залог здоровья зубов и красивой улыбки. Удаляем зубной камень, налет и проводим полировку.",
            features: [
                "Ультразвуковая чистка",
                "Чистка AirFlow",
                "Полировка зубов",
                "Реминерализация",
                "Обучение гигиене",
                "Подбор средств ухода",
                "Удаление зубного камня",
                "Профилактика кариеса"
            ],
            price: "от 3 500 ₽",
            duration: "60-90 минут",
            image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        caries: {
            title: "Лечение кариеса",
            description: "Современное лечение кариеса любой сложности с использованием качественных материалов и микроскопа для точной работы.",
            features: [
                "Диагностика кариеса",
                "Лечение поверхностного кариеса",
                "Лечение глубокого кариеса",
                "Восстановление зуба",
                "Эстетическая реставрация",
                "Гарантия на лечение",
                "Использование микроскопа",
                "Безболезненная анестезия"
            ],
            price: "от 4 500 ₽",
            duration: "30-60 минут",
            image: "https://images.unsplash.com/photo-1564429238817-393bd4286b2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        implantation: {
            title: "Имплантация зубов",
            description: "Восстановление утраченных зубов с использованием современных имплантов ведущих производителей с пожизненной гарантией.",
            features: [
                "Консультация и планирование",
                "Установка импланта",
                "Костная пластика (при необходимости)",
                "Установка формирователя десны",
                "Установка коронки",
                "Пожизненная гарантия на импланты",
                "Цифровое планирование",
                "Минимальная травматичность"
            ],
            price: "от 35 000 ₽",
            duration: "2-6 месяцев",
            image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        braces: {
            title: "Исправление прикуса",
            description: "Современные методы исправления прикуса для детей и взрослых. Индивидуальный подход и цифровое моделирование лечения.",
            features: [
                "Консультация ортодонта",
                "Диагностика и план лечения",
                "Брекет-системы (металлические, керамические)",
                "Элайнеры (прозрачные каппы)",
                "Ретенционный период",
                "Регулярные осмотры",
                "Цифровое моделирование",
                "Гарантия результата"
            ],
            price: "от 50 000 ₽",
            duration: "1-2 года",
            image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        esthetic: {
            title: "Эстетическая стоматология",
            description: "Создание идеальной улыбки с помощью современных технологий: виниры, люминиры, отбеливание и художественная реставрация.",
            features: [
                "Виниры и люминиры",
                "Художественная реставрация",
                "Отбеливание зубов",
                "Исправление формы зубов",
                "Цифровое моделирование улыбки",
                "3D-визуализация результата",
                "Минимальное обтачивание",
                "Долговечность материалов"
            ],
            price: "от 15 000 ₽",
            duration: "1-3 посещения",
            image: "https://images.unsplash.com/photo-1583407723467-9b2d22504831?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        }
    };
    
    // ========== ФИКСИРОВАННЫЙ ХЕДЕР ПРИ СКРОЛЛЕ ==========
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Показывать кнопку "Наверх" после скролла
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
        
        // Анимация появления элементов при скролле
        animateOnScroll();
    });
    
    // ========== МОБИЛЬНОЕ МЕНЮ ==========
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Закрытие меню при клике на ссылку
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 992) {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
            
            // Активный пункт меню
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // ========== ПЛАВНАЯ ПРОКРУТКА ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========== ОТКРЫТИЕ ФОРМЫ ЗАПИСИ ==========
    function scrollToAppointment() {
        const appointmentSection = document.getElementById('appointment');
        const headerHeight = header.offsetHeight;
        const targetPosition = appointmentSection.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
    
    appointmentBtn.addEventListener('click', scrollToAppointment);
    heroAppointmentBtn.addEventListener('click', scrollToAppointment);
    
    // ========== МОДАЛЬНОЕ ОКНО УСЛУГ ==========
    detailsBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceType = this.getAttribute('data-service');
            openServiceModal(serviceType);
        });
    });
    
    function openServiceModal(serviceType) {
        const service = serviceData[serviceType];
        if (!service) return;
        
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <div class="service-modal-content">
                <div class="service-modal-image">
                    <img src="${service.image}" alt="${service.title}">
                </div>
                <div class="service-modal-info">
                    <h2>${service.title}</h2>
                    <p class="service-description">${service.description}</p>
                    
                    <div class="service-details">
                        <div class="detail-item">
                            <i class="fas fa-clock"></i>
                            <div>
                                <h4>Длительность</h4>
                                <p>${service.duration}</p>
                            </div>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-tag"></i>
                            <div>
                                <h4>Стоимость</h4>
                                <p class="price">${service.price}</p>
                            </div>
                        </div>
                    </div>
                    
                    <h3>Что входит в услугу:</h3>
                    <ul class="service-features">
                        ${service.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                    </ul>
                    
                    <button class="btn btn-primary btn-block book-service-btn" data-service="${serviceType}">
                        <i class="fas fa-calendar-check"></i> Записаться на эту услугу
                    </button>
                </div>
            </div>
        `;
        
        serviceModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Кнопка записи в модальном окне
        const bookBtn = modalBody.querySelector('.book-service-btn');
        if (bookBtn) {
            bookBtn.addEventListener('click', function() {
                serviceModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                
                setTimeout(() => {
                    scrollToAppointment();
                    
                    // Устанавливаем выбранную услугу
                    if (serviceSelect) {
                        serviceSelect.value = serviceType;
                    }
                }, 300);
            });
        }
    }
    
    // ========== ЗАКРЫТИЕ МОДАЛЬНЫХ ОКОН ==========
    modalClose.addEventListener('click', function() {
        serviceModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    docModalClose.addEventListener('click', function() {
        documentModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    // Закрытие при клике вне окна
    [serviceModal, documentModal].forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Закрытие клавишей ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            serviceModal.classList.remove('active');
            documentModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // ========== КНОПКА "НАВЕРХ" ==========
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ========== ДОКУМЕНТАЛЬНЫЕ МОДАЛЬНЫЕ ОКНА ==========
    modalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const modalType = this.getAttribute('data-modal');
            openDocumentModal(modalType);
        });
    });
    
    function openDocumentModal(modalType) {
        const docModalBody = document.getElementById('docModalBody');
        let content = '';
        
        switch(modalType) {
            case 'license':
                content = `
                    <h2>Лицензия</h2>
                    <p>Лицензия № ЛО-77-01-012345 от 15 марта 2020 года</p>
                    <p>Выдана: Департаментом здравоохранения города Москвы</p>
                    <p>Действительна: бессрочно</p>
                    <h3>Виды медицинской деятельности:</h3>
                    <ul class="service-features">
                        <li><i class="fas fa-check"></i> Стоматология</li>
                        <li><i class="fas fa-check"></i> Стоматология терапевтическая</li>
                        <li><i class="fas fa-check"></i> Стоматология хирургическая</li>
                        <li><i class="fas fa-check"></i> Стоматология ортопедическая</li>
                        <li><i class="fas fa-check"></i> Стоматология детская</li>
                        <li><i class="fas fa-check"></i> Ортодонтия</li>
                    </ul>
                `;
                break;
                
            case 'insurance':
                content = `
                    <h2>Страхование</h2>
                    <p>Мы сотрудничаем со страховыми компаниями:</p>
                    <ul class="service-features">
                        <li><i class="fas fa-check"></i> АльфаСтрахование</li>
                        <li><i class="fas fa-check"></i> Ингосстрах</li>
                        <li><i class="fas fa-check"></i> РЕСО-Гарантия</li>
                        <li><i class="fas fa-check"></i> ВТБ Страхование</li>
                        <li><i class="fas fa-check"></i> Согласие</li>
                    </ul>
                    <h3>Для оформления страхового случая необходимо:</h3>
                    <ul class="service-features">
                        <li><i class="fas fa-check"></i> Предъявить полис ДМС</li>
                        <li><i class="fas fa-check"></i> Предоставить паспорт</li>
                        <li><i class="fas fa-check"></i> Заполнить заявление</li>
                        <li><i class="fas fa-check"></i> Получить направление от страховой компании</li>
                    </ul>
                `;
                break;
                
            case 'privacy':
                content = `
                    <h2>Политика конфиденциальности</h2>
                    <p>Дата вступления в силу: 1 января 2023 года</p>
                    
                    <h3>1. Сбор информации</h3>
                    <p>Мы собираем информацию, которую вы предоставляете при записи на прием, включая:</p>
                    <ul class="service-features">
                        <li><i class="fas fa-check"></i> ФИО</li>
                        <li><i class="fas fa-check"></i> Контактный телефон</li>
                        <li><i class="fas fa-check"></i> Адрес электронной почты</li>
                        <li><i class="fas fa-check"></i> Дата рождения</li>
                        <li><i class="fas fa-check"></i> Медицинская информация (по необходимости)</li>
                    </ul>
                    
                    <h3>2. Использование информации</h3>
                    <p>Ваша информация используется для:</p>
                    <ul class="service-features">
                        <li><i class="fas fa-check"></i> Записи на прием</li>
                        <li><i class="fas fa-check"></i> Напоминания о визитах</li>
                        <li><i class="fas fa-check"></i> Оказания медицинских услуг</li>
                        <li><i class="fas fa-check"></i> Улучшения качества обслуживания</li>
                    </ul>
                `;
                break;
                
            case 'terms':
                content = `
                    <h2>Договор оферты</h2>
                    <p>Настоящая публичная оферта является официальным предложением...</p>
                    
                    <h3>1. Термины и определения</h3>
                    <ul class="service-features">
                        <li><i class="fas fa-check"></i> Исполнитель - Стоматологическая клиника "Улыбка"</li>
                        <li><i class="fas fa-check"></i> Заказчик - Физическое лицо, принимающее оферту</li>
                        <li><i class="fas fa-check"></i> Услуга - Стоматологические услуги, оказываемые Исполнителем</li>
                    </ul>
                    
                    <h3>2. Порядок оказания услуг</h3>
                    <p>Услуги оказываются по предварительной записи...</p>
                    
                    <h3>3. Стоимость услуг</h3>
                    <p>Стоимость услуг определяется в соответствии с прейскурантом...</p>
                `;
                break;
        }
        
        docModalBody.innerHTML = content;
        documentModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // ========== ФОРМАТИРОВАНИЕ ТЕЛЕФОНА ==========
    function formatPhoneNumber(input) {
        // Получаем значение без форматирования
        let value = input.value.replace(/\D/g, '');
        
        // Если номер начинается с 8, меняем на 7
        if (value.startsWith('8')) {
            value = '7' + value.substring(1);
        }
        
        // Если номер не начинается с 7 и есть цифры, добавляем 7
        if (value.length > 0 && !value.startsWith('7')) {
            value = '7' + value;
        }
        
        // Ограничиваем длину 11 цифрами
        if (value.length > 11) {
            value = value.substring(0, 11);
        }
        
        // Форматируем номер
        let formatted = '';
        if (value.length > 0) {
            formatted = '+7';
            if (value.length > 1) {
                formatted += ' (' + value.substring(1, 4);
            }
            if (value.length >= 4) {
                formatted += ') ' + value.substring(4, 7);
            }
            if (value.length >= 7) {
                formatted += '-' + value.substring(7, 9);
            }
            if (value.length >= 9) {
                formatted += '-' + value.substring(9, 11);
            }
        }
        
        // Устанавливаем отформатированное значение
        input.value = formatted;
    }
    
    // Обработчик ввода телефона
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        let lastValue = '';
        
        phoneInput.addEventListener('input', function(e) {
            // Получаем текущее значение
            let value = this.value;
            
            // Если значение не изменилось, выходим
            if (value === lastValue) return;
            
            // Сохраняем позицию курсора
            let cursorPos = this.selectionStart;
            
            // Форматируем номер
            formatPhoneNumber(this);
            
            // Корректируем позицию курсора
            let newCursorPos = cursorPos;
            
            // Если мы добавили новые символы (не удаляли)
            if (this.value.length > lastValue.length) {
                // Находим позицию для курсора после форматирования
                const digitsBeforeCursor = value.substring(0, cursorPos).replace(/\D/g, '').length;
                let digitCount = 0;
                
                for (let i = 0; i < this.value.length; i++) {
                    if (/\d/.test(this.value[i])) {
                        digitCount++;
                    }
                    if (digitCount > digitsBeforeCursor) {
                        newCursorPos = i;
                        break;
                    }
                }
                
                // Если не нашли, ставим в конец
                if (newCursorPos === cursorPos) {
                    newCursorPos = this.value.length;
                }
            }
            
            // Устанавливаем курсор
            this.setSelectionRange(newCursorPos, newCursorPos);
            
            // Сохраняем значение для следующей проверки
            lastValue = this.value;
        });
        
        // Обработчик для вставки из буфера обмена
        phoneInput.addEventListener('paste', function(e) {
            e.preventDefault();
            const pastedText = (e.clipboardData || window.clipboardData).getData('text');
            
            // Оставляем только цифры
            const digits = pastedText.replace(/\D/g, '');
            
            // Вставляем цифры в текущую позицию
            const startPos = this.selectionStart;
            const endPos = this.selectionEnd;
            const currentValue = this.value;
            
            // Вставляем цифры в текущее значение
            const newValue = currentValue.substring(0, startPos) + digits + currentValue.substring(endPos);
            this.value = newValue;
            
            // Форматируем
            formatPhoneNumber(this);
            
            // Ставим курсор после вставленного текста
            const newCursorPos = startPos + digits.length;
            this.setSelectionRange(newCursorPos, newCursorPos);
            
            // Сохраняем значение
            lastValue = this.value;
        });
        
        // При фокусе выделяем весь текст
        phoneInput.addEventListener('focus', function() {
            this.select();
        });
    }
    
    // ========== ВАЛИДАЦИЯ ТЕЛЕФОНА ==========
    function isValidPhone(phone) {
        // Удаляем все нецифровые символы
        const cleanPhone = phone.replace(/\D/g, '');
        
        // Проверяем:
        // 1. Должно быть 11 цифр
        // 2. Должно начинаться с 7
        return cleanPhone.length === 11 && cleanPhone.startsWith('7');
    }
    
    function showValidationError(message) {
        // Создаем временное уведомление об ошибке
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #FF7E6B;
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            font-family: 'Montserrat', sans-serif;
            max-width: 300px;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        errorDiv.innerHTML = `
            <i class="fas fa-exclamation-circle"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(errorDiv);
        
        // Автоматическое скрытие
        setTimeout(() => {
            errorDiv.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => errorDiv.remove(), 300);
        }, 5000);
    }
    
    // ========== ПОКАЗ УВЕДОМЛЕНИЯ ОБ УСПЕХЕ ==========
    function showSuccessNotification(formData) {
        // Генерируем номер заявки
        const appointmentId = Date.now();
        const shortId = appointmentId.toString().slice(-6);
        
        // Заполняем данные в уведомлении
        appointmentNumberSpan.textContent = shortId;
        
        // Показываем уведомление
        successNotification.classList.add('show');
        
        // Автоматическое скрытие через 10 секунд
        setTimeout(() => {
            successNotification.classList.remove('show');
        }, 10000);
        
        // Прокрутка к уведомлению (если оно не видно)
        const notificationPosition = successNotification.getBoundingClientRect().top + window.pageYOffset;
        if (notificationPosition < window.pageYOffset || notificationPosition > window.pageYOffset + window.innerHeight) {
            window.scrollTo({
                top: notificationPosition - 100,
                behavior: 'smooth'
            });
        }
    }
    
    // Закрытие уведомления
    if (notificationClose) {
        notificationClose.addEventListener('click', function() {
            successNotification.classList.remove('show');
        });
    }
    
    // ========== ОБРАБОТКА ФОРМЫ ЗАПИСИ ==========
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Собираем данные формы
            const formData = {
                name: document.getElementById('name').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                service: document.getElementById('service').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                message: document.getElementById('message').value.trim(),
                timestamp: new Date().toISOString(),
                status: 'new'
            };
            
            // Валидация обязательных полей
            if (!formData.name) {
                showValidationError('Пожалуйста, введите ваше имя');
                document.getElementById('name').focus();
                return;
            }
            
            if (!formData.phone) {
                showValidationError('Пожалуйста, введите ваш телефон');
                document.getElementById('phone').focus();
                return;
            }
            
            if (!isValidPhone(formData.phone)) {
                showValidationError('Пожалуйста, введите корректный номер телефона (11 цифр, начинается с 7)');
                document.getElementById('phone').focus();
                return;
            }
            
            if (!formData.service) {
                showValidationError('Пожалуйста, выберите услугу');
                document.getElementById('service').focus();
                return;
            }
            
            if (!formData.date) {
                showValidationError('Пожалуйста, выберите дату');
                document.getElementById('date').focus();
                return;
            }
            
            // Проверка, что дата не в прошлом
            const selectedDate = new Date(formData.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                showValidationError('Вы не можете записаться на прошедшую дату');
                document.getElementById('date').focus();
                return;
            }
            
            // Показываем состояние загрузки
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
            submitBtn.disabled = true;
            
            // Сохраняем в базу данных (localStorage)
            saveAppointmentToDB(formData);
            
            // Имитируем задержку отправки
            setTimeout(() => {
                // Показываем уведомление об успехе
                showSuccessNotification(formData);
                
                // Восстанавливаем кнопку
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Очищаем форму
                this.reset();
                
                // Устанавливаем дату по умолчанию (завтра)
                setDefaultDate();
                
            }, 1500);
        });
    }
    
    // ========== СОХРАНЕНИЕ В БАЗУ ДАННЫХ ==========
    function saveAppointmentToDB(formData) {
        try {
            // Получаем существующие заявки
            let appointments = JSON.parse(localStorage.getItem('smile_appointments') || '[]');
            
            // Добавляем ID и дату создания
            formData.id = Date.now();
            formData.createdAt = new Date().toISOString();
            
            // Добавляем новую заявку
            appointments.push(formData);
            
            // Сохраняем в localStorage
            localStorage.setItem('smile_appointments', JSON.stringify(appointments));
            
            console.log('✅ Заявка сохранена в базу данных');
            console.log('📊 Всего заявок:', appointments.length);
            console.log('📋 Последняя заявка:', formData);
            
        } catch (error) {
            console.error('Ошибка при сохранении заявки:', error);
            showValidationError('Произошла ошибка при сохранении заявки. Пожалуйста, попробуйте еще раз или позвоните нам.');
        }
    }
    
    // ========== КНОПКА "ПОСТРОИТЬ МАРШРУТ" ==========
    if (openMapBtn) {
        openMapBtn.addEventListener('click', function() {
            const address = encodeURIComponent('г. Москва, ул. Семейная, д. 15');
            window.open(`https://yandex.ru/maps/?text=${address}`, '_blank');
        });
    }
    
    // ========== СЛАЙДЕР ВРАЧЕЙ ==========
    let currentSlide = 0;
    
    if (prevBtn && nextBtn && doctorsContainer) {
        const doctorCards = document.querySelectorAll('.doctor-card');
        const cardsPerSlide = window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 4;
        
        prevBtn.addEventListener('click', function() {
            if (currentSlide > 0) {
                currentSlide--;
                updateSlider();
            }
        });
        
        nextBtn.addEventListener('click', function() {
            const maxSlides = Math.ceil(doctorCards.length / cardsPerSlide) - 1;
            if (currentSlide < maxSlides) {
                currentSlide++;
                updateSlider();
            }
        });
        
        function updateSlider() {
            const slideWidth = doctorCards[0].offsetWidth + 30; // 30px - gap
            const translateX = -currentSlide * slideWidth * cardsPerSlide;
            doctorsContainer.style.transform = `translateX(${translateX}px)`;
            
            // Обновляем состояние кнопок
            prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
            prevBtn.style.cursor = currentSlide === 0 ? 'not-allowed' : 'pointer';
            
            const maxSlides = Math.ceil(doctorCards.length / cardsPerSlide) - 1;
            nextBtn.style.opacity = currentSlide === maxSlides ? '0.5' : '1';
            nextBtn.style.cursor = currentSlide === maxSlides ? 'not-allowed' : 'pointer';
        }
        
        // Обновляем при изменении размера окна
        window.addEventListener('resize', function() {
            const newCardsPerSlide = window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 4;
            if (newCardsPerSlide !== cardsPerSlide) {
                currentSlide = 0;
                updateSlider();
            }
        });
        
        updateSlider();
    }
    
    // ========== АНИМАЦИЯ ПРИ СКРОЛЛЕ ==========
    function animateOnScroll() {
        const elements = document.querySelectorAll('[data-aos]');
        const windowHeight = window.innerHeight;
        const triggerBottom = windowHeight * 0.85;
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                element.classList.add('aos-animate');
            }
        });
    }
    
    // Инициализация анимаций
    animateOnScroll();
    
    // ========== УСТАНОВКА ДАТЫ ПО УМОЛЧАНИЮ ==========
    function setDefaultDate() {
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            const yyyy = tomorrow.getFullYear();
            const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
            const dd = String(tomorrow.getDate()).padStart(2, '0');
            
            dateInput.min = `${yyyy}-${mm}-${dd}`;
            dateInput.value = `${yyyy}-${mm}-${dd}`;
        }
    }
    
    // Инициализация даты
    setDefaultDate();
    
    // ========== ПЛАВАЮЩИЕ ИКОНКИ ==========
    function animateFloatingIcons() {
        const floatingIcons = document.querySelectorAll('.floating-icon');
        floatingIcons.forEach((icon, index) => {
            const duration = 3 + Math.random() * 2;
            const delay = index * 0.5;
            
            icon.style.animation = `float ${duration}s ease-in-out ${delay}s infinite alternate`;
            
            const randomX = Math.random() * 80 + 10;
            const randomY = Math.random() * 80 + 10;
            icon.style.left = `${randomX}%`;
            icon.style.top = `${randomY}%`;
        });
    }
    
    // Запуск анимации иконок
    setTimeout(animateFloatingIcons, 500);
    
    console.log('🚀 Стоматология "Улыбка" - сайт запущен!');
    console.log('🦷 Все системы работают');
    console.log('📞 Телефон: 8 (800) 123-45-67');
    console.log('📍 Адрес: г. Москва, ул. Семейная, д. 15');
    console.log('🔐 Админ-панель: /admin.html (логин: admin, пароль: smile2024)');
});