// Классы User и AdminUser вынесены в отдельные модули (js/core/User.js, js/core/AdminUser.js)
// Скрипты подключаются в index.html перед main.js, поэтому определения доступны глобально.

// глобальный пользователь, который может быть обычным или админом
let currentUser = null;
let selectedPostIndex = -1; // индекс выбранного поста для клавиатурной навигации

// обновление секции с инфо об администраторе/пользователе
function updateAdminInfo() {
    const container = document.getElementById('admin-info');
    if (!container) return;
    if (currentUser instanceof AdminUser) {
        const perms = currentUser.getPermissions().join(', ') || '(нет)';
        container.innerHTML = `
            <strong>Текущий пользователь:</strong> ${currentUser.name} (администратор)<br>
            <strong>Права:</strong> ${perms}
        `;
    } else if (currentUser instanceof User) {
        container.innerHTML = `<strong>Текущий пользователь:</strong> ${currentUser.name}`;
    } else {
        container.innerHTML = '';
    }

    // журнал действий
    const logContainer = document.getElementById('admin-log');
    if (logContainer) {
        const lines = AdminUser.logs.map(e => `${e.date.toLocaleString()} – ${e.by}: ${e.action}`);
        logContainer.innerHTML = '<h4>Журнал действий</h4><pre>' + lines.join('\n') + '</pre>';
    }
}

// запуск демонстрации наследования
function runInheritanceDemo() {
    // создаём обычного пользователя и администратора
    const alice = new User('Alice', 'alice@example.com');
    const admin = new AdminUser('Bob', 'bob@admin.com');

    // выдаём несколько прав
    try {
        admin.grantPermission('delete_post');
        admin.grantPermission('edit_post');
        admin.grantPermission('manage_users');
    } catch (e) {
        console.log('Ошибка при выдаче прав:', e.message);
    }

    // проверка безопасности: обычный пользователь не может выдавать права
    try {
        // у alice нет метода assignPermission, это покажет, что вызов невозможен
        alice.assignPermission && alice.assignPermission(admin, 'delete_post');
    } catch (e) {
        console.log('Обычный пользователь не должен выдавать права:', e.message);
    }

    // попытка выдать 'admin' обычному юзеру
    const bobOrdinary = new User('BobOrd', 'bob@user.com');
    try {
        admin.assignPermission(bobOrdinary, 'admin');
    } catch (e) {
        console.log('Нельзя выдать право admin обычному пользователю:', e.message);
    }

    // сделаем администратора текущим пользователем
    currentUser = admin;
    updateAdminInfo();

    // покажем в консоли дополнительные детали
    console.log('Демонстрация наследования:');
    console.log('Обычный пользователь:', alice.toString(), 'hasRole admin?', alice.hasRole('admin'));
    console.log('Админ:', admin.toString(), 'права', admin.getPermissions());
    console.log('admin.canManageUsers()', admin.canManageUsers());
}


class Comment {
    constructor(author, content, date = new Date()) {
        this.author = author; // объект User
        this.content = content;
        this.date = date;
    }
}

class Post {
    constructor(title, content, date = new Date(), category = 'Общее', author = null) {
        this.title = title;
        this.content = content;
        this.date = date;
        this.category = category;
        this.author = author; // объект User
        this.comments = [];
        this.likes = 0; // счетчик лайков
        this.liked = false; // флаг лайка для текущего пользователя
    }

    addComment(comment) {
        if (comment instanceof Comment) {
            this.comments.push(comment);
        } else {
            throw new Error('Для добавления комментария необходимо передать экземпляр Comment');
        }
    }

    toggleLike() {
        if (this.liked) {
            this.likes--;
            this.liked = false;
        } else {
            this.likes++;
            this.liked = true;
        }
    }
}

// Mock данные для постов
const posts = [
    new Post("Введение в JavaScript", "JavaScript - это язык программирования для веб-разработки. Он позволяет создавать интерактивные веб-страницы и приложения. С его помощью можно манипулировать DOM, обрабатывать события и многое другое.", "2025-03-11", "Программирование"),
    new Post("Как создать блог", "Шаги по созданию собственного блога. Сначала нужно выбрать платформу, затем настроить дизайн и начать писать контент. Важно оптимизировать сайт для поисковых систем.", "2025-03-08", "Блогинг"),
    new Post("Тренды в веб-дизайне", "Последние тенденции в дизайне веб-сайтов. Включают минимализм, темные темы и мобильную адаптивность. Дизайнеры используют новые технологии для улучшения пользовательского опыта.", "2025-03-05", "Дизайн"),
    new Post("Основы HTML и CSS", "Изучение основ веб-разметки и стилей. HTML предоставляет структуру, а CSS отвечает за внешний вид. Важно понимать семантику и доступность.", "2025-02-28", "Программирование"),
    new Post("Программирование на Python", "Введение в язык Python. Python прост в изучении и имеет широкое применение: от веб-разработки до анализа данных. Его синтаксис интуитивен.", "2025-02-20", "Программирование"),
    new Post("Машинное обучение", "Основы машинного обучения. Это область ИИ, где алгоритмы обучаются на данных. Применяется в распознавании образов и прогнозировании.", "2025-02-15", "ИИ"),
    new Post("Фронтенд разработка", "Что такое фронтенд и как им заниматься. Фронтенд включает HTML, CSS и JavaScript. Разработчики создают пользовательские интерфейсы.", "2025-02-10", "Программирование"),
    new Post("Бэкенд разработка", "Введение в бэкенд программирование. Бэкенд отвечает за логику сервера, базы данных и API. Используются языки вроде Node.js или Python.", "2025-01-25", "Программирование")
];

// Демонстрация наследования перенесена в runInheritanceDemo(),
// которая запускается по нажатию кнопки "Демо наследования".
// Все тесты и примеры теперь выполняются при нажатии кнопки.
// Функция для форматирования даты
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = now - date;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));
    
    if (diffTime < 0) {
        // Если дата в будущем, показать абсолютную дату
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('ru-RU', options);
    }
    
    if (diffMinutes < 60) {
        return `${diffMinutes} минут назад`;
    } else if (diffHours < 24) {
        return `${diffHours} часов назад`;
    } else if (diffDays === 1) {
        return 'вчера';
    } else if (diffDays < 7) {
        return `${diffDays} дней назад`;
    } else {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('ru-RU', options);
    }
}

// Функция для подсчета статистики поста
function calculatePostStats(content) {
    const words = content.split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;
    const charCountWithSpaces = content.length;
    const charCountWithoutSpaces = content.replace(/\s/g, '').length;
    const avgWordLength = wordCount > 0 ? (charCountWithoutSpaces / wordCount).toFixed(1) : 0;
    const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    
    // Упрощенный индекс читаемости (на основе ASL - average sentence length, ASW - average syllables per word)
    // Здесь упрощаем: ASL = words/sentences, ASW = avgWordLength / 3 (примерно)
    const asl = sentences > 0 ? wordCount / sentences : wordCount;
    const asw = avgWordLength / 3;
    const readabilityIndex = (0.39 * asl) + (11.8 * asw) - 15.59;
    
    // Время чтения: средняя скорость 200 слов в минуту
    const readingTime = Math.ceil(wordCount / 200);
    
    return {
        wordCount,
        charCountWithSpaces,
        charCountWithoutSpaces,
        avgWordLength: parseFloat(avgWordLength),
        sentences,
        readabilityIndex: readabilityIndex.toFixed(1),
        readingTime
    };
}

// Функция для определения сложности чтения
function getReadabilityLevel(index) {
    const idx = parseFloat(index);
    if (idx < 6) return 'Очень легко';
    if (idx < 7) return 'Легко';
    if (idx < 8) return 'Средне';
    if (idx < 10) return 'Сложно';
    return 'Очень сложно';
}

// Функция debounce для задержки поиска
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Утилиты для работы с DOM
const DOMUtils = {
    // Создание элемента с атрибутами
    createElement: (tag, attributes = {}, textContent = '') => {
        const element = document.createElement(tag);
        Object.keys(attributes).forEach(attr => {
            element.setAttribute(attr, attributes[attr]);
        });
        if (textContent) element.textContent = textContent;
        return element;
    },
    
    // Получение элемента с проверкой
    getElement: (selector) => {
        const element = document.querySelector(selector);
        if (!element) throw new Error(`Element ${selector} not found`);
        return element;
    },
    
    // Добавление обработчика события
    addEvent: (element, event, handler) => {
        element.addEventListener(event, handler);
        return element;
    }
};

// Функция для создания фильтра с замыканием
function createFilterClosure(filterType) {
    let currentValue = '';
    
    return {
        setValue: (value) => {
            currentValue = value;
            console.log(`${filterType} filter set to: ${value}`);
        },
        getValue: () => currentValue,
        apply: (postsArray) => {
            if (!currentValue) return postsArray;
            
            switch (filterType) {
                case 'category':
                    return postsArray.filter(post => post.category === currentValue);
                case 'readability':
                    return postsArray.filter(post => {
                        const stats = calculatePostStats(post.content);
                        return getReadabilityLevel(stats.readabilityIndex) === currentValue;
                    });
                default:
                    return postsArray;
            }
        }
    };
}

// Функция для создания поискового фильтра с замыканием
function createSearchClosure() {
    let query = '';
    let searchInContent = false;
    
    return {
        setQuery: (newQuery) => {
            query = newQuery.toLowerCase();
        },
        setSearchInContent: (value) => {
            searchInContent = value;
        },
        apply: (postsArray) => {
            if (!query.trim()) return postsArray;
            
            return postsArray.filter(post => {
                const searchText = searchInContent ? (post.title + ' ' + post.content) : post.title;
                return searchText.toLowerCase().includes(query);
            });
        }
    };
}

// Функция для расчета статистики блога
function calculateBlogStats() {
    const totalWords = posts.reduce((sum, post) => sum + calculatePostStats(post.content).wordCount, 0);
    const totalReadingTime = posts.reduce((sum, post) => sum + calculatePostStats(post.content).readingTime, 0);
    const avgReadingTime = (totalReadingTime / posts.length).toFixed(1);
    
    // Самая популярная категория
    const categoryCount = {};
    posts.forEach(post => {
        categoryCount[post.category] = (categoryCount[post.category] || 0) + 1;
    });
    const mostPopularCategory = Object.keys(categoryCount).reduce((a, b) => categoryCount[a] > categoryCount[b] ? a : b);
    
    // График публикаций по месяцам
    const monthCount = {};
    posts.forEach(post => {
        const month = new Date(post.date).toLocaleDateString('ru-RU', { year: 'numeric', month: 'long' });
        monthCount[month] = (monthCount[month] || 0) + 1;
    });
    
    return {
        totalWords,
        avgReadingTime,
        mostPopularCategory,
        monthCount
    };
}

// Функция для отображения статистики блога
function renderBlogStats() {
    const stats = calculateBlogStats();
    const statsContainer = document.getElementById('blog-stats');
    
    // Текстовый график
    let chartText = 'Публикации по месяцам:\n';
    Object.entries(stats.monthCount).forEach(([month, count]) => {
        chartText += `${month}: ${'#'.repeat(count)}\n`;
    });
    
    statsContainer.innerHTML = `
        <h3>Статистика блога</h3>
        <ul>
            <li>Общее количество слов: ${stats.totalWords}</li>
            <li>Среднее время чтения поста: ${stats.avgReadingTime} мин</li>
            <li>Самая популярная категория: ${stats.mostPopularCategory}</li>
        </ul>
        <pre>${chartText}</pre>
        <canvas id="publications-chart" width="400" height="200"></canvas>
        <button id="export-csv">Экспорт в CSV</button>
    `;
    
    // Анимация загрузки
    statsContainer.style.opacity = '0';
    setTimeout(() => {
        statsContainer.style.transition = 'opacity 0.5s';
        statsContainer.style.opacity = '1';
    }, 100);
    
    // Рисуем диаграмму
    drawChart(stats.monthCount);
    
    // Обработчик экспорта
    document.getElementById('export-csv').addEventListener('click', exportToCSV);
}

// Функция для рисования диаграммы
function drawChart(monthCount) {
    const canvas = document.getElementById('publications-chart');
    const ctx = canvas.getContext('2d');
    
    const months = Object.keys(monthCount);
    const counts = Object.values(monthCount);
    const maxCount = Math.max(...counts);
    
    const barWidth = canvas.width / months.length;
    const scale = (canvas.height - 40) / maxCount;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#007BFF';
    
    months.forEach((month, i) => {
        const height = counts[i] * scale;
        const x = i * barWidth + 10;
        const y = canvas.height - height - 20;
        
        ctx.fillRect(x, y, barWidth - 20, height);
        
        // Подписи
        ctx.fillStyle = '#000';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(month.split(' ')[0], x + (barWidth - 20) / 2, canvas.height - 5);
        ctx.fillText(counts[i], x + (barWidth - 20) / 2, y - 5);
        ctx.fillStyle = '#007BFF';
    });
}

// Функция для добавления нового поста
function addNewPost(title, content, category) {
    const newPost = new Post(title, content, new Date(), category);
    posts.unshift(newPost); // Добавляем в начало массива
    
    // Обновляем фильтр категорий
    populateCategoryFilter();
    
    // Перерисовываем посты и сбрасываем/переключаем выделение на новый пост
    selectedPostIndex = 0;
    renderPosts(posts);
    
    // Показываем уведомление
    showToast('Пост успешно добавлен!');
}

// Функция для обработки клавика по лайку (делегирование)
function handleLikeClick(event) {
    const likeBtn = event.target.closest('.like-btn');
    if (!likeBtn) return;
    
    const postIndex = parseInt(likeBtn.dataset.postIndex);
    if (isNaN(postIndex) || postIndex < 0 || postIndex >= posts.length) return;
    
    const post = posts[postIndex];
    post.toggleLike();
    
    // Обновляем кнопку
    likeBtn.textContent = `👍 ${post.likes}`;
    likeBtn.classList.toggle('liked', post.liked);
    likeBtn.setAttribute('aria-label', `Лайкнуть пост. ${post.likes} лайков`);
    
    // Анимация
    likeBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        likeBtn.style.transform = 'scale(1)';
    }, 200);
}

// Функция для удаления поста
function deletePost(postIndex) {
    if (postIndex < 0 || postIndex >= posts.length) return;
    
    const post = posts[postIndex];
    if (confirm(`Удалить пост "${post.title}"?`)) {
        posts.splice(postIndex, 1);
        // Корректируем selectedPostIndex
        if (selectedPostIndex >= postIndex) {
            selectedPostIndex = Math.max(-1, selectedPostIndex - 1);
        }
        renderPosts(posts);
        showToast('Пост удалён!');
    }
}

// Функция для редактирования поста
function editPost(postIndex) {
    if (postIndex < 0 || postIndex >= posts.length) return;
    
    const post = posts[postIndex];
    const newTitle = prompt('Новый заголовок:', post.title);
    if (!newTitle) return;
    
    const newContent = prompt('Новое содержание:', post.content);
    if (!newContent) return;
    
    const newCategory = prompt('Новая категория:', post.category) || post.category;
    
    post.title = newTitle;
    post.content = newContent;
    post.category = newCategory;
    
    renderPosts(posts);
    showToast('Пост обновлён!');
}

// Функция для показа уведомлений
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'assertive');
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Функция для отображения постов
function renderPosts(postsToRender) {
    console.log('renderPosts called with', postsToRender.length, 'posts');
    const container = document.getElementById('posts-container');
    const noResults = document.getElementById('no-results');
    
    if (!container) {
        console.error('posts-container not found');
        return;
    }
    
    if (postsToRender.length === 0) {
        container.innerHTML = '';
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
        container.innerHTML = postsToRender.map((post, index) => {
            const stats = calculatePostStats(post.content);
            const isToday = new Date(post.date).toDateString() === new Date().toDateString();
            const todayClass = isToday ? 'today-post' : '';
            const likeClass = post.liked ? 'liked' : '';
            const selectedClass = index === selectedPostIndex ? 'selected' : '';
            
            return `
                <article class="post ${todayClass} ${selectedClass}" data-post-index="${index}" tabindex="0" aria-selected="${index === selectedPostIndex}">
                    <h3>${post.title}</h3>
                    <div class="post-meta">
                        <span class="post-date">${formatDate(post.date)}</span>
                        <span class="post-category">${post.category}</span>
                        <span class="reading-time">${stats.readingTime} мин чтения</span>
                        <button class="like-btn ${likeClass}" data-post-index="${index}" aria-label="Лайкнуть пост. ${post.likes} лайков">👍 ${post.likes}</button>
                    </div>
                    <p>${post.content}</p>
                    <div class="post-stats">
                        <details>
                            <summary>Статистика поста</summary>
                            <ul>
                                <li>Слов: ${stats.wordCount}</li>
                                <li>Символов (с пробелами): ${stats.charCountWithSpaces}</li>
                                <li>Символов (без пробелов): ${stats.charCountWithoutSpaces}</li>
                                <li>Средняя длина слова: ${stats.avgWordLength}</li>
                                <li>Предложений: ${stats.sentences}</li>
                                <li>Индекс читаемости: ${stats.readabilityIndex} (${getReadabilityLevel(stats.readabilityIndex)})</li>
                            </ul>
                        </details>
                    </div>
                </article>
            `;
        }).join('');
        
        // После обновления содержимого, если есть выделенный пост – прокрутить к нему
        if (selectedPostIndex >= 0) {
            const selectedEl = container.querySelector(`.post[data-post-index="${selectedPostIndex}"]`);
            if (selectedEl) {
                selectedEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                // переместить фокус для экранных читалок
                selectedEl.focus();
            }
        }
    }
    console.log('renderPosts completed, container.innerHTML length:', container.innerHTML.length);
}

// Функция экспорта в CSV
function exportToCSV() {
    let csv = 'Название,Дата,Категория,Слов,Время чтения,Индекс читаемости\n';
    posts.forEach(post => {
        const stats = calculatePostStats(post.content);
        csv += `"${post.title}","${post.date}","${post.category}",${stats.wordCount},${stats.readingTime},${stats.readabilityIndex}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'blog-stats.csv';
    a.click();
    URL.revokeObjectURL(url);
}

// Функция поиска и фильтрации
function searchAndFilterPosts(query, category, readability, searchInContent) {
    console.log('Filtering with query:', query, 'category:', category, 'readability:', readability, 'searchInContent:', searchInContent);
    
    // Создаем замыкания для фильтров
    const searchFilter = createSearchClosure();
    searchFilter.setQuery(query);
    searchFilter.setSearchInContent(searchInContent);
    
    const categoryFilter = createFilterClosure('category');
    categoryFilter.setValue(category);
    
    const readabilityFilter = createFilterClosure('readability');
    readabilityFilter.setValue(readability);
    
    // Применяем фильтры последовательно
    let filteredPosts = posts;
    filteredPosts = searchFilter.apply(filteredPosts);
    filteredPosts = categoryFilter.apply(filteredPosts);
    filteredPosts = readabilityFilter.apply(filteredPosts);
    
    console.log('Filtered posts count:', filteredPosts.length);
    renderPosts(filteredPosts);
}

// Функция для заполнения фильтра категорий
function populateCategoryFilter() {
    const categoryFilter = DOMUtils.getElement('#category-filter');
    const categories = [...new Set(posts.map(post => post.category))];
    
    categories.forEach(category => {
        const option = DOMUtils.createElement('option', { value: category }, category);
        categoryFilter.appendChild(option);
    });
}

// Функция для показа примеров форматирования текста
function showFormatExamples() {
    const examplesContainer = document.getElementById('format-examples');
    const modal = document.getElementById('format-modal');
    
    // Примеры для демонстрации
    const examples = [
        {
            title: 'Обрезка текста (truncate)',
            original: 'Это очень длинный текст, который нужно обрезать до определенной длины для краткого отображения.',
            formatted: truncate('Это очень длинный текст, который нужно обрезать до определенной длины для краткого отображения.', 50)
        },
        {
            title: 'Экранирование HTML (escapeHtml)',
            original: '<script>alert("XSS attack!")</script>',
            formatted: escapeHtml('<script>alert("XSS attack!")</script>')
        },
        {
            title: 'Подсветка ключевых слов (highlightKeywords)',
            original: 'JavaScript и Python - популярные языки программирования.',
            formatted: highlightKeywords('JavaScript и Python - популярные языки программирования.', ['JavaScript', 'Python'])
        },
        {
            title: 'Форматирование кода (formatCodeBlock)',
            original: 'function hello() { console.log("Hello World"); }',
            formatted: formatCodeBlock('function hello() { console.log("Hello World"); }', 'javascript')
        }
    ];
    
    examplesContainer.innerHTML = examples.map(example => `
        <div class="format-example">
            <h4>${example.title}</h4>
            <p><strong>Оригинал:</strong></p>
            <pre>${example.original}</pre>
            <p><strong>После форматирования:</strong></p>
            <pre>${example.formatted}</pre>
        </div>
    `).join('');
    
    modal.style.display = 'block';
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, posts:', posts.length);
    // Заполняем фильтр категорий
    populateCategoryFilter();
    
    // Выбираем первый пост по умолчанию (для клавиатуры)
    if (posts.length > 0) selectedPostIndex = 0;
    // Отображаем все посты и статистику при загрузке
    renderPosts(posts);
    renderBlogStats();
    
    // Получаем элементы с помощью DOMUtils
    const searchInput = DOMUtils.getElement('#search-input');
    const categoryFilter = DOMUtils.getElement('#category-filter');
    const readabilityFilter = DOMUtils.getElement('#readability-filter');
    
    const applyFilters = () => {
        try {
            const query = searchInput.value;
            const category = categoryFilter.value;
            const readability = readabilityFilter.value;
            const searchInContent = DOMUtils.getElement('#search-content').checked;
            console.log('Applying filters: query="' + query + '", category="' + category + '", readability="' + readability + '", searchInContent=' + searchInContent);
            searchAndFilterPosts(query, category, readability, searchInContent);
        } catch (e) {
            console.error('Error in applyFilters:', e);
        }
    };
    
    const debouncedApplyFilters = debounce(applyFilters, 300);
    
    DOMUtils.addEvent(searchInput, 'input', debouncedApplyFilters);
    DOMUtils.addEvent(categoryFilter, 'change', applyFilters);
    DOMUtils.addEvent(readabilityFilter, 'change', applyFilters);
    DOMUtils.addEvent(DOMUtils.getElement('#search-content'), 'change', applyFilters);
    
    // Кнопка сброса фильтров
    DOMUtils.addEvent(DOMUtils.getElement('#reset-filters'), 'click', () => {
        searchInput.value = '';
        categoryFilter.value = '';
        readabilityFilter.value = '';
        DOMUtils.getElement('#search-content').checked = false;
        renderPosts(posts);
    });
    
    // Обработчик для кнопки форматирования текста
    DOMUtils.addEvent(DOMUtils.getElement('#format-text-btn'), 'click', showFormatExamples);
    
    // Обработчик для демонстрации наследования
    DOMUtils.addEvent(DOMUtils.getElement('#demo-inheritance'), 'click', runInheritanceDemo);
    
    // Обработчик для добавления поста
    DOMUtils.addEvent(DOMUtils.getElement('#add-post-btn'), 'click', () => {
        DOMUtils.getElement('#add-post-modal').style.display = 'block';
    });
    
    // Обработчик формы добавления поста
    DOMUtils.addEvent(DOMUtils.getElement('#add-post-form'), 'submit', (event) => {
        event.preventDefault();
        const title = DOMUtils.getElement('#post-title').value.trim();
        const content = DOMUtils.getElement('#post-content').value.trim();
        const category = DOMUtils.getElement('#post-category').value.trim() || 'Общее';
        
        if (title && content) {
            addNewPost(title, content, category);
            // Очищаем форму и закрываем модальное окно
            DOMUtils.getElement('#add-post-form').reset();
            DOMUtils.getElement('#add-post-modal').style.display = 'none';
        } else {
            alert('Пожалуйста, заполните заголовок и содержание поста.');
        }
    });
    
    // Делегирование событий для динамически созданных элементов (лайки)
    DOMUtils.addEvent(DOMUtils.getElement('#posts-container'), 'click', handleLikeClick);
    
    // инициализируем отображение информации о текущем пользователе
    updateAdminInfo();
    
    // Закрытие модальных окон через кнопку ×
    document.querySelectorAll('.modal .close').forEach(el => {
        DOMUtils.addEvent(el, 'click', () => {
            const modal = el.closest('.modal');
            if (modal) modal.style.display = 'none';
        });
    });
    
    // Закрытие при клике вне содержимого
    window.addEventListener('click', (event) => {
        document.querySelectorAll('.modal').forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Если пользователь кликает по посту, сделаем его выбранным
    const postsContainer = document.getElementById('posts-container');
    if (postsContainer) {
        postsContainer.addEventListener('click', (evt) => {
            const postEl = evt.target.closest('.post');
            if (evt.target.closest('details')) {
                // пользователь кликает внутри блока статистики – выделим пост, но не перерисовываем, иначе details закроется
                if (postEl) {
                    const idx = parseInt(postEl.dataset.postIndex);
                    if (!isNaN(idx)) selectedPostIndex = idx;
                }
                return;
            }
            if (postEl) {
                const idx = parseInt(postEl.dataset.postIndex);
                if (!isNaN(idx)) {
                    selectedPostIndex = idx;
                    renderPosts(posts);
                }
            }
        });
        // Двойной щелчок по посту – сразу редактирование
        postsContainer.addEventListener('dblclick', (evt) => {
            // не запускаем редактирование при двойном клике внутри статистики
            if (evt.target.closest('details')) return;
            const postEl = evt.target.closest('.post');
            if (postEl) {
                const idx = parseInt(postEl.dataset.postIndex);
                if (!isNaN(idx)) {
                    selectedPostIndex = idx;
                    renderPosts(posts);
                    editPost(idx);
                }
            }
        });
    }
    
    // Обработка клавиш
    document.addEventListener('keydown', (event) => {
        // Ctrl+L – лайкнуть первый пост
        if (event.ctrlKey && event.key.toLowerCase() === 'l') {
            event.preventDefault();
            const firstLikeBtn = document.querySelector('.like-btn');
            if (firstLikeBtn) firstLikeBtn.click();
        }
        // Ctrl+D – демо наследования
        if (event.ctrlKey && event.key.toLowerCase() === 'd') {
            event.preventDefault();
            runInheritanceDemo();
        }
        // Escape – закрыть модальные окна
        if (event.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => modal.style.display = 'none');
        }
        // Tab – визуальная индикация навигации
        if (event.key === 'Tab') {
            const elem = document.activeElement;
            if (elem && ['INPUT','TEXTAREA','BUTTON','SELECT'].includes(elem.tagName)) {
                elem.classList.add('tab-focus');
                setTimeout(() => elem.classList.remove('tab-focus'), 1000);
            }
        }
        
        // Клавиша E – редактирование (игнорируем, если открыт модальный диалог)
        // буквы e (лат) или у (рус) – одинаковый код для редактирования
        if (['e','у'].includes(event.key.toLowerCase())) {
            const modalOpen = Array.from(document.querySelectorAll('.modal')).some(m => m.style.display === 'block');
            if (!modalOpen) {
                // если ничего не выбрано, выделяем первый пост автоматически
                if (selectedPostIndex < 0 && posts.length > 0) {
                    selectedPostIndex = 0;
                    renderPosts(posts);
                }
                if (selectedPostIndex >= 0) {
                    event.preventDefault();
                    editPost(selectedPostIndex);
                }
            }
        }
        
        // Навигация между постами (только если нет фокуса на форме)
        if (!['INPUT','TEXTAREA','BUTTON','SELECT'].includes(document.activeElement.tagName)) {
            if (event.key === 'ArrowUp') {
                event.preventDefault();
                selectedPostIndex = Math.max(0, selectedPostIndex - 1);
                renderPosts(posts);
            }
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                selectedPostIndex = Math.min(posts.length - 1, selectedPostIndex + 1);
                renderPosts(posts);
            }
            if (event.key === ' ' || event.key === 'Enter') {
                event.preventDefault();
                if (selectedPostIndex >= 0) {
                    const likeBtn = document.querySelector(`.like-btn[data-post-index="${selectedPostIndex}"]`);
                    if (likeBtn) likeBtn.click();
                }
            }
            if (event.key === 'Delete') {
                event.preventDefault();
                if (selectedPostIndex >= 0) {
                    deletePost(selectedPostIndex);
                }
            }
        }
    });
    
    });

    // добавляем стиль для таб-индекса и выбранного поста
    const styleEl = document.createElement('style');
    styleEl.textContent = `
      .tab-focus { outline: 2px solid #007BFF !important; }
      .post.selected { outline: 2px solid #28a745; background-color: #e6ffe6; }
    `;
    document.head.appendChild(styleEl);
