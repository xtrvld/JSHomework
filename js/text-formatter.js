// Модуль для форматирования текста
// js/text-formatter.js

/**
 * Обрезка текста до указанной длины с добавлением многоточия
 * Поддерживает каррирование: truncate(100)(text) или truncate(100, '...')(text)
 * @param {string|number} textOrMaxLength - текст или максимальная длина
 * @param {string} [ellipsis='...'] - строка для добавления в конец
 * @param {string} [text] - текст для обрезки (при каррировании)
 * @returns {string|function} - обрезанный текст или функция для каррирования
 */
function truncate(textOrMaxLength, ellipsis = '...', text) {
    if (typeof textOrMaxLength === 'string') {
        // Каррирование: truncate(text, maxLength, ellipsis)
        text = textOrMaxLength;
        const maxLength = ellipsis;
        ellipsis = text ? '...' : '...';
        return text.length > maxLength ? text.slice(0, maxLength - ellipsis.length) + ellipsis : text;
    } else {
        // Каррирование: truncate(maxLength, ellipsis)(text)
        const maxLength = textOrMaxLength;
        return function(actualText) {
            return actualText.length > maxLength ? actualText.slice(0, maxLength - ellipsis.length) + ellipsis : actualText;
        };
    }
}

/**
 * Экранирование HTML-символов для предотвращения XSS
 * @param {string} text - текст для экранирования
 * @returns {string} - экранированный текст
 */
function escapeHtml(text) {
    const htmlEscapes = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        '/': '&#x2F;'
    };
    return text.replace(/[&<>"'\/]/g, (match) => htmlEscapes[match]);
}

/**
 * Подсветка ключевых слов в тексте
 * Поддерживает каррирование: highlightKeywords(keywords, className)(text)
 * @param {string|Array} textOrKeywords - текст или массив ключевых слов
 * @param {string} [className='highlight'] - CSS класс для подсветки
 * @param {string} [text] - текст для обработки (при каррировании)
 * @returns {string|function} - текст с подсветкой или функция для каррирования
 */
function highlightKeywords(textOrKeywords, className = 'highlight', text) {
    if (typeof textOrKeywords === 'string') {
        // Каррирование: highlightKeywords(text, keywords, className)
        text = textOrKeywords;
        const keywords = className;
        className = text ? 'highlight' : 'highlight';
        const keywordsArray = Array.isArray(keywords) ? keywords : [keywords];
        let result = text;
        keywordsArray.forEach(keyword => {
            const regex = new RegExp(`(${escapeRegExp(keyword)})`, 'gi');
            result = result.replace(regex, `<span class="${className}">$1</span>`);
        });
        return result;
    } else {
        // Каррирование: highlightKeywords(keywords, className)(text)
        const keywords = Array.isArray(textOrKeywords) ? textOrKeywords : [textOrKeywords];
        return function(actualText) {
            let result = actualText;
            keywords.forEach(keyword => {
                const regex = new RegExp(`(${escapeRegExp(keyword)})`, 'gi');
                result = result.replace(regex, `<span class="${className}">$1</span>`);
            });
            return result;
        };
    }
}

/**
 * Форматирование блока кода с базовой подсветкой синтаксиса
 * @param {string} code - код для форматирования
 * @param {string} [language='javascript'] - язык программирования
 * @returns {string} - отформатированный HTML код
 */
function formatCodeBlock(code, language = 'javascript') {
    // Базовая подсветка для JavaScript
    if (language === 'javascript') {
        // Используем placeholders, чтобы избежать конфликтов с HTML атрибутами
        let result = code;
        result = result.replace(/\b(function|const|let|var|if|else|for|while|return|class)\b/g, '__KEYWORD_$1__');
        result = result.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');
        result = result.replace(/('.*?'|".*?")/g, '<span class="string">$1</span>');
        result = result.replace(/\b(\d+)\b/g, '<span class="number">$1</span>');
        result = result.replace(/__KEYWORD_(function|const|let|var|if|else|for|while|return|class)__/g, '<span class="keyword">$1</span>');
        return result;
    }
    // Для других языков возвращаем как есть
    return escapeHtml(code);
}

/**
 * Вспомогательная функция для экранирования регулярных выражений
 * @param {string} string - строка для экранирования
 * @returns {string} - экранированная строка
 */
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Экспорт функций для использования в других модулях
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { truncate, escapeHtml, highlightKeywords, formatCodeBlock };
}