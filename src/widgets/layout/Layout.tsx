import { Link, Outlet } from "react-router-dom";

export default function Layout() {
    return <>
    <header>
        <nav>
            <Link to="/">Home</Link> |{" "}
            <Link to="/about">About</Link> |{" "}
            <Link to="/contact">Contact</Link>
        </nav>
    </header>

    <main>
        <Outlet/>
    </main>

    <footer>
        Розробка комерційних додатків,
        &copy; ITSTEP, KN-P-241, 2026
    </footer>
    </>;
}