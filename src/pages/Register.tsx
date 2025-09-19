import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { registerAction } from "../store/reducers/ReduxRegister";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();

    const handleRegister = () => {
        if (!email || !password) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }
        dispatch(registerAction(email, password));
        alert("Đăng ký thành công!");
        setEmail("");
        setPassword("");
    };

    return (
        <div style={{ margin: 20 }}>
            <h2>Đăng ký</h2>
            <input
                type="text"
                placeholder="Nhập email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />
            <input
                type="password"
                placeholder="Nhập mật khẩu"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <br /><br />
            <button onClick={handleRegister}>Đăng ký</button>
        </div>
    );
}
