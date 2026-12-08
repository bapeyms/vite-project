// сервіс - це набір методів для спрощення та централізації роботи

import Base64 from "../../../shared/base64/Base64";
import type IUser from "../model/IUser";

export default class UserSevrice {
    static #userKey: string = "user-241";

    static saveLocal (user: IUser): void {
        window.localStorage.setItem(
            UserSevrice.#userKey,
            Base64.encode(JSON.stringify(user))
        );
    }

    static loadLocal (): IUser | undefined {
        let user = window.localStorage.getItem(
            UserSevrice.#userKey
        );
        if (user == null)
            return undefined
        return JSON.parse(Base64.decode(user));
    }

    static deleteLocal(): void {
       window.localStorage.removeItem(
        UserSevrice.#userKey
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