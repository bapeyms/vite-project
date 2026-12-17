import { useEffect, useState } from "react";

import type IUser from "../../entities/user/model/IUser";
import AppContext from "../../features/context/lib/AppContext";
import Router from "./Router";
import UserService from "../../entities/user/lib/UserService";
import type IToast from "../../features/toast/model/IToast";
import type ICart from "../../entities/cart/model/ICart";
import CartService from "../../entities/cart/lib/CartService";

export default function App() {
  const [user, setUser] = useState<IUser | undefined>(() => UserService.restoreLocal());
  const [isBusy, setBusy] = useState<boolean>(false);
  const [cart, setCart] = useState<ICart>(CartService.emptyCart);
  const [toastQueue, setToastQueue] = useState<IToast[]>([]);
  const addToast = (toast: IToast): void => {
    const item: IToast = { ...toast, id: toast.id ?? crypto.randomUUID() };

    setToastQueue(prev => {
        if (!item.isUrgent)
            return [...prev, item];
        const lastUrgent = prev.map(t => t.isUrgent).lastIndexOf(true);
        return [...prev.slice(0, lastUrgent + 1), item, ...prev.slice(lastUrgent + 1)];
    });
};
  
  // при запуску застосунку перевіряємо наявність збережених локальних даних та відновлюємо їх
  useEffect(() => {
    try { setUser(UserService.loadLocal()); }
    catch { UserService.deleteLocal(); }

    try { setCart(CartService.loadLocal() || CartService.emptyCart); }
    catch { CartService.deleteLocal(); }

    // повернення хуку - дія яка буде виконана при його завершенні
    // для стартового хуку - це дія на завершення застосунку
    return () => {
      // alert("Exit and save " + JSON.stringify( cart ));
      // CartSerice.saveLocal(cart);
    };
  }, [])

  useEffect(() => {
    CartService.saveLocal(cart);
  }, [cart]);

  return <AppContext.Provider value={{addToast, user, setUser, isBusy, setBusy, activeCart: cart, setActiveCart: setCart}}>
    <Router toastQueue={toastQueue} setToastQueue={setToastQueue}/>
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