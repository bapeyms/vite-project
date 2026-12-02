// useParams() - це хук, що дає доступ до параметрів маршруту (змінних частин URL)
// У цьому випадку ми отримуємо значення параметра slug з URL і відображаємо його на сторінці.
import {useParams} from "react-router-dom";
import { useEffect, useState } from "react";

import type ISection from "../../entities/section/model/ISection";
import SectionApi from "../../entities/section/api/SectionApi";
import type IProduct from "../../entities/section/model/IProduct";

import './ui/Section.css';
import { ProductCard } from "./ui/ProductCard";

export default function Selection() {
    const {slug} = useParams();
    const [section, setSection] = useState<ISection>();
    const [isLoading, setIsLoading] = useState<boolean>(true);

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
        
    }, []);
    return <>
{isLoading ? <p>Loading...</p>
: !section ? <p>Section not found</p>
: <div className="selection-layout">
    <aside className="sidebar"></aside>

    <section className="selection-content">
        <h2 className="results-title">{section.title}</h2>
        <p className="results-subtitle">{section.description}</p>
        <div className="product-grid">
            {section.products?.map((product: IProduct) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    </section>
</div>}
</>;
}