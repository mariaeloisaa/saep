import React from "react";
import "./home.css";
import Header from "../../components/header/header";
import { LuPackageSearch, LuClipboardList } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    return (
        <>
            <Header />

            <div className="home-wrapper">
                <h1 className="home-title">O que deseja fazer?</h1>

                <div className="cards-container">

                    <div className="home-card" onClick={() => navigate("/cadastro-produto")}>
                        <LuPackageSearch size={70} className="home-icon" />
                        <h2>Cadastro de Produto</h2>
                        <p>Cadastre novos itens no estoque de forma simples.</p>
                    </div>

                    <div className="home-card" onClick={() => navigate("/gestao-estoque")}>
                        <LuClipboardList size={70} className="home-icon" />
                        <h2>Gestão de Estoque</h2>
                        <p>Gerencie os produtos armazenados e suas quantidades.</p>
                    </div>

                </div>
            </div>
        </>
    );
}
