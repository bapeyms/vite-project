import { useContext, useEffect } from "react";
import AppContext from "../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";
import './ui/Profile.css';
import UserService from "../../entities/user/lib/UserService";
import CartService from "../../entities/cart/lib/CartService";

export default function Profile() {
    const {user, setUser, setActiveCart} = useContext(AppContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/auth");
        }
    }, [user])

    const onExitClick = () => {
        if(confirm("Підтверджуєте вихід?")) {
            UserService.deleteLocal();
            setUser(undefined);
            CartService.deleteLocal();
            setActiveCart(CartService.emptyCart);
        }
    };

   return <div className="profile-layout">
    <div className="profile-card">
        <h1>My Profile</h1>

        {user?.imageUrl
            ? <img className="profile-avatar" src={user.imageUrl} alt={user.name} />
            : <div className="profile-avatar">{user?.name.charAt(0)}</div>}

        <h2>{user?.name}</h2>

        <dl className="profile-info">
            {user?.gender && <>
                <dt>Gender</dt>
                <dd>{user.gender === "w" ? "Female" : user.gender === "m" ? "Male" : user.gender}</dd>
            </>}

            <dt>Email</dt>
            <dd>{user?.email}</dd>

            <dt>Phone</dt>
            <dd>{user?.phone}</dd>
        </dl>

        <button className="profile-exit" onClick={onExitClick}>EXIT</button>
    </div>

    <aside className="profile-side">
        <h2>Purchase History</h2>
        <p>No purchases yet</p>
    </aside>
</div>;
}