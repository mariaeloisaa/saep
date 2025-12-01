import { useState, useEffect } from "react";
import axios from "axios";
import "./productModal.css";

export default function ModalProduto({
    isOpen,
    onClose,
    produtoSelecionado,
    setSeta,
    seta
}) {
    if (!isOpen) return null;

    const [nome, setNome] = useState(produtoSelecionado?.nome || "");
    const [descricao, setDescricao] = useState(produtoSelecionado?.descricao || "");
    const [estoqueAtual, setEstoqueAtual] = useState(produtoSelecionado?.estoque_atual || 0);
    const [estoqueMinimo, setEstoqueMinimo] = useState(produtoSelecionado?.estoque_minimo || 0);

    const [erro, setErro] = useState("");

    const token = localStorage.getItem("access");

    // ========= VALIDAÇÃO =========
    const validar = () => {
        if (!nome.trim()) {
            setErro("O nome é obrigatório.");
            return false;
        }
        if (estoqueMinimo <= 0) {
            setErro("O estoque mínimo deve ser maior que zero.");
            return false;
        }
        if (isNaN(estoqueAtual) || isNaN(estoqueMinimo)) {
            setErro("Os valores de estoque devem ser numéricos.");
            return false;
        }

        setErro("");
        return true;
    };

    // ========= CRIAR =========
    const salvarNovo = async () => {
        if (!validar()) return;

        try {
            await axios.post(
                "http://127.0.0.1:8000/api/produtos/",
                {
                    nome,
                    descricao,
                    estoque_atual: estoqueAtual,
                    estoque_minimo: estoqueMinimo
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setSeta(!seta);
            onClose();
        } catch (error) {
            console.log(error);
        }
    };

    // ========= EDITAR =========
    const salvarEdicao = async () => {
        if (!validar()) return;

        try {
            await axios.put(
                `http://127.0.0.1:8000/api/produto/${produtoSelecionado.id}`,
                {
                    nome,
                    descricao,
                    estoque_atual: estoqueAtual,
                    estoque_minimo: estoqueMinimo
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setSeta(!seta);
            onClose();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="modal-modal">
            <div className="container-modal">
                <div className="head-modal">
                    <button className="close-button" onClick={onClose}>X</button>
                </div>

                <h2>{produtoSelecionado ? "Editar Produto" : "Novo Produto"}</h2>

                <div className="body-modal">

                    {erro && <p className="erro">{erro}</p>}

                    {/* NOME */}
                    <label>Nome:</label>
                    <input
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Nome do produto"
                    />

                    {/* DESCRIÇÃO */}
                    <label>Descrição:</label>
                    <textarea
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        placeholder="Descrição detalhada"
                    />

                    {/* ESTOQUE ATUAL */}
                    <label>Estoque Atual:</label>
                    <input
                        type="number"
                        value={estoqueAtual}
                        onChange={(e) => setEstoqueAtual(e.target.value)}
                    />

                    {/* ESTOQUE MÍNIMO */}
                    <label>Estoque Mínimo:</label>
                    <input
                        type="number"
                        value={estoqueMinimo}
                        onChange={(e) => setEstoqueMinimo(e.target.value)}
                    />
                </div>

                <div className="footer-modal">
                    <button
                        className="button-save"
                        onClick={produtoSelecionado ? salvarEdicao : salvarNovo}
                    >
                        {produtoSelecionado ? "Atualizar" : "Salvar"}
                    </button>
                </div>
            </div>
        </div>
    );
}
