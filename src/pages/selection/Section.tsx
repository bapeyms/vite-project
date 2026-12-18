import {Link, useParams} from "react-router-dom";
import { useEffect, useState, useRef, useCallback } from "react";

import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import type IProduct from "../../entities/section/model/IProduct";
import type ICategory from "../../entities/category/model/ICategory";
import type ICategoryItem from "../../entities/category/model/ICategoryItem";

import './ui/Section.css';
import { ProductCard } from "./ui/ProductCard";
import CategoryApi from "../../entities/category/api/CategoryApi";

export default function Selection() {
    // константа протягом одного рендеру, тобто від початку до кінця коду
    // після перезапуску компонента вона буде створена заново
    const {slug, page} = useParams();
    const [section, setSection] = useState<ISection>();
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [categories, setCategories] = useState<ICategory[]>([]);

    const gridRef = useRef<HTMLDivElement>(null);
    const [canLeft, setCanLeft] = useState(false);
    const [canRight, setCanRight] = useState(false);

    const updateArrows = useCallback(() => {
        const el = gridRef.current;
        if (!el)
            return;
        setCanLeft(el.scrollLeft > 0);
        setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    }, []);

    const scrollByPage = (dir: 1 | -1) => {
        const el = gridRef.current;
        if (!el)
            return;
        el.scrollBy({left: dir * el.clientWidth * 0.8, behavior: "smooth"});
    };

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);
    }, []);

    useEffect(() => {
        if (slug) {
            setIsLoading(true);
            SectionApi
            .getBySlug(slug, Number(page || 1))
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
    }, [slug, page]);

    useEffect(() => {
        updateArrows();
        window.addEventListener("resize", updateArrows);
        return () => window.removeEventListener("resize", updateArrows);
    }, [categories, isLoading, section, updateArrows]);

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
                
                <div className="other-sections__wrap">
                    {canLeft && (
                        <button
                        type="button"
                        className="other-sections__arrow other-sections__arrow-left"
                        onClick={() => scrollByPage(-1)}
                        aria-label="Scroll left">‹</button>
                    )}

                    <div className="other-sections__grid"
                    ref={gridRef} onScroll={updateArrows}>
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

                {canRight && (
                    <button
                    type="button"
                    className="other-sections__arrow other-sections__arrow--right"
                    onClick={() => scrollByPage(1)}
                    aria-label="Scroll right"
                    >›</button>
                )}
                </div>
            </div>

            <div className="product-grid">
                {section.products?.map((product: IProduct) => (
                    <ProductCard key={product.id} product={product} />
                    ))}
            </div>
            
            {section.pagination && section.pagination.totalPages > 1 && (
                <nav className="products-paginator" aria-label="Pagination">
                    {section.pagination.page > 1
                    ? <Link className="paginator-link paginator-arrow"
                    to={`/section/${slug}/${section.pagination.page - 1}`}
                    aria-label="Previous page">‹</Link>
                    : <span className="paginator-link paginator-arrow paginator-disabled">‹</span>}
                    
                    {Array.from({ length: section.pagination.totalPages }, (_, i) => i + 1).map(n =>
                    <Link key={n}
                    className={"paginator-link" + (n === section.pagination!.page ? " paginator-active" : "")}
                    aria-current={n === section.pagination!.page ? "page" : undefined}
                    to={`/section/${slug}/${n}`}>{n}</Link>
                )}
                
                {section.pagination.page < section.pagination.totalPages
                ? <Link className="paginator-link paginator-arrow"
                to={`/section/${slug}/${section.pagination.page + 1}`}
                aria-label="Next page">›</Link>
                : <span className="paginator-link paginator-arrow paginator-disabled">›</span>}
            </nav>
        )}
        </section>
    </div>}
    </>;
}