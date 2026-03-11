// js/core/User.js
// Базовый класс пользователя, загружается до AdminUser
class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    toString() {
        return `${this.name} <${this.email}>`;
    }

    // базовый hasRole возвращает false
    hasRole(role) {
        return false;
    }
}

// делаем доступным глобально (если скрипт не в модуле, класс уже в глобальной области, но на всякий случай)
window.User = User;