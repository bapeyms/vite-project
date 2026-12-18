import type IProduct from "../../model/IProduct";
import type IProductVersion from "../../model/IProductVersion";

export default class ProductService {
    static formatPrice(value: number): string {
        return value.toFixed(2) + " UAH";
    }

    static priceText(product: IProduct): string {
        const versions = product.versions ?? [];
        const prices = versions.length > 0
            ? versions.map(v => v.price)
            : product.price !== undefined ? [product.price] : [];

        if (prices.length === 0)
            return "";

        const min = Math.min(...prices);
        const max = Math.max(...prices);
        return min === max
            ? ProductService.formatPrice(min)
            : `${ProductService.formatPrice(min)} - ${ProductService.formatPrice(max)}`;
    }

    static defaultVersion(product: IProduct): IProductVersion | undefined {
        if (product.price === undefined)
            return undefined;
        return {
            id: product.id + "-default",
            titleAddon: "",
            price: product.price,
            stock: product.stock ?? 1,
            imageUrl: product.imageUrl
        };
    }
}