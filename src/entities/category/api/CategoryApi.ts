import type ICategory from "../model/ICategory";

export default class CategoryApi {
    static #cache: ICategory[] | null = null;

    static getAll(): Promise<ICategory[]> {
        return new Promise<ICategory[]>((resolve) => {
            if (CategoryApi.#cache !== null) {
                resolve(CategoryApi.#cache);
                return;
            }
            setTimeout(() => {
                CategoryApi.#cache = Array.isArray(categories) ? categories : [];
                resolve(CategoryApi.#cache);
            }, 600)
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
        title: "15% off select designer brands",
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
    },
    {
        id: "3",
        title: "Discover luxury brands",
        items: [
            {
                id: "moon-boot",
                imageUrl: "/mocks/3-1.jpg",
                subTitle: "Moon Boot",
                href: "moon-boot"
            },
            {
                id: "perfect-moment",
                imageUrl: "/mocks/3-2.jpg",
                subTitle: "Perfect Moment",
                href: "perfect-moment"
            },
            {
                id: "altuzarra",
                imageUrl: "/mocks/3-3.jpg",
                subTitle: "Altuzarra",
                href: "altuzarra"
            },
            {
                id: "dr-barbara-sturm",
                imageUrl: "/mocks/3-4.jpg",
                subTitle: "Dr. Barbara Sturm",
                href: "dr-barbara-sturm"
            }
        ]
    },
    {
        id: "4",
        title: "Build your beauty routine",
        items: [
            {
                id: "skin-care",
                imageUrl: "/mocks/4-1.jpg",
                subTitle: "Skin Care",
                href: "skin-care"
            },
            {
                id: "hair-care",
                imageUrl: "/mocks/4-2.jpg",
                subTitle: "Hair Care",
                href: "hair-care"
            },
            {
                id: "makeup",
                imageUrl: "/mocks/4-3.jpg",
                subTitle: "Makeup",
                href: "makeup"
            },
            {
                id: "fragrance",
                imageUrl: "/mocks/4-4.jpg",
                subTitle: "Fragrance",
                href: "fragrance"
            }
        ]
    },
    {
        id: "5",
        title: "Up to 50% off boots",
        items: [
            {
                id: "women-boots",
                imageUrl: "/mocks/5-1.jpg",
                subTitle: "Women Boots",
                href: "women-boots"
            },
            {
                id: "men-boots",
                imageUrl: "/mocks/5-2.jpg",
                subTitle: "Men Boots",
                href: "men-boots"
            },
            {
                id: "girls-boots",
                imageUrl: "/mocks/5-3.jpg",
                subTitle: "Girls Boots",
                href: "girls-boots"
            },
            {
                id: "boys-boots",
                imageUrl: "/mocks/5-4.jpg",
                subTitle: "Boys Boots",
                href: "boys-boots"
            }
        ]
    },
    {
        id: "6",
        title: "Up to 50% off accessories",
        items: [
            {
                id: "jewelry",
                imageUrl: "/mocks/6-1.jpg",
                subTitle: "Jewelry",
                href: "jewelry"
            },
            {
                id: "handbags",
                imageUrl: "/mocks/6-2.jpg",
                subTitle: "Handbags",
                href: "handbags"
            },
            {
                id: "footwear",
                imageUrl: "/mocks/6-3.jpg",
                subTitle: "Footwear",
                href: "footwear"
            },
            {
                id: "beauty",
                imageUrl: "/mocks/6-4.jpg",
                subTitle: "Beauty",
                href: "beauty"
            }
        ]
    }
];