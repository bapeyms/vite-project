import { useNavigate, useParams } from 'react-router-dom';
import './ui/Product.css';
import { useContext, useEffect, useState } from 'react';
import type IProduct from '../../entities/section/model/IProduct';
import type IProductVersion from '../../entities/section/model/IProductVersion';
import ProductApi from '../../entities/product/api/ProductApi';
import AppContext from '../../features/context/lib/AppContext';
import { ButtonTypes, SiteButtons } from '../../features/site_buttons/ui/SiteButtons';
import { Stars } from '../selection/ui/Stars';
import { formatCount } from '../../shared/lib/formatCount';

export default function Product() {
    const navigate = useNavigate();

    const {slug} = useParams();
    const [product, setProduct] = useState<IProduct | undefined>();
    const {isBusy, setBusy, activeCart, cartService, addToast} = useContext(AppContext);
    const [selectedId, setSelectedId] = useState<string | undefined>();

    useEffect(() => {
        if (!slug)
            return;
        setBusy(true);
        ProductApi.getBySlugOrId(slug)
            .then(p => {
                setProduct(p);
                setSelectedId(p?.versions[0]?.id);
            })
            .catch(() => setProduct(undefined))
            .finally(() => setBusy(false));
    }, [slug]);

    const onBuyClick = (pv: IProductVersion) => {
        if (!product)
            return;

        if (activeCart.items.some(i => i.productVersion.id === pv.id)) {
            navigate("/cart");
            return;
        }

        cartService.addItem({
            id: crypto.randomUUID(),
            productVersion: { ...pv, product },
            quantity: 1,
            price: pv.price
        });
        addToast({ title: "Cart", message: product.title + pv.titleAddon + " added to cart", type: "info" });
    };

    const current = product?.versions.find(v => v.id === selectedId);

    return <>
    {isBusy ? <b>Loading...</b>
    : !product ? <i>Product not found</i>
    : <div className='product-page-container'>
        <div className='product-page-left'>
            <div className='product-gallery'>
                {product.banner && <span className='product-page-banner'>{product.banner.trim()}</span>}
                <img src={`/mocks${current?.imageUrl ?? product.imageUrl}`} alt={product.title} />
            </div>
        </div>
        
        <div className='product-page-right'>
            <h1>{product.title}</h1>
            {product.rating !== undefined && <div className='product-page-rating'>
                {product.rating !== undefined && <div className='product-page-rating'>
                    <span className='product-page-rating-value'>{product.rating}</span>
                    <Stars rating={product.rating} />
                    {product.ratingCnt !== undefined &&
                    <span className='product-page-rating-count'>({formatCount(product.ratingCnt)})</span>}
                </div>}
            </div>}
            
            <p className='product-page-description'>{product.description}</p>
            
            <h2 className='pv-title'>Choose option</h2>
            <div className='pv-container'>
                {product.versions.map(pv => {
                    const inCart = activeCart.items.some(i => i.productVersion.id === pv.id);
                    const isSelected = pv.id === selectedId;
                    
                    return <div className={'pv-card'
                        + (inCart ? ' pv-card-in-cart' : '')
                        + (isSelected ? ' pv-card-selected' : '')}
                        key={pv.id}
                        onClick={() => setSelectedId(pv.id)}>
                            <div className='pv-card-image'>
                                <img src={`/mocks${pv.imageUrl ?? product.imageUrl}`} alt={pv.titleAddon} />
                            </div>
                            
                            <div className='pv-card-name'>
                                {pv.color && <span className='pv-color' style={{ backgroundColor: pv.color }} />}
                                {pv.titleAddon.replace(/^[,\s]+/, "")}
                            </div>
                            
                            <div className='pv-card-price'>{pv.price.toFixed(2)} USD</div>
                            <SiteButtons
                                title={inCart ? "To Cart" : "Buy"}
                                buttonType={inCart ? ButtonTypes.secondary : ButtonTypes.primary}
                                action={() => onBuyClick(pv)} />
                    </div>;
                 })}
            </div>
        </div>
    </div>}
    </>;
}