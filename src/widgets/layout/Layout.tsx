import { Link, Outlet } from "react-router-dom";
import "./ui/Layout.css";
import { useContext, useEffect, useRef, useState } from "react";
import AppContext from "../../features/context/lib/AppContext";
import type IToast from "../../features/toast/model/IToast";

const FADE_MS = 300;
const TOAST_ICONS = {
    info: "info",
    warning: "warning",
    error: "report"
} as const;
const TOAST_COLORS = {
    normal: ["#6a176a", "#3f3d9e", "#1f7a6d", "#2a62a8"],
    urgent: ["#b3244f", "#c2410c", "#9f1239"]
}

export default function Layout(
    {toastQueue, setToastQueue}: 
    {toastQueue: IToast[], setToastQueue: React.Dispatch<React.SetStateAction<IToast[]>>}) {

    const {isBusy, user, activeCart} = useContext(AppContext);
    const [shownToast, setShownToast] = useState<IToast | undefined>();
    const [isClosing, setClosing] = useState(false);
    const [toastColor, setToastColor] = useState(TOAST_COLORS.normal[0]);
    const lastColor = useRef<Record<string, string>>({});

    const pickColor = (isUrgent: boolean): string => {
        const key = isUrgent ? "urgent" : "normal";
        const options = TOAST_COLORS[key].filter(c => c !== lastColor.current[key]);
        const color = options[Math.floor(Math.random() * options.length)];
        lastColor.current[key] = color;
        return color;
    };

    useEffect(() => {
        if (shownToast || toastQueue.length === 0)
            return;

        const next = toastQueue[0];
        setToastQueue(prev => prev.filter(t => t.id !== next.id));
        setToastColor(pickColor(!!next.isUrgent));
        setShownToast(next);
    }, [toastQueue, shownToast]);

    useEffect(() => {
        if (!shownToast || isClosing)
            return;
        const id = setTimeout(() => setClosing(true), (shownToast.interval ?? 3) * 1000);
        return () => clearTimeout(id);
    }, [shownToast, isClosing])

    useEffect(() => {
        if (!isClosing)
            return;
        const id = setTimeout(() => {
            setShownToast(undefined);
            setClosing(false);
        }, FADE_MS);
        return () => clearTimeout(id);
    }, [isClosing])

    const onToastClick = () => {
        if (!shownToast || isClosing)
            return;
        shownToast.action?.();
        setClosing(true);
    };

    const cartQty = activeCart.items.reduce((sum, i) => sum + i.quantity, 0);

    return <>
    <header className="header">
        <Link className="logo" to="/" title="Logo">Commerce-241</Link>
        <div className="search">
            <input type="text" placeholder="Search..." />
        </div>
        <nav className="header-nav">
            <Link className="header-nav-link" to="/" title="Home">
            <span className="material-symbols-outlined">home</span></Link>
            <Link className="header-nav-link" to="/about" title="About">
            <span className="material-symbols-outlined">
                page_info</span></Link>
            <Link className="header-nav-link" to="/contact" title="Contact">
            <span className="material-symbols-outlined">import_contacts</span></Link>
            <Link className="header-nav-link" to="/cart"
                title={cartQty === 0
                    ? "Your cart is empty"
                    : "Cart contains " + cartQty + " item(s), " + activeCart.price.toFixed(2) + " USD"}>
                        <span className="cart-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="white">
                            <path d="M5.59,21.41Q5,20.83 5,20t0.59-1.41T7,18q0.83 0 1.41,0.59Q9,19.18 9,20T8.41,21.41Q7.83,22 7,22T5.59,21.41Zm10,0Q15,20.83 15,20t0.59-1.41T17,18t1.41,0.59Q19,19.18 19,20t-0.59,1.41T17,22t-1.41-0.59ZM1,4V2H4.28l4.25,9h7l3.9-7H21.7l-4.4,7.95q-0.27,0.5-0.74,0.78T15.55,13H8.1L7,15H19v2H7q-1.13,0-1.71-0.98T5.25,14.05L6.6,11.6L3,4H1Z"/>
                            {cartQty > 0 &&
                            <text x="12.2" y="7.2"
                                textAnchor="middle"
                                fontSize={cartQty > 99 ? 5.4 : cartQty > 9 ? 7.4 : 9}
                                fontWeight="800"
                                fontFamily="Arial, sans-serif">
                                    {cartQty > 99 ? "99+" : cartQty}
                                </text>}
                            </svg>
                        </span>
            </Link>
            {user
            ? <Link className="header-nav-link" to="/profile" title={user.name}>
                {user.imageUrl
                ? <img className="header-avatar" src={user.imageUrl} alt={user.name} />
                : <span className="header-avatar">{user.name.charAt(0)}</span>}
                </Link>
                : <Link className="header-nav-link" to="/auth" title="Auth">
                    <span className="material-symbols-outlined">account_circle</span>
                </Link>}
            </nav>
    </header>

    <main>
        <Outlet/>
    </main>

    <footer className="footer">
        <div className="footer-top">
            <nav className="footer-nav">
                <Link className="footer-nav-link" to="/">Home</Link>
                <Link className="footer-nav-link" to="/about">About</Link>
                <Link className="footer-nav-link" to="/contact">Contact</Link>
                <Link className="footer-nav-link" to="/auth">Auth</Link>
            </nav>
        </div>
        <div className="footer-bottom">
            Розробка комерційних додатків, &copy; ITSTEP, KN-P-241, 2026
            </div>
    </footer>

    {isBusy && <div className="busy-wrapper">
        <div className="busy-spinner" role="status" aria-label="Loading"></div>
    </div>}

    {shownToast && <div className="toaster-container">
        <div key={shownToast.id}
             className={"toast-view" + (isClosing ? " toast-closing" : "")}
             style={{ backgroundColor: toastColor }}
             role={shownToast.type === "error" ? "alert" : "status"}
             onClick={onToastClick}>
            <span className="material-symbols-outlined toast-icon">
                {TOAST_ICONS[shownToast.type ?? "info"]}
            </span>
            <div className="toast-body">
                {shownToast.title && <div className="toast-title">{shownToast.title}</div>}
                <div className="toast-message">{shownToast.message}</div>
            </div>
        </div>
    </div>}
</>;
}