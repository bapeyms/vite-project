import type IProduct from "../../../entities/section/model/IProduct";
import {useContext, useState} from "react";
import { Stars } from "./Stars";
import { formatCount } from "../../../shared/lib/formatCount";
import { formatSales } from "../../../shared/lib/formatSales";

import './ProductCard.css'
import { ButtonTypes, SiteButtons } from "../../../features/site_buttons/ui/SiteButtons";
import AppContext from "../../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";
import ProductService from "../../../entities/section/product_card/lib/ProductCardService";

const MAX_COLORS = 6;

export function ProductCard({ product }: { product: IProduct }) {
    const {addToast, activeCart, cartService} = useContext(AppContext);
    const navigate = useNavigate();

    const versions = product.versions ?? [];
    const visible = versions.slice(0, MAX_COLORS);
    const hiddenCnt = versions.length - visible.length;
    const hasColors = versions.some(v => v.color);
    const salesText = product.salesCnt !== undefined ? formatSales(product.salesCnt) : "";

    const [selectedId, setSelectedId] = useState(versions[0]?.id);
    const [isPicked, setIsPicked] = useState(false);
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const shown = versions.find(v => v.id === (hoveredId ?? selectedId));
    const selectedVersion = versions.length === 0
        ? ProductService.defaultVersion(product)
        : versions.find(v => v.id === selectedId);

   const isInCart = !!selectedVersion
    && activeCart.items.some(i => i.productVersion.id === selectedVersion.id);
    
    const pricedVersion = (hoveredId || isPicked) ? shown : undefined;
    const displayPrice = pricedVersion 
    ? ProductService.formatPrice(pricedVersion.price) 
    : ProductService.priceText(product);

    const toCartClick = () => {
        if (isInCart) {
            navigate("/cart");
            return;
        }
        if (!selectedVersion)
            return;
        cartService.addItem({
            id: crypto.randomUUID(),
            productVersion: { ...selectedVersion, product },
            quantity: 1,
            price: selectedVersion.price
        });
        addToast({ title: "Cart", message: product.title + (selectedVersion.titleAddon ?? "") + " added to cart", type: "info" });
    };

    const openProduct = () => 
        navigate("/product/" + product.id);

    return (
        <div className="product-card">
            <div className="product-banner-slot">
                {product.banner && <span className="product-banner">{product.banner}</span>}
            </div>
            <div className="product-image" onClick={openProduct}>
                <img src={`/mocks${product.imageUrl}`} alt={product.title} />
            </div>
            
            {hasColors ? (
                <div className="product-colors" onMouseLeave={() => setHoveredId(null)}>
                    {visible.map(v => (
                        <button
                        key={v.id}
                        type="button"
                        className={"colors" + (v.id === selectedId ? " selected" : "")}
                        style={{ "--swatch-color": v.color } as React.CSSProperties}
                        title={v.titleAddon}
                        aria-label={v.titleAddon}
                        aria-pressed={v.id === selectedId}
                        onMouseEnter={() => setHoveredId(v.id)}
                        onFocus={() => setHoveredId(v.id)}
                        onBlur={() => setHoveredId(null)}
                        onClick={() => {setSelectedId(v.id);  setIsPicked(true);}}
                        />
                        ))}
                    {hiddenCnt > 0 && <span className="colors-more">+{hiddenCnt}</span>}
                </div>) : versions.length > 1 ? (
                    <div className="product-colors">
                        <span className="product-options">{versions.length} options</span>
                    </div>) : (
                        <div className="product-colors" />
                    )
                }

            <div className="product-info">
                <h2>{product.title}{shown?.titleAddon}</h2>
                <p>{product.description}</p>
                {displayPrice && <div className="product-price">{displayPrice}</div>}
            </div>
            
            <div className="product-meta">
                {product.rating !== undefined && (
                    <div className="product-rating">
                        <span className="product-rating__value">{product.rating}</span>
                        <Stars rating={product.rating}/>
                        {product.ratingCnt !== undefined && (
                            <span className="product-rating__count">
                                ({formatCount(product.ratingCnt)})
                                </span>
                            )}
                    </div>
                )}
                {salesText && <p className="product-sales">{salesText}</p>}
            </div>
            <div className="product-actions">
                {!selectedVersion
                ? <SiteButtons title="Unavailable" buttonType={ButtonTypes.disabled} />
                : isInCart
                ? <SiteButtons title="To Cart" buttonType={ButtonTypes.secondary} action={() => navigate("/cart")} />
                : <SiteButtons title="Buy" buttonType={ButtonTypes.primary} action={toCartClick} />}
            </div>
        </div>
    );
}