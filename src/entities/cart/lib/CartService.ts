import type ICart from "../model/ICart";

export default class CartService {

    static readonly DISCOUNT_QTY = 3;
    static readonly DISCOUNT_RATE = 0.1;
    static readonly DISCOUNT_EVERY = 3;

    static calcPrices1(cart:ICart) {
        const items = cart.items.map(ci => {
            const base = ci.productVersion.price * ci.quantity;
            const price = ci.quantity >= CartService.DISCOUNT_QTY
            ? base * (1 - CartService.DISCOUNT_RATE)
            : base;
            return {...ci, price};
        });

        return {
            ...cart,
            items,
            price: items.reduce((sum, ci) => sum + ci.price, 0)
        };
    }

    static calcPrices2(cart: ICart): ICart {
    const items = cart.items.map(ci => {
        const unit = ci.productVersion.price;
        const discounted = Math.floor(ci.quantity / CartService.DISCOUNT_EVERY);

        const price = (ci.quantity - discounted) * unit
            + discounted * unit * (1 - CartService.DISCOUNT_RATE);

        return { ...ci, price };
    });

    return {
        ...cart,
        items,
        price: items.reduce((sum, ci) => sum + ci.price, 0)
    };
}
    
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