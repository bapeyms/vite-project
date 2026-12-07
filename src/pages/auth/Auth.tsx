import { useContext, useEffect, useState } from "react";
import './ui/Auth.css';
import UserApi from "../../entities/user/api/UserApi";
import AppContext from "../../features/context/lib/AppContext";
import { useNavigate } from "react-router-dom";

export default function Auth() {
    // вилучаємо дані з провайдера контексту 
    const {user, setUser} = useContext(AppContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate("/profile");
        }
    }, [user]);

    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");

    const isFormValid = login.length > 2 && password.length > 2;
    
    const onAuthClick = () => {
        UserApi.authenticate(login, password)
        .then((u) => {
            if (u) {
                setUser(u);
            }
            else {
                
                alert("Sign In Denied! Please Check Your Input!")
            }
        })
        .catch((error) => {
            console.error("Sign In Denied! Please Check Your Input!: " + error);
        })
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
   <button onClick={isFormValid ? onAuthClick : undefined} 
   className={"form-button " + (isFormValid ? "form-button-active" : "form-button-gray")}>
        Вхід</button>
   </div>;
}

// реактивні форми у реакті - 