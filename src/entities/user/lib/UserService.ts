// сервіс - це набір методів для спрощення та централізації роботи

import Base64 from "../../../shared/base64/Base64";
import type IUser from "../model/IUser";

export default class UserService {
    static #userKey: string = "user-241";

    static saveLocal (user: IUser): void {
        window.localStorage.setItem(
            UserService.#userKey,
            Base64.encode(JSON.stringify(user))
        );
    }

    static loadLocal (): IUser | undefined {
        let data = window.localStorage.getItem(
            UserService.#userKey
        );
        if (data == null)
            return undefined

        try {
            return JSON.parse(Base64.decode(data)) as IUser;
        }
        catch {
            UserService.deleteLocal();
            return undefined;
        }
    }

    static isTokenValid(user: IUser, reserveMs: number = 60_000): boolean {
        const exp = Number(user.token?.exp);
        return Number.isFinite(exp) && exp - Date.now() > reserveMs;
    }

    static restoreLocal() : IUser | undefined {
        const user = UserService.loadLocal();
        if (!user)
            return undefined;
        if (!UserService.isTokenValid(user)) {
            UserService.deleteLocal();
            return undefined;
        }
        return user;
    }

    static deleteLocal(): void {
       window.localStorage.removeItem(
        UserService.#userKey
       );
    }
}

// 1) local storage - постійне сховище: дані залишаються після закриття 
// браузера, доки їх не видалить код або користувач
// session storage - сховище до кінця сесії: дані живуть, доки відкрита вкладка
//                   (переживають перезавантаження сторінки), у кожної вкладки своє
//
// Обидва зберігають пари "ключ - значення" лише у вигляді рядків,
// тому об'єкти перетворюють через JSON.stringify / JSON.parse.
// Дані доступні будь-якому скрипту сторінки (ризик XSS),
// тому паролі там не зберігають.

// IndexedDB - браузерна база даних для великих обсягів і складних структур (асинхронна)
// Cache Storage - кеш запитів та відповідей (офлайн-режим, Service Worker)
// Cookies - невеликі дані, що автоматично надсилаються серверу