import React, { useState } from "react";
import "./login.css";
import axios from "axios";
import { LuUserRound, LuLock } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const mostrarMensagem = (texto) => {
        setMensagem(texto);
        setTimeout(() => setMensagem(""), 3500);
    };

    const logar = async () => {
        if (!username || !password) {
            mostrarMensagem("Preencha todos os campos.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/api/token/",
                { username, password }
            );

            localStorage.setItem("access", response.data.access);
            localStorage.setItem("refresh", response.data.refresh);
            localStorage.setItem("username", username);


            navigate("/home");

        } catch (error) {
            if (error.response?.status === 401) {
                mostrarMensagem("Usuário ou senha incorretos.");
            } else {
                mostrarMensagem("Erro ao conectar ao servidor.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-box">

                <div className="login-icon">
                    <LuUserRound size={75} color="#004aad" />
                </div>

                <h2>Login</h2>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        logar();
                    }}
                >
                    <div className="input-field">
                        <LuUserRound className="icon" />
                        <input
                            type="text"
                            placeholder="Usuário"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="input-field">
                        <LuLock className="icon" />
                        <input
                            type="password"
                            placeholder="Senha"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Entrando..." : "Entrar"}
                    </button>

                    {mensagem && <p className="erro">{mensagem}</p>}
                </form>
            </div>
        </div>
    );
}
