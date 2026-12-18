// 1) контекст - це оточення (навколо чогось), носій/провайдер даних
// це утворення певного реакт вузла, який довзоляє впровадити дані при своєму створенні
// та вилучити ці дані у довільному дочірньому елементі

// 2) оскільки TS типізовний, дані, що вносяться до контексту також мають бути типізованими
// для цього ми описуваємо інтерфейс

import type CartService from "../../../entities/cart/lib/CartService";
import type ICart from "../../../entities/cart/model/ICart";
import type IUser from "../../../entities/user/model/IUser";
import type IToast from "../../toast/model/IToast";

export default interface IAppContext {
    user?: IUser,
    setUser(_ : IUser | undefined) : void,
    isBusy: boolean,
    setBusy(_ : boolean) : void,
    addToast(_ : IToast): void,
    activeCart: ICart, 
    setActiveCart(_ : ICart): void,
    cartService: CartService
}