import { useContext } from 'react'
import './ui/Card.css'
import AppContext from '../../features/context/lib/AppContext'
import type ICartItem from '../../entities/cart/model/ICartItem';

export default function Cart() {
    const {activeCart, setActiveCart} = useContext(AppContext);

    const decClick = (ci:ICartItem) => {
        if(ci.quantity <= 1)
            return;
        let items = activeCart.items.map(item => 
            item.id == ci.id
            ? {...item, quantity: item.quantity - 1}
            : item
        );
        const price = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
        let newCart = {...activeCart};
        // предикат повертає або тру або фолс
        newCart.items.find(item => item.id == ci.id)!.quantity--;
        setActiveCart(newCart);

    };
    const incClick = (ci:ICartItem) => {
        if(ci.quantity >= ci.productVersion.stock)
            return;
        let newCart = {...activeCart};
        newCart.items.find(item => item.id == ci.id)!.quantity++;
        setActiveCart(newCart);
    };
    
    return <>
    <h1>My Cart</h1>
    {activeCart.items.length === 0
    ? <h2>Nothing in the cart</h2>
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
                
                return <div key={ci.id} className='cart-item-row'>
                    <div className='cart-col-1'>
                        {image && <img src={`/mocks${image}`} alt={v.product?.title} />}
                    </div>
                    <div className='cart-col-2'>
                        <h3>{v.product?.title}{v.titleAddon}</h3>
                        <p>{v.product?.description}</p>
                    </div>
                    <div className='cart-col-3' data-label="Price">
                        {ci.price.toFixed(2)}
                    </div>
                    <div className='cart-col-4' data-label="Quantity">
                        <div onClick={() => decClick(ci)} className={'quantity-button quantity-button' + (ci.quantity <= 1 ? 'disabled' : 'enabled')}>-</div>
                        <div className='quantity'>{ci.quantity}</div>
                        <div onClick={() => incClick(ci)} className={'quantity-button quantity-button' + (ci.quantity >= ci.productVersion.stock ? 'disabled' : 'enabled')}>+</div>
                    </div>
                    <div className='cart-col-5' data-label="Total">
                        {(ci.price * ci.quantity).toFixed(2)}
                    </div>
                    <div className='cart-col-6'>
                        <span className="material-symbols-outlined">delete</span>
                    </div>
                </div>;
            })}
        </div>

        <div className='cart-summary'>
            <h2>Order summary</h2>
            <p>Items: {activeCart.items.length}</p>
            <p className='cart-summary-total'>Total: {activeCart.price.toFixed(2)} UAH</p>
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