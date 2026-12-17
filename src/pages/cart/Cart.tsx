import { useContext } from 'react'
import './ui/Cart.css'
import AppContext from '../../features/context/lib/AppContext'
import type ICartItem from '../../entities/cart/model/ICartItem';
import CartService from '../../entities/cart/lib/CartService';
import { ButtonTypes, SiteButtons } from '../../features/site_buttons/ui/SiteButtons';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
    const {activeCart, setActiveCart} = useContext(AppContext);
    const navigate = useNavigate();
    // предикат повертає або тру або фолс
    const decClick = (ci:ICartItem) => {
        if(ci.quantity <= 1)
            return;
        const items = activeCart.items.map(item => 
            item.id === ci.id
            ? {...item, quantity: item.quantity - 1}
            : item
        );
        setActiveCart(CartService.calcPrices2({...activeCart, items}));

    };
    const incClick = (ci:ICartItem) => {
        if(ci.quantity >= ci.productVersion.stock)
            return;
        const items = activeCart.items.map(item => 
            item.id === ci.id
            ? {...item, quantity: item.quantity + 1}
            : item
        );
        setActiveCart(CartService.calcPrices2({...activeCart, items}));
    };
    const totalQty = activeCart.items.reduce((sum, i) => sum + i.quantity, 0);
    
    const delClick = (ci: ICartItem) => {
        if (confirm("Are you sure that you want to delete this item?")) {
            const items = activeCart.items.filter(item => item.id !== ci.id);
            setActiveCart(CartService.calcPrices2({ ...activeCart, items }));
        }
    };

    const DELIVERY_FREE_FROM = 1000;
    const DELIVERY_PRICE = 70;
    
    const fullPrice = activeCart.items.reduce((sum, i) => sum + i.productVersion.price * i.quantity, 0);
    const discount = fullPrice - activeCart.price;
    const delivery = activeCart.price >= DELIVERY_FREE_FROM || activeCart.items.length === 0 ? 0 : DELIVERY_PRICE;
    const toPay = activeCart.price + delivery;

    const checkoutClick = () => {
        alert("Ваше замовлення оформлене");
        setActiveCart(CartService.emptyCart);
    };

    return <>
    <h1>My Cart</h1>
    {activeCart.items.length === 0
    ? <div className='cart-empty'>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <SiteButtons
            title="Go To Catalog"
            buttonType={ButtonTypes.primary}
            action={() => navigate("/")} />
    </div>
    : <div className='cart-page-container'>
        
        <div className='cart-content'>
            <div className='cart-content-title'>
                <div className='cart-col-1'>Product</div>
                <div className='cart-col-2'>Details</div>
                <div className='cart-col-3'>Price, UAH</div>
                <div className='cart-col-4'>Quantity</div>
                <div className='cart-col-5'>Total, UAH</div>
                <div className='cart-col-6'></div>
            </div>
            
            {activeCart.items.map(ci => {
                const v = ci.productVersion;
                const image = v.imageUrl ?? v.product?.imageUrl;
                const full = v.price * ci.quantity;
                const saved = Math.round((full - ci.price) * 100) / 100;
                
                return <div key={ci.id} className='cart-item-row'>
                    <div className='cart-col-1'>
                        {image && <img src={`/mocks${image}`} alt={v.product?.title} />}
                    </div>
                    <div className='cart-col-2'>
                        <h3>{v.product?.title}{v.titleAddon}</h3>
                        <p>{v.product?.description}</p>
                    </div>
                    <div className='cart-col-3' data-label="Price">
                        {v.price.toFixed(2)}
                    </div>
                    <div className='cart-col-4' data-label="Quantity">
                        <div onClick={() => decClick(ci)} className={'quantity-button quantity-button' + (ci.quantity <= 1 ? 'disabled' : 'enabled')}>-</div>
                        <div className='quantity'>{ci.quantity}</div>
                        <div onClick={() => incClick(ci)} className={'quantity-button quantity-button' + (ci.quantity >= ci.productVersion.stock ? 'disabled' : 'enabled')}>+</div>
                    </div>
                    <div className='cart-col-5' data-label="Total">
                        {saved > 0 && <>
                        <span className="cart-old-price">{full.toFixed(2)}</span>
                        </>}
                        <span className="cart-total">{ci.price.toFixed(2)}</span>
                    </div>
                    <div className='cart-col-6'>
                        <span 
                            className="material-symbols-outlined"
                            title="Remove from cart"
                            onClick={() => delClick(ci)}>
                                delete
                        </span>
                    </div>
                </div>;
            })}
        </div>

        <div className='cart-summary'>
            <h2>Your order</h2>
            <div className='summary-row'>
                <span>Items</span>
                <span>{totalQty}</span>
            </div>
            <div className='summary-row'>
                <span>Full price</span>
                <span>{fullPrice.toFixed(2)} UAH</span>
            </div>
            <div className='summary-row summary-discount'>
                <span>Discount</span>
                <span>{discount > 0 ? "-" : ""}{discount.toFixed(2)} UAH</span>
            </div>
            <div className='summary-row'>
                <span>Subtotal</span>
                <span>{activeCart.price.toFixed(2)} UAH</span>
            </div>
            <div className='summary-row'>
                <span>Delivery</span>
                <span>{delivery === 0 ? "Free" : delivery.toFixed(2) + " UAH"}</span>
            </div>

            <div className='summary-row summary-total'>
                <span>To pay</span>
                <span>{toPay.toFixed(2)} UAH</span>
            </div>
            
            <SiteButtons title="Checkout" 
            buttonType={ButtonTypes.primary}
            action={checkoutClick} />
        </div>
        </div>}
    </>
}

/*
Кошик споживача взаємодія користувача та товарів
Традиційно є два режими роботи з кошиком:
- авторизований з вазємодією з АПІ
- неавторизований зі збереженням локально

User <>--> Cart <>--> CartItem ---> ProductVersion
зв'язки:
- одне до одного
- один до багатьох

асоціація - немає жорсткої залежності
композиція - 

Cart {              | CartItem {
                    |   id
    id              |   CardId
    userId          |   ProductVersionId
    openedAt        |   quantity
    clodedAt        |   price
    closeStatus       }
    price

}                       

*/