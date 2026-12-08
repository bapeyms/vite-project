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

    const isFormValid = login.length > 2 && password.length > 2;
    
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

   return <div className="auth-general">

    <div className="auth-title">
        <h1>Sign In</h1>
        <h4>to your profile</h4>
    </div>

   <input type="text" placeholder="Login"
   value={login} onChange={e => setLogin(e.target.value)} />

   <input type="password" placeholder="********"
   value={password} onChange={e => setPassword(e.target.value)} />
   
   <div className="auth-remember">
    <input type="checkbox" checked={isRemember} id="remember"
        onChange={e => setRemember(e.target.checked)} />
    <label htmlFor="remember">Remember me</label>
    </div>

   <SiteButtons 
   buttonType={isFormValid ? ButtonTypes.primary : ButtonTypes.disabled}
   title="Bxiд"
   action={isFormValid ? onAuthClick : undefined}></SiteButtons>

   </div>;
}

/*
Реактивні форми - форми з миттєвою реакцією на дії користувача.
Основна ідея - опрацьовувати усі події зміни (onChange) елементів
форми та контролювати стан елементів з прийняттям рішення щодо
активації підсумкової кнопки.
*/