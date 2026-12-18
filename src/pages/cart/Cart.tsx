import { useContext } from 'react'
import './ui/Cart.css'
import AppContext from '../../features/context/lib/AppContext'
import type ICartItem from '../../entities/cart/model/ICartItem';
import { ButtonTypes, SiteButtons } from '../../features/site_buttons/ui/SiteButtons';
import { useNavigate } from 'react-router-dom';
import CartService from '../../entities/cart/lib/CartService';

// предикат повертає або тру або фолс
export default function Cart() {
    const navigate = useNavigate();

    const {activeCart, cartService} = useContext(AppContext);
    
    const totalQty = activeCart.items.reduce((sum, i) => sum + i.quantity, 0);
    const fullPrice = activeCart.items.reduce((sum, i) => sum + i.productVersion.price * i.quantity, 0);
    const discount = fullPrice - activeCart.price;

    const deliveryFee = CartService.deliveryFee(totalQty);
    const isFreeDelivery = activeCart.price >= CartService.FREE_DELIVERY_FROM;
    const delivery = isFreeDelivery ? 0 : deliveryFee;
    const toPay = activeCart.price + delivery;

    const leftToFree = Math.max(0, CartService.FREE_DELIVERY_FROM - activeCart.price);
    const freeProgress = Math.min(100, (activeCart.price / CartService.FREE_DELIVERY_FROM) * 100);
    
    const decClick = (ci: ICartItem) => cartService.changeQuantity(ci.id, -1);
    const incClick = (ci: ICartItem) => cartService.changeQuantity(ci.id, 1);
    const delClick = (ci: ICartItem) => {
        if (confirm("Are you sure that you want to delete this item?")) {
            cartService.removeItem(ci.id);
        }
    };
    const checkoutClick = () => {
        alert("Your order is checkouted");
        cartService.clear();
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
                <div className='cart-col-3'>Price, USD</div>
                <div className='cart-col-4'>Quantity</div>
                <div className='cart-col-5'>Total, USD</div>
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
                        <div onClick={() => decClick(ci)} 
                        className={'quantity-button ' + (ci.quantity <= 1 ? 'disabled' : 'enabled')}>-</div>
                        <div className='quantity'>{ci.quantity}</div>
                        <div onClick={() => incClick(ci)} 
                        className={'quantity-button ' + (ci.quantity >= ci.productVersion.stock ? 'disabled' : 'enabled')}>+</div>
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
                <span>{fullPrice.toFixed(2)} USD</span>
            </div>
            <div className='summary-row summary-discount'>
                <span>Discount</span>
                <span>{discount > 0 ? "-" : ""}{discount.toFixed(2)} USD</span>
            </div>
            <div className='summary-row'>
                <span>Subtotal</span>
                <span>{activeCart.price.toFixed(2)} USD</span>
            </div>

            <div className='summary-row'>
                <span>Delivery</span>
                {isFreeDelivery
                    ? <span className='summary-delivery-free'>
                        <span className='summary-old'>{deliveryFee.toFixed(2)} USD</span>
                        Free
                    </span>
                    : <span>{deliveryFee.toFixed(2)} USD</span>}
            </div>
            
            {!isFreeDelivery && <div className='summary-free-hint'>
                <span>Add {leftToFree.toFixed(2)} USD more for free delivery</span>
                <div className='summary-progress'>
                    <div className='summary-progress-bar' style={{ width: freeProgress + "%" }} />
                </div>
            </div>}

            <div className='summary-row summary-total'>
                <span>To pay</span>
                <span>{toPay.toFixed(2)} USD</span>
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