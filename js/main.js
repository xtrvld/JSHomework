// Mock данные для постов
const posts = [
    { title: "Введение в JavaScript", content: "JavaScript - это язык программирования для веб-разработки." },
    { title: "Как создать блог", content: "Шаги по созданию собственного блога." },
    { title: "Тренды в веб-дизайне", content: "Последние тенденции в дизайне веб-сайтов." },
    { title: "Основы HTML и CSS", content: "Изучение основ веб-разметки и стилей." },
    { title: "Программирование на Python", content: "Введение в язык Python." },
    { title: "Машинное обучение", content: "Основы машинного обучения." },
    { title: "Фронтенд разработка", content: "Что такое фронтенд и как им заниматься." },
    { title: "Бэкенд разработка", content: "Введение в бэкенд программирование." }
];

// Функция для отображения постов
function renderPosts(postsToRender) {
    const container = document.getElementById('posts-container');
    const noResults = document.getElementById('no-results');
    
    if (postsToRender.length === 0) {
        container.innerHTML = '';
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
        container.innerHTML = postsToRender.map(post => `
            <article class="post">
                <h3>${post.title}</h3>
                <p>${post.content}</p>
            </article>
        `).join('');
    }
}

// Функция debounce для задержки поиска
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Функция поиска
function searchPosts(query) {
    if (query.trim() === '') {
        renderPosts(posts);
        return;
    }
    
    const filteredPosts = posts.filter(post => 
        post.title.toLowerCase().includes(query.toLowerCase())
    );
    renderPosts(filteredPosts);
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    // Отображаем все посты при загрузке
    renderPosts(posts);
    
    // Добавляем обработчик события для поля поиска с debounce
    const searchInput = document.getElementById('search-input');
    const debouncedSearch = debounce(searchPosts, 300);
    searchInput.addEventListener('input', (e) => {
        debouncedSearch(e.target.value);
    });
});