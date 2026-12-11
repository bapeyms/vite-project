import { Link, Outlet } from "react-router-dom";
import "./ui/Layout.css";
import { useContext, useEffect, useState } from "react";
import AppContext from "../../features/context/lib/AppContext";
import type IToast from "../../features/toast/model/IToast";

export default function Layout(
    {toastQueue, setToastQueue}: 
    {toastQueue: IToast[], setToastQueue: React.Dispatch<React.SetStateAction<IToast[]>>}) {

    const {isBusy, user} = useContext(AppContext);
    const [shownToast, setShownToast] = useState<IToast | undefined>();

    useEffect(() => {
        // console.log(toastQueue, shownToast);
        if (toastQueue.length > 0) {
            if (!shownToast) {
                let toast = toastQueue[0];
                setShownToast(toast);
                setTimeout(
                    () => {
                        setToastQueue((prev) => prev.filter((t => t.id != toast.id))),
                        setShownToast(undefined);
                    },
                    (toast.interval ?? 3) * 1000
                );
            }
        } 
    }, [toastQueue])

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
            --{toastQueue.length}--
            </div>
    </footer>

    {isBusy && <div className="busy-wrapper">
        <div className="busy-spinner" role="status" aria-label="Loading"></div>
    </div>}

    {shownToast && <div className="toaster-container">
        <div className={"toast-view toast-view- " + (shownToast.isUrgent ? "urgent" : "normal")}>{shownToast.message}</div>
    </div>}
</>;
}