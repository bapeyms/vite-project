import { Link, Outlet } from "react-router-dom";
import "./ui/Layout.css";

export default function Layout() {
    return <>
    <header>
        <div className="logo">
            Commerce-241
        </div>
        <div className="search">
            <input type="text" placeholder="Search..." />
        </div>
        <nav className="nav">
            <Link className="nav-link" to="/">Home</Link> |{" "}
            <Link className="nav-link" to="/about">About</Link> |{" "}
            <Link className="nav-link" to="/contact">Contact</Link>
        </nav>
    </header>

    <main>
        <Outlet/>
    </main>

    <footer>
        <div>
            <nav className="nav">
                <Link className="nav-link" to="/">Home</Link> |{" "}
                <Link className="nav-link" to="/about">About</Link> |{" "}
                <Link className="nav-link" to="/contact">Contact</Link>
            </nav>
        </div>
        <div>
            Розробка комерційних додатків,
            &copy; ITSTEP, KN-P-241, 2026
        </div>
    </footer>
    </>;
}