import {useEffect, useState} from "react";
import type ICategory from "../../entities/category/model/ICategory";
import { Link } from "react-router-dom";
import CategoryApi from "../../entities/category/api/CategoryApi";
import './ui/Home.css';

export default function Home() {
    const [categories, setCategories] = useState<ICategory[]>([]);

    useEffect(() => {
        CategoryApi.getAll().then(setCategories);
    }, []);

    return <>
    <h1 className="page-title">Home page</h1>
    <div className="category-container">
        {categories.map((ctg) => (
            <div key={ctg.title} className="category-block">
                <h2>{ctg.title}</h2>
                <div className="category-grid">
                    {ctg.items.map((item) => (
                        <div key={item.subTitle} className="category-item">
                            <Link to={`/section/${item.href}`}>
                                <img src={item.imageUrl} alt={item.subTitle} />
                                <span>{item.subTitle}</span>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        ))}
    </div>
    </>
}