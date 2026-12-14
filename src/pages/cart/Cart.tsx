import { useContext } from 'react'
import './ui/Card.css'
import AppContext from '../../features/context/lib/AppContext'

export default function Cart() {
    const {activeCart} = useContext(AppContext);

    console.log(activeCart.items.map(ci => ci.productVersion));
    return <>
    <h1>My Cart</h1>
    {activeCart.items.length === 0
    ? <h2>Nothing in the cart</h2>
    : <div className='cart-page-container'>
        <div className='cart-content'>
            <div className='cart-content-title'>
                <div className='cart-col-1'>Product</div>
                <div className='cart-col-2'>Details</div>
                <div className='cart-col-3'>Price</div>
                <div className='cart-col-4'>Quantity</div>
                <div className='cart-col-5'>Total</div>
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
                    <div className='cart-col-3' data-label="Price">{ci.price.toFixed(2)} UAH</div>
                    <div className='cart-col-4' data-label="Quantity">{ci.quantity}</div>
                    <div className='cart-col-5' data-label="Total">{(ci.price * ci.quantity).toFixed(2)} UAH</div>
                    <div className='cart-col-6'></div>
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