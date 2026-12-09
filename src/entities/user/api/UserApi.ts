import type IUser from "../model/IUser";

export default class UserApi {
    static authenticate(login: string, password: string):Promise<IUser | undefined> {
        return new Promise((resolve, reject) => {
            // за вимогами безпеки процедура автентифікації повинна бути 
            // достатньо тривалою щоб ускладнити повний перебір (brute force)
            // традиційно, тривалість автентифікаторів близько однієї секунди
            setTimeout(() => {
                if (login.length == 0 || password.length == 0) {
                    reject("Invalid Creadentials!");
                }
                else if (login == 'user' && password == 'Testtest1!') {
                    const now = new Date().getTime();
                        resolve({
                            id: 'user-1',
                            name: "Mock User",
                            email: "mock@ukr.net",
                            phone: "+380991234567",
                            imageUrl: "/mocks/profileImage.jpg",
                            gender: "w",
                            token: {
                                jti: "mock-token-1",
                                iat: now.toString(),
                                exp: (now + 1000 * 60 * 10).toString()
                            }
                        });
                }
                else {
                    resolve(undefined);
                }
            }, 1100);
        });
    }
}