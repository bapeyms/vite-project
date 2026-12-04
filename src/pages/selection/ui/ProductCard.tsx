import type IProduct from "../../../entities/section/model/IProduct";
import {useState} from "react";

const MAX_COLORS = 6;

export function ProductCard({ product }: { product: IProduct }) {
    const versions = product.versions ?? [];
    const [selectedId, setSelectedId] = useState(versions[0]?.id);
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    // Визначаємо, яка версія продукту повинна бути відображена на основі станів selectedId та hoveredId
    const shown = versions.find(v => v.id === (hoveredId ?? selectedId));

    // Відображаємо лише перші MAX_COLORS версій продукту, а решту ховаємо
    const visible = versions.slice(0, MAX_COLORS);
    const hiddenCnt = versions.length - visible.length;

    const variants = product.versions ?? [];
    const hasColors = variants.some(v => v.colorHex || v.color);

    return (
        <div className="product-card">
            <div className="product-banner-slot">
                {product.banner && <span className="product-banner">{product.banner}</span>}
            </div>
            <div className="product-image">
                <img src={`/mocks${product.imageUrl}`} alt={product.title} />
            </div>
            
            {hasColors ? (
                <div className="product-colors" onMouseLeave={() => setHoveredId(null)}>
                    {visible.map(v => (
                        <button
                        key={v.id}
                        type="button"
                        className={"colors" + (v.id === selectedId ? " selected" : "")}
                        style={{ "--swatch-color": v.colorHex ?? v.color } as React.CSSProperties}
                        title={v.color}
                        aria-label={v.color}
                        aria-pressed={v.id === selectedId}
                        onMouseEnter={() => setHoveredId(v.id)}
                        onFocus={() => setHoveredId(v.id)}
                        onBlur={() => setHoveredId(null)}
                        onClick={() => setSelectedId(v.id)}
                        />
                        ))}
                    {hiddenCnt > 0 && <span className="colors-more">+{hiddenCnt}</span>}
                </div>) : variants.length > 1 ? (
                    <div className="product-colors">
                        <span className="product-options">{variants.length} options</span>
                    </div>) : (
                        <div className="product-colors" />
                    )
                }

            <div className="product-info">
                <h2>{product.title}{shown?.titleAddon}</h2>
                <p>{product.description}</p>
            </div>
            <div className="product-meta">
                <p>{product.rating} stars ({product.ratingCnt} reviews)</p>
                <p className="product-sales">{product.salesCnt}</p>
            </div>
        </div>
    );
}