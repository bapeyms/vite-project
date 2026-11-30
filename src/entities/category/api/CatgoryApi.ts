import type ICategory from "../model/ICategory";

export default class CategoryApi {
    static getAll(): Promise<ICategory[]> {
        return new Promise<ICategory[]>((resolve, reject) => {
            setTimeout(() => {resolve(categories)}, 600);
        });
    }
}

const categories: ICategory[] = [
    {
        title: "Explore electronics deals",
        items: [
            {
                imageUrl: "/mock/1-1.jpg",
                subTitle: "Desktops",
                href: ""
            },
            {
                imageUrl: "/mock/1-2.jpg",
                subTitle: "Laptops",
                href: ""
            },
            {
                imageUrl: "/mock/1-3.jpg",
                subTitle: "Hard Drives",
                href: ""
            },
            {
                imageUrl: "/mock/1-4.jpg",
                subTitle: "PC Accessories",
                href: ""
            }
        ]
    }
];