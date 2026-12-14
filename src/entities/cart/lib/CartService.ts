import type ICart from "../model/ICart";

export default class CartService {
    
    static get emptyCart():ICart {
        return {
            id: "0",
            closedAt: null,
            openedAt: "",
            closedStatus: null,
            items: [],
            price: 0
        }
    }
}