// js/core/AdminUser.js
// Класс администратора, должен загружаться после User.js
class AdminUser extends User {
    constructor(name, email, permissions = []) {
        super(name, email);
        this._permissions = new Set(permissions);
    }

    logAction(action) {
        const entry = {
            by: this.name,
            action,
            date: new Date()
        };
        AdminUser.logs.push(entry);
        // небольшая запись в консоль для наглядности
        console.log('[AdminLog]', entry);
    }

    // админ выдает право другому пользователю (user может быть AdminUser)
    assignPermission(user, permission) {
        if (!this.canManageUsers()) {
            throw new Error('Только администратор с правом manage_users может выдавать права');
        }
        if (permission === 'admin' && !(user instanceof AdminUser)) {
            throw new Error('Нельзя выдать право "admin" обычному пользователю');
        }
        if (user instanceof AdminUser) {
            user.grantPermission(permission);
            this.logAction(`assign ${permission} to ${user.name}`);
        } else {
            // простая политика: обычному юзеру права не выдаются
            throw new Error('Можно выдавать права только другим администраторам');
        }
    }

    grantPermission(permission) {
        // защита от вызова на не-админа (теоретически)
        if (!(this instanceof AdminUser)) {
            throw new Error('Только администратор может выдать права');
        }
        if (permission === 'admin') {
            throw new Error('Запрещено выдавать право "admin" через grantPermission');
        }
        if (this._permissions.size >= AdminUser.MAX_PERMISSIONS) {
            throw new Error(`Нельзя выдать более ${AdminUser.MAX_PERMISSIONS} прав`);
        }
        this._permissions.add(permission);
        this.logAction(`grant ${permission}`);
    }

    revokePermission(permission) {
        if (this._permissions.has(permission)) {
            this._permissions.delete(permission);
            this.logAction(`revoke ${permission}`);
        }
    }

    getPermissions() {
        return [...this._permissions];
    }

    hasPermission(permission) {
        return this._permissions.has(permission);
    }

    canManageUsers() {
        return this.hasPermission('manage_users');
    }

    banUser(userId, reason = 'без причины') {
        const entry = { reason, date: new Date() };
        AdminUser.bannedUsers.set(userId, entry);
        this.logAction(`ban ${userId} (${reason})`);
        console.log(`Пользователь ${userId} заблокирован: ${reason}`);
    }

    hasRole(role) {
        if (super.hasRole(role)) return true;
        return this._permissions.has(role);
    }
}

AdminUser.MAX_PERMISSIONS = 10;
AdminUser.bannedUsers = new Map();
// журнал действий администраторов
AdminUser.logs = [];

window.AdminUser = AdminUser;