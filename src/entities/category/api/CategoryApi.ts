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
        id: "1",
        title: "Explore electronics deals",
        items: [
            {
                id: "desktops",
                imageUrl: "/mocks/1-1.jpg",
                subTitle: "Desktops",
                href: "desktops"
            },
            {
                id: "laptops",
                imageUrl: "/mocks/1-2.jpg",
                subTitle: "Laptops",
                href: "laptops"
            },
            {
                id: "hard-drives",
                imageUrl: "/mocks/1-3.jpg",
                subTitle: "Hard Drives",
                href: "hard-drives"
            },
            {
                id: "pc-accessories",
                imageUrl: "/mocks/1-4.jpg",
                subTitle: "PC Accessories",
                href: "pc-accessories"
            }
        ]
    },
    {
        id: "2",
        title: "15% off secelt designer brands",
        items: [
            {
                id: "chanel",
                imageUrl: "/mocks/2-1.jpg",
                subTitle: "Chanel",
                href: "chanel"
            },
            {
                id: "louis-vuitton",
                imageUrl: "/mocks/2-2.jpg",
                subTitle: "Louis Vuitton",
                href: "louis-vuitton"
            },
            {
                id: "dior",
                imageUrl: "/mocks/2-3.jpg",
                subTitle: "Dior",
                href: "dior"
            },
            {
                id: "fendi",
                imageUrl: "/mocks/2-4.jpg",
                subTitle: "Fendi",
                href: "fendi"
            }
        ]
    }
];