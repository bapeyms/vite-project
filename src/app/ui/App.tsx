import { useEffect, useState } from "react";

import type IUser from "../../entities/user/model/IUser";
import AppContext from "../../features/context/lib/AppContext";
import Router from "./Router";
import UserService from "../../entities/user/lib/UserService";

export default function App() {
  const [user, setUser] = useState<IUser | undefined>(() => UserService.restoreLocal());
  const [isBusy, setBusy] = useState<boolean>(false);
  
  // при запуску застосунку перевіряємо наявність збережених локальних даних та відновлюємо їх
  useEffect(() => {
    try {
      setUser(UserService.loadLocal());
    }
    catch {
      UserService.deleteLocal();
    }
  }, [])

  return <AppContext.Provider value={{user, setUser, isBusy, setBusy}}>
    <Router />
  </AppContext.Provider>;
}

/*
toast - повідомлення, що з'являється на певний час, після чого зникає автоматично
Історично розміщувалось внизу екрану і з'являлось, виїжджаючи з-поза його меж, за що
отримало назву тост - як з тостеру
Задача: реалізувати систему повідомлень, передбачити різний час демонстрації
а також чергу відображення за умови одночасного надходження декількох повідомлень
стилізацію в різному представленні (інформація, помилка, тощо)

модальні повідомлення (на заміну alert, confirm) - такі, що 
блокують роботу із застосунком до реакції користувача (поки не натисне кнопку тощо)
*/