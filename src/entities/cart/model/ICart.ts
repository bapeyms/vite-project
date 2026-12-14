import type ICartItem from "./ICartItem";

export default interface ICart {
    id: string,
    openedAt: string,
    closedAt: string | null,
    closedStatus: string | null,
    price: number,
    items: ICartItem[]
}