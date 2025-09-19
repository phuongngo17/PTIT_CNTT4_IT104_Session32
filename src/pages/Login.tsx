import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginAction, logoutAction } from "../store/reducers/ReduxLogin";

export default function Login() {
    const [email, setEmail] = useState("");
    const registerData = useSelector((data:any) => data.register);
    const loginData = useSelector((data:any) => data.login);
    const dispatch = useDispatch();

    const handleLogin = () => {
        if (email === registerData.email) {
            dispatch(loginAction(email));
            alert("Đăng nhập thành công!");
        } else {
            alert("Sai email hoặc chưa đăng ký!");
        }
    };

    const handleLogout = () => {
        dispatch(logoutAction());
    };

    return (
        <div style={{ margin: 20 }}>
            <h2>Đăng nhập</h2>
            {!loginData.isLoggedIn ? (
                <>
                    <input
                        type="text"
                        placeholder="Nhập email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <br /><br />
                    <button onClick={handleLogin}>Đăng nhập</button>
                </>
            ) : (
                <>
                    <p>Xin chào: {loginData.email}</p>
                    <button onClick={handleLogout}>Đăng xuất</button>
                </>
            )}
        </div>
    );
}
