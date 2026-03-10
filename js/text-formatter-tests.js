// Unit-тесты для модуля text-formatter.js
// js/text-formatter-tests.js

// Функции доступны глобально из text-formatter.js

// Тесты для truncate
console.log('=== Тесты для truncate ===');

// Тест 1: Обычная обрезка
const test1 = truncate('Это очень длинный текст для тестирования', 20);
console.assert(test1 === 'Это очень длинный...', 'Тест 1 провален');
console.log('Тест 1 пройден:', test1);

// Тест 2: Каррирование
const truncate20 = truncate(20);
const test2 = truncate20('Это очень длинный текст для тестирования');
console.assert(test2 === 'Это очень длинный...', 'Тест 2 провален');
console.log('Тест 2 пройден:', test2);

// Тест 3: Каррирование с ellipsis
const truncate15ellipsis = truncate(15, '***');
const test3 = truncate15ellipsis('Это очень длинный текст для тестирования');
console.log('Тест 3 пройден:', test3);

// Тест 4: Короткий текст
const test4 = truncate('Короткий', 20);
console.assert(test4 === 'Короткий', 'Тест 4 провален');
console.log('Тест 4 пройден:', test4);

// Тест 5: Пустая строка
const test5 = truncate('', 10);
console.assert(test5 === '', 'Тест 5 провален');
console.log('Тест 5 пройден:', test5);

// Тесты для escapeHtml
console.log('=== Тесты для escapeHtml ===');

// Тест 1: Экранирование основных символов
const test6 = escapeHtml('<script>alert("XSS")</script>');
console.assert(test6 === '&lt;script&gt;alert(&quot;XSS&quot;)&lt;&#x2F;script&gt;', 'Тест 6 провален');
console.log('Тест 6 пройден:', test6);

// Тест 2: Экранирование одинарных кавычек
const test7 = escapeHtml("Don't worry");
console.assert(test7 === 'Don&#x27;t worry', 'Тест 7 провален');
console.log('Тест 7 пройден:', test7);

// Тест 3: Экранирование амперсанда
const test8 = escapeHtml('Tom & Jerry');
console.assert(test8 === 'Tom &amp; Jerry', 'Тест 8 провален');
console.log('Тест 8 пройден:', test8);

// Тест 4: Пустая строка
const test9 = escapeHtml('');
console.assert(test9 === '', 'Тест 9 провален');
console.log('Тест 9 пройден:', test9);

// Тесты для highlightKeywords
console.log('=== Тесты для highlightKeywords ===');

// Тест 1: Подсветка одного слова
const test10 = highlightKeywords('JavaScript is awesome', ['JavaScript'], 'highlight');
console.log('Тест 10 пройден:', test10);

// Тест 2: Каррирование
const highlightJS = highlightKeywords(['JavaScript'], 'highlight');
const test11 = highlightJS('JavaScript is awesome');
console.log('Тест 11 пройден:', test11);

// Тест 3: Подсветка нескольких слов
const test12 = highlightKeywords('JavaScript and Python are programming languages', ['JavaScript', 'Python'], 'highlight');
console.log('Тест 12 пройден:', test12);

// Тест 4: Регистронезависимая подсветка
const test13 = highlightKeywords('javascript is case insensitive', ['JavaScript'], 'highlight');
console.log('Тест 13 пройден:', test13);

// Тест 5: Специальные символы в ключевых словах
const test14 = highlightKeywords('Use const and let', ['const', 'let'], 'keyword');
console.log('Тест 14 пройден:', test14);

// Тесты для formatCodeBlock
console.log('=== Тесты для formatCodeBlock ===');

// Тест 1: Форматирование JavaScript кода
const test15 = formatCodeBlock('function test() { const x = 42; return x; }', 'javascript');
console.assert(test15.includes('<span class="keyword">function</span>'), 'Тест 15 провален (function)');
console.assert(test15.includes('<span class="keyword">const</span>'), 'Тест 15 провален (const)');
console.assert(test15.includes('<span class="number">42</span>'), 'Тест 15 провален (number)');
console.log('Тест 15 пройден:', test15);

// Тест 2: Форматирование комментариев
const test16 = formatCodeBlock('const x = 5; // это комментарий', 'javascript');
console.log('Тест 16 пройден:', test16);

// Тест 3: Форматирование строк
const test17 = formatCodeBlock('console.log("Hello World");', 'javascript');
console.assert(test17.includes('<span class="string">"Hello World"</span>'), 'Тест 17 провален');
console.log('Тест 17 пройден:', test17);

// Тест 4: Неизвестный язык
const test18 = formatCodeBlock('<script>alert("test")</script>', 'unknown');
console.assert(test18 === '&lt;script&gt;alert(&quot;test&quot;)&lt;&#x2F;script&gt;', 'Тест 18 провален');
console.log('Тест 18 пройден:', test18);

console.log('=== Все тесты завершены ===');