/**
 * Отложенный вывод текста
 * Реализация паттерна Debounce для оптимизации отображения ввода
 */

class DebouncedTextDisplay {
    /**
     * Конструктор класса
     * @param {string} inputId - ID элемента input
     * @param {string} displayId - ID элемента для отображения текста
     * @param {string} statusId - ID элемента индикатора статуса
     * @param {number} delay - Задержка в миллисекундах (по умолчанию 300мс)
     */
    constructor(inputId, displayId, statusId, delay = 300) {
        // Инициализация элементов DOM
        this.inputElement = document.getElementById(inputId);
        this.displayElement = document.getElementById(displayId);
        this.statusElement = document.getElementById(statusId);

        // Настройки
        this.delay = delay;
        this.timeoutId = null;

        // Статусы системы
        this.status = {
            WAITING: 'waiting',
            TYPING: 'typing',
            UPDATED: 'updated'
        };

        // Привязка контекста для обработчиков событий
        this.handleInput = this.handleInput.bind(this);
        this.updateDisplay = this.updateDisplay.bind(this);

        // Инициализация
        this.init();
    }

    /**
     * Инициализация компонента
     */
    init() {
        this.bindEvents();
        this.setStatus(this.status.WAITING, 'Ожидание ввода');
        console.log('✅ DebouncedTextDisplay инициализирован');
    }

    /**
     * Привязка обработчиков событий
     */
    bindEvents() {
        this.inputElement.addEventListener('input', this.handleInput);

        // Очистка таймера при разгрузке страницы
        window.addEventListener('beforeunload', () => {
            if (this.timeoutId) {
                clearTimeout(this.timeoutId);
            }
        });
    }

    /**
     * Обработчик события ввода
     */
    handleInput() {
        // Сброс предыдущего таймера
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
        }

        // Обновление статуса - пользователь печатает
        this.setStatus(this.status.TYPING, 'Пользователь вводит текст...');

        // Установка нового таймера
        this.timeoutId = setTimeout(this.updateDisplay, this.delay);
    }

    /**
     * Обновление отображаемого текста
     */
    updateDisplay() {
        const text = this.inputElement.value.trim();

        if (text) {
            this.displayElement.textContent = text;
            this.displayElement.classList.add('has-content');
        } else {
            this.displayElement.textContent = 'Текст появится здесь после завершения ввода...';
            this.displayElement.classList.remove('has-content');
        }

        // Обновление статуса
        this.setStatus(this.status.UPDATED, 'Текст обновлен');

        // Возврат к статусу ожидания через 2 секунды
        setTimeout(() => {
            if (this.statusElement.classList.contains(this.status.UPDATED)) {
                this.setStatus(this.status.WAITING, 'Ожидание ввода');
            }
        }, 2000);
    }

    /**
     * Установка статуса системы
     * @param {string} status - Код статуса
     * @param {string} message - Сообщение статуса
     */
    setStatus(status, message) {
        // Удаляем предыдущие классы статусов
        Object.values(this.status).forEach(statusClass => {
            this.statusElement.classList.remove(statusClass);
        });

        // Добавляем новый класс статуса
        this.statusElement.classList.add(status);

        // Обновляем текст сообщения
        const statusText = this.statusElement.querySelector('.status-text');
        if (statusText) {
            statusText.textContent = message;
        }
    }

    /**
     * Деструктор для очистки ресурсов
     */
    destroy() {
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
        }
        this.inputElement.removeEventListener('input', this.handleInput);
        console.log('🔴 DebouncedTextDisplay уничтожен');
    }
}

// Инициализация при полной загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    // Создаем экземпляр класса
    const textDisplay = new DebouncedTextDisplay(
        'textInput',      // ID поля ввода
        'displayText',    // ID параграфа для отображения
        'statusIndicator', // ID индикатора статуса
        300               // Задержка 300мс
    );

    // Для отладки: делаем экземпляр глобальным
    window.textDisplay = textDisplay;

    console.log('🚀 Приложение "Отложенный вывод текста" запущено');
    console.log('⏱️ Задержка debounce:', textDisplay.delay + 'мс');
    console.log('💡 Введите текст в поле ввода и наблюдайте за отложенным отображением');
});

// Обработка ошибок
window.addEventListener('error', (event) => {
    console.error('❌ Произошла ошибка:', event.error);
});