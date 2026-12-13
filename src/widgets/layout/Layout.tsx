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

    const {isBusy, user} = useContext(AppContext);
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