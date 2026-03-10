// Mock данные для постов
const posts = [
    { title: "Введение в JavaScript", content: "JavaScript - это язык программирования для веб-разработки. Он позволяет создавать интерактивные веб-страницы и приложения. С его помощью можно манипулировать DOM, обрабатывать события и многое другое.", date: "2025-03-11", category: "Программирование" },
    { title: "Как создать блог", content: "Шаги по созданию собственного блога. Сначала нужно выбрать платформу, затем настроить дизайн и начать писать контент. Важно оптимизировать сайт для поисковых систем.", date: "2025-03-08", category: "Блогинг" },
    { title: "Тренды в веб-дизайне", content: "Последние тенденции в дизайне веб-сайтов. Включают минимализм, темные темы и мобильную адаптивность. Дизайнеры используют новые технологии для улучшения пользовательского опыта.", date: "2025-03-05", category: "Дизайн" },
    { title: "Основы HTML и CSS", content: "Изучение основ веб-разметки и стилей. HTML предоставляет структуру, а CSS отвечает за внешний вид. Важно понимать семантику и доступность.", date: "2025-02-28", category: "Программирование" },
    { title: "Программирование на Python", content: "Введение в язык Python. Python прост в изучении и имеет широкое применение: от веб-разработки до анализа данных. Его синтаксис интуитивен.", date: "2025-02-20", category: "Программирование" },
    { title: "Машинное обучение", content: "Основы машинного обучения. Это область ИИ, где алгоритмы обучаются на данных. Применяется в распознавании образов и прогнозировании.", date: "2025-02-15", category: "ИИ" },
    { title: "Фронтенд разработка", content: "Что такое фронтенд и как им заниматься. Фронтенд включает HTML, CSS и JavaScript. Разработчики создают пользовательские интерфейсы.", date: "2025-02-10", category: "Программирование" },
    { title: "Бэкенд разработка", content: "Введение в бэкенд программирование. Бэкенд отвечает за логику сервера, базы данных и API. Используются языки вроде Node.js или Python.", date: "2025-01-25", category: "Программирование" }
];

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
        container.innerHTML = postsToRender.map(post => {
            const stats = calculatePostStats(post.content);
            const isToday = new Date(post.date).toDateString() === new Date().toDateString();
            const todayClass = isToday ? 'today-post' : '';
            
            return `
                <article class="post ${todayClass}">
                    <h3>${post.title}</h3>
                    <div class="post-meta">
                        <span class="post-date">${formatDate(post.date)}</span>
                        <span class="post-category">${post.category}</span>
                        <span class="reading-time">${stats.readingTime} мин чтения</span>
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
    let filteredPosts = posts;
    
    // Фильтр по поиску
    if (query.trim() !== '') {
        filteredPosts = filteredPosts.filter(post => {
            const searchText = searchInContent ? (post.title + ' ' + post.content) : post.title;
            return searchText.toLowerCase().includes(query.toLowerCase());
        });
        console.log('After search filter:', filteredPosts.length, 'posts');
    }
    
    // Фильтр по категории
    if (category !== '') {
        filteredPosts = filteredPosts.filter(post => post.category === category);
        console.log('After category filter:', filteredPosts.length, 'posts');
    }
    
    // Фильтр по читаемости
    if (readability !== '') {
        filteredPosts = filteredPosts.filter(post => {
            const stats = calculatePostStats(post.content);
            return getReadabilityLevel(stats.readabilityIndex) === readability;
        });
        console.log('After readability filter:', filteredPosts.length, 'posts');
    }
    
    renderPosts(filteredPosts);
}

// Функция для заполнения фильтра категорий
function populateCategoryFilter() {
    const categoryFilter = document.getElementById('category-filter');
    const categories = [...new Set(posts.map(post => post.category))];
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, posts:', posts.length);
    // Заполняем фильтр категорий
    populateCategoryFilter();
    
    // Отображаем все посты и статистику при загрузке
    renderPosts(posts);
    renderBlogStats();
    
    // Обработчики событий для фильтров
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const readabilityFilter = document.getElementById('readability-filter');
    
    if (!searchInput) console.error('search-input not found');
    if (!categoryFilter) console.error('category-filter not found');
    if (!readabilityFilter) console.error('readability-filter not found');
    
    const applyFilters = () => {
        try {
            const query = searchInput.value;
            const category = categoryFilter.value;
            const readability = readabilityFilter.value;
            const searchInContent = document.getElementById('search-content').checked;
            console.log('Applying filters: query="' + query + '", category="' + category + '", readability="' + readability + '", searchInContent=' + searchInContent);
            searchAndFilterPosts(query, category, readability, searchInContent);
        } catch (e) {
            console.error('Error in applyFilters:', e);
        }
    };
    
    const debouncedApplyFilters = debounce(applyFilters, 300);
    
    searchInput.addEventListener('input', debouncedApplyFilters);
    categoryFilter.addEventListener('change', applyFilters);
    readabilityFilter.addEventListener('change', applyFilters);
    document.getElementById('search-content').addEventListener('change', applyFilters);
    
    // Кнопка сброса фильтров
    document.getElementById('reset-filters').addEventListener('click', () => {
        searchInput.value = '';
        categoryFilter.value = '';
        readabilityFilter.value = '';
        document.getElementById('search-content').checked = false;
        renderPosts(posts);
    });    });
