import { createContext } from "react";
import type IAppContext from "../model/IAppContext";
import CartService from "../../../entities/cart/lib/CartService";

const AppContext = createContext<IAppContext>({
    user: undefined,
    setUser(_) {throw "setUser Not Implemented";},
    isBusy: false,
    setBusy(_) {throw "setBusy Not Implemented";},
    addToast(_) {throw "addToast Not Implemented";},
    activeCart: CartService.emptyCart,
    setActiveCart(_) {throw "setActiveCart Not Implemented";},
    cartService: new CartService(        
        CartService.emptyCart,
        () => { throw "cartService.setCart Not Implemented"; }
    ),
});

export default AppContext;