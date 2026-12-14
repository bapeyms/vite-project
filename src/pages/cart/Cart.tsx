import { useContext } from 'react'
import './ui/Card.css'
import AppContext from '../../features/context/lib/AppContext'

export default function Cart() {
    const {activeCart} = useContext(AppContext);
    return <>
    <h1>My Cart</h1>
    {activeCart.items.length == 0
    ? <h2>Nothing in the cart</h2>
    : <div className='cart-page-container'>
        <div className='cart-content'>
            <div className='cart-content-title'>
                <div className='cart-col-1'>Product</div>
                <div className='cart-col-2'>Details</div>
                <div className='cart-col-3'>Price</div>
                <div className='cart-col-4'>Quantity</div>
                <div className='cart-col-5'>Sum Price</div>
                <div className='cart-col-6'></div>
            </div>
            {activeCart.items.map(ci => <div key={ci.id} className='cart-item-row'>
                <div className='cart-col-1'>
                    <img src={ci.productVersion.imageUrl} alt={ci.id}></img>
                </div>
                <div className='cart-col-2'></div>
                <div className='cart-col-3'>Price</div>
                <div className='cart-col-4'>Quantity</div>
                <div className='cart-col-5'>Sum Price</div>
                <div className='cart-col-6'></div>
            </div>)}
        </div>
        <div className='cart-summary'>test</div>
    </div>
    }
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