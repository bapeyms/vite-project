import Base64 from "../../../shared/base64/Base64";
import type ICart from "../model/ICart";
import type ICartItem from "../model/ICartItem";

export default class CartService { 
    private cart: ICart;
    private setCart: React.Dispatch<React.SetStateAction<ICart>>;

    constructor(cart: ICart, setCart: React.Dispatch<React.SetStateAction<ICart>>) {
        this.cart = cart;
        this.setCart = setCart;
    }

    static readonly DISCOUNT_QTY = 3;
    static readonly DISCOUNT_RATE = 0.1;
    static readonly DISCOUNT_EVERY = 3;

    static #cartKey:string = "cart-241";
    
    static saveLocal(cart:ICart):void {
        window.localStorage.setItem(
            CartService.#cartKey,
            Base64.encode( JSON.stringify(cart) )
        );
    }

    static loadLocal():ICart|undefined {
        let cart = window.localStorage.getItem(
            CartService.#cartKey
        );
        if(cart == null) return undefined;
        return JSON.parse( Base64.decode(cart) );
    }
    
    static deleteLocal():void {
        window.localStorage.removeItem(
            CartService.#cartKey
        );
    }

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

    addItem(item: ICartItem): void {
        this.update(items => [...items, item]);
    }

    changeQuantity(itemId: string, delta: number): void {
        this.update(items => items.map(i => {
            if (i.id !== itemId) return i;
            const quantity = i.quantity + delta;
            const valid = quantity >= 1 && quantity <= i.productVersion.stock;
            return valid ? { ...i, quantity } : i;
        }));
    }

    removeItem(itemId: string): void {
        this.update(items => items.filter(i => i.id !== itemId));
    }

    clear(): void {
        CartService.deleteLocal();
        this.setCart(CartService.emptyCart);
    }

    private update(change: (items: ICartItem[]) => ICartItem[]): void {
        this.setCart(prev => CartService.calcPrices2({ ...prev, items: change(prev.items) }));
    }
}