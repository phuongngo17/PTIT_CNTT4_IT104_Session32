import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginAction, logoutAction } from "../store/reducers/ReduxLogins";

export default function Logins() {
    const dispatch = useDispatch();
    const loginState = useSelector((data:any) => data.logins);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (!email || !password) {
            alert("Vui lòng nhập đầy đủ thông tin");
            return;
        }
        dispatch(loginAction(email));
        alert("Đăng nhập thành công!");
    };

    const handleLogout = () => {
        dispatch(logoutAction());
    };

    return (
        <div style={{ margin: "20px auto", width: 300, textAlign: "center", border: "1px solid #ddd", padding: 20 }}>
            <h2>Đăng nhập</h2>

            {!loginState.isLoggedIn ? (
                <>
                    <input
                        type="text"
                        placeholder="Nhập email..."
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ width: "100%", marginBottom: 10, padding: 8 }}
                    />
                    <input
                        type="password"
                        placeholder="Nhập mật khẩu..."
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ width: "100%", marginBottom: 10, padding: 8 }}
                    />
                    <button
                        onClick={handleLogin}
                        style={{
                            width: "100%",
                            backgroundColor: "#1976d2",
                            color: "#fff",
                            padding: "8px 0",
                            border: "none",
                            borderRadius: 4,
                            cursor: "pointer",
                        }}
                    >
                        Đăng nhập
                    </button>
                </>
            ) : (
                <>
                    <p>Xin chào: <b>{loginState.email}</b></p>
                    <button onClick={handleLogout}>Đăng xuất</button>
                </>
            )}
        </div>
    );
}
