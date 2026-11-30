import type ICategory from "../model/ICategory";

export default class CategoryApi {
    static getAll(): Promise<ICategory[]> {
        return new Promise<ICategory[]>((resolve, reject) => {
            setTimeout(() => {}, 600);
        });
    }
}

const categories: ICategory[] = [
    {
        title: "Explore electronics deals",
        items: [
            
        ]
    }
];