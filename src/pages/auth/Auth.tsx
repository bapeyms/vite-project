import { useContext, useEffect, useState } from "react";
import './ui/Auth.css';
import UserApi from "../../entities/user/api/UserApi";
import AppContext from "../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";
import { ButtonTypes, SiteButtons } from "../../features/site_buttons/ui/SiteButtons";
import UserSevrice from "../../entities/user/lib/UserService";

export default function Auth() {
    // вилучаємо дані з провайдера контексту 
    const {user, setUser, setBusy} = useContext(AppContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate("/profile");
        }
    }, [user]);

    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [isRemember, setRemember] = useState(false);

    const [loginTouched, setLoginTouched] = useState(false);
    const [passwordTouched, setPasswordTouched] = useState(false);
    
    const onAuthClick = () => {
        setBusy(true);
        UserApi.authenticate(login, password)
            .then(u => {
                if (u) {
                    if(isRemember){
                        // збереження даних до локального сховища
                        UserSevrice.saveLocal(u);
                    }
                    setUser(u);
                }
                else {
                    alert("Sign In Denied! Please Check Your Input!");
                }
            })
            .catch(error => console.error("Sign In Error: " + error))
            .finally(() => setBusy(false));
    };

    const validateLogin = (value: string): string | undefined => {
        if (value.length === 0)
            return "Login is required";
        if (/\s/.test(value))
            return "Login must not contain spaces";
        if (!/^[A-Za-z0-9]+$/.test(value))
            return "Login may contain only Latin letters and digits";
        if (value.length < 3)
            return "Login must be at least 3 characters";

        return undefined;
    }

    const validatePassword = (value: string): string[] => {
        const errors: string[] = [];
        if (value.length < 8)
            errors.push("at least 8 characters");
        if (!/[A-Z]/.test(value))
            errors.push("an uppercase letter")
        if (!/[a-z]/.test(value))
            errors.push("a lowercase letter")
        if (!/[1-9]/.test(value))
            errors.push("a digit")
        if (!/[^A-Za-z0-9\s]/.test(value)) 
            errors.push("a special character");
        if (/\s/.test(value))
            errors.push("no spaces");
        return errors;
    }

    const loginError = loginTouched ? validateLogin(login) : undefined;
    const passwordError = passwordTouched ? validatePassword(password) : [];
    const isFormValid = validateLogin(login) === undefined && validatePassword(password).length === 0;

   return <div className="auth-general">

    <div className="auth-title">
        <h1>Sign In</h1>
        <h4>to your profile</h4>
    </div>

   <input type="text" 
        placeholder="Login"
        className={loginError ? "invalid" : ""}
        aria-invalid={!!loginError}
        value={login} 
        onChange={e => setLogin(e.target.value)}
        onBlur={() => setLoginTouched(true)} />
        {loginError && 
        <div className="auth-error">{loginError}</div>}

   <input type="password" 
        placeholder="********"
        className={passwordError.length > 0 ? "invalid" : ""}
        aria-invalid={passwordError.length > 0}
        value={password} 
        onChange={e => setPassword(e.target.value)}
        onBlur={() => setPasswordTouched(true)} />
        {passwordError.length > 0 &&
        <div className="auth-error">
            Password must contain: 
            <ul>
                {passwordError.map(e => <li key={e}>{e}</li>)}
            </ul>
        </div>}
   
   <div className="auth-remember">
    <input type="checkbox" checked={isRemember} id="remember"
        onChange={e => setRemember(e.target.checked)} />
    <label htmlFor="remember">Remember me</label>
    </div>

   <SiteButtons 
   buttonType={isFormValid ? ButtonTypes.primary : ButtonTypes.disabled}
   title="Sign in"
   action={isFormValid ? onAuthClick : undefined}></SiteButtons>

   </div>;
}

/*
Реактивні форми - форми з миттєвою реакцією на дії користувача.
Основна ідея - опрацьовувати усі події зміни (onChange) елементів
форми та контролювати стан елементів з прийняттям рішення щодо
активації підсумкової кнопки.
*/