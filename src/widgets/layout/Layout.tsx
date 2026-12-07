import { Link, Outlet } from "react-router-dom";
import "./ui/Layout.css";
import { useContext } from "react";
import AppContext from "../../features/context/lib/AppContext";

export default function Layout() {
    const {isBusy} = useContext(AppContext);


    return <>
    <header className="header">
        <div className="logo">Commerce-241</div>
        <div className="search">
            <input type="text" placeholder="Search..." />
        </div>
        <nav className="header-nav">
            <Link className="header-nav-link" to="/">Home</Link>
            <Link className="header-nav-link" to="/about">About</Link>
            <Link className="header-nav-link" to="/contact">Contact</Link>
            <Link className="header-nav-link" to="/auth">Auth</Link>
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
</>;
}