import React from "react";
import "./header.css";
import { useNavigate } from "react-router-dom";
import { LuHouse, LuLogOut } from "react-icons/lu";

export default function Header() {
    const navigate = useNavigate();

    const usuario = localStorage.getItem("username"); 

    const logout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("username");
        navigate("/");
    };

    return (
        <header className="header-container">
            <div className="header-left">
                <h3>Olá, {usuario ? usuario : "Usuário"}</h3>
            </div>

            <div className="header-right">
                <LuHouse
                    className="header-icon"
                    size={28}
                    onClick={() => navigate("/home")}
                />

                <LuLogOut
                    className="header-icon"
                    size={28}
                    onClick={logout}
                />
            </div>
        </header>
    );
}
