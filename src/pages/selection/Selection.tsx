import {Link, useParams} from "react-router-dom";
import { useEffect, useState } from "react";

import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import type IProduct from "../../entities/section/model/IProduct";
import type ICategory from "../../entities/category/model/ICategory";
import type ICategoryItem from "../../entities/category/model/ICategoryItem";

import './ui/Selection.css';
import { ProductCard } from "./ui/ProductCard";
import CategoryApi from "../../entities/category/api/CategoryApi";

export default function Selection() {
    // константа протягом одного рендеру, тобто від початку до кінця коду
    // після перезапуску компонента вона буде створена заново
    const {slug} = useParams();
    const [section, setSection] = useState<ISection>();
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [categories, setCategories] = useState<ICategory[]>([]);

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);
    }, []);

    useEffect(() => {
        if (slug) {
            setIsLoading(true);
            SectionApi
            .getBySlug(slug)
            .then(setSection)
            .catch(_ => {
                setSection(undefined);
            })
            .finally(() => setIsLoading(false));
        }
        else {
            setSection(undefined);
            setIsLoading(false);
        }
    }, [slug]);

    // ефекти без параметрів виконуються один раз після першого рендеру,
    // а ефекти з параметрами виконуються щоразу, коли змінюється значення цих параметрів. 
    // У нашому випадку ми хочемо отримати дані про категорії лише один раз при завантаженні компонента, 
    // тому ми передаємо порожній масив залежностей. 
    // А для отримання даних про секцію ми передаємо slug як залежність, щоб ефект виконувався щоразу, коли змінюється slug.

    return <>
    {isLoading ? <p>Loading...</p>
    : !section ? <p>Section not found</p>
    : <div className="selection-layout">
        <aside className="sidebar">
            <h2 className="results-title">{section.title}</h2>
            <p className="results-subtitle">{section.description}</p>
        </aside>
        
        <section className="selection-content">
            <div className="other-sections">
                <h2 className="other-sections__title">Other sections</h2>
                <div className="other-sections__grid">
                    {categories
                    .reduce((acc: ICategoryItem[], ctg) => [...acc, ...ctg.items], [])
                    .filter(item => item.href !== slug)
                    .map(item => (<Link key={item.href} className="other-sections__item" to={`/section/${item.href}`}>
                        <div className="other-sections__img">
                            <img src={item.imageUrl} alt={item.subTitle} loading="lazy" />
                        </div>
                        <span className="other-sections__name">{item.subTitle}</span>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="product-grid">
                {section.products?.map((product: IProduct) => (
                    <ProductCard key={product.id} product={product} />
                    ))}
            </div>
        </section>
    </div>}
    </>;
}