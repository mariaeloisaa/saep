import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../../components/header/header";
import "./gestao.css";

export default function GestaoEstoque() {
    const [produtos, setProdutos] = useState([]);
    const [produtoSelecionado, setProdutoSelecionado] = useState(null);
    const [tipo, setTipo] = useState("entrada");
    const [quantidade, setQuantidade] = useState(0);
    const [dataMov, setDataMov] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [movimentacoes, setMovimentacoes] = useState([]); // 🔥 NOVO

    const token = localStorage.getItem("access");

    // Buscar produtos
    useEffect(() => {
        if (!token) return;

        const fetchProdutos = async () => {
            try {
                const response = await axios.get(
                    "http://127.0.0.1:8000/api/produtos/",
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                setProdutos(response.data);
            } catch (error) {
                console.log("Erro ao buscar produtos", error);
            }
        };

        fetchProdutos();
    }, [token]);

    // 🔥 NOVO — Buscar histórico de movimentações
    const fetchMovimentacoes = async () => {
        try {
            const response = await axios.get(
                "http://127.0.0.1:8000/api/movimentacoes/",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMovimentacoes(response.data);
        } catch (error) {
            console.log("Erro ao buscar movimentações", error);
        }
    };

    useEffect(() => {
        if (token) fetchMovimentacoes();
    }, [token]);

    const enviarMovimentacao = async () => {
        if (!produtoSelecionado) return setMensagem("Selecione um produto.");
        if (!quantidade || quantidade <= 0)
            return setMensagem("Quantidade inválida.");
        if (!dataMov) return setMensagem("Selecione uma data.");

        const produto = produtos.find(
            (p) => p.id === Number(produtoSelecionado)
        );

        let novoEstoque = produto.estoque_atual;

        if (tipo === "entrada") {
            novoEstoque += Number(quantidade);
        } else {
            novoEstoque -= Number(quantidade);

            if (novoEstoque < produto.estoque_minimo) {
                alert(`⚠ Estoque abaixo do mínimo!

Estoque mínimo: ${produto.estoque_minimo}
Estoque após saída: ${novoEstoque}`);
            }

            if (novoEstoque < 0) {
                return setMensagem("Estoque não pode ficar negativo.");
            }
        }

        try {
            // Criar movimentação
            await axios.post(
                "http://127.0.0.1:8000/api/movimentacoes/",
                {
                    produto_id: produto.id,
                    tipo,
                    quantidade,
                    data_movimentacao: dataMov,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            // Atualizar estoque
            await axios.put(
                `http://127.0.0.1:8000/api/produto/${produto.id}`,
                {
                    nome: produto.nome,
                    descricao: produto.descricao,
                    estoque_atual: novoEstoque,
                    estoque_minimo: produto.estoque_minimo,
                },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setMensagem("Movimentação registrada com sucesso!");
            setProdutoSelecionado(null);
            setQuantidade(0);
            setDataMov("");

            fetchMovimentacoes(); // 🔥 Atualiza tabela após registrar

        } catch (error) {
            console.log("Erro ao registrar movimentação:", error);
            setMensagem("Erro ao registrar movimentação.");
        }
    };

    return (
        <div>
            <Header />

            <div className="gestao-container">
                <h2>Gestão de Estoque</h2>

                {mensagem && <p className="mensagem">{mensagem}</p>}

                {/* SELECIONAR PRODUTO */}
                <label>Produto:</label>
                <select
                    value={produtoSelecionado || ""}
                    onChange={(e) => setProdutoSelecionado(e.target.value)}
                >
                    <option value="">Selecione...</option>
                    {produtos.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.nome} — Estoque atual: {p.estoque_atual}
                        </option>
                    ))}
                </select>

                {/* TIPO */}
                <label>Tipo de movimentação:</label>
                <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                    <option value="entrada">Entrada</option>
                    <option value="saida">Saída</option>
                </select>

                {/* QUANTIDADE */}
                <label>Quantidade:</label>
                <input
                    type="number"
                    min="1"
                    value={quantidade}
                    onChange={(e) => setQuantidade(e.target.value)}
                />

                {/* DATA */}
                <label>Data da movimentação:</label>
                <input
                    type="date"
                    value={dataMov}
                    onChange={(e) => setDataMov(e.target.value)}
                />

                <button className="btn-confirmar" onClick={enviarMovimentacao}>
                    Confirmar
                </button>

                {/* 🔥 TABELA DE HISTÓRICO */}
                <h3>Histórico de Movimentações</h3>

                {movimentacoes.length === 0 ? (
                    <p>Nenhuma movimentação registrada.</p>
                ) : (
                    <table className="tabela-historico">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Produto</th>
                                <th>Tipo</th>
                                <th>Quantidade</th>
                                <th>Data</th>
                                <th>Usuário</th>
                            </tr>
                        </thead>
                        <tbody>
                            {movimentacoes.map((m) => (
                                <tr key={m.id}>
                                    <td>{m.id}</td>
                                    <td>{m.produto_nome}</td>
                                    <td>{m.tipo}</td>
                                    <td>{m.quantidade}</td>
                                    <td>{new Date(m.data_movimentacao).toLocaleString("pt-BR")}</td>
                                    <td>{m.usuario_nome || "—"}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                )}
            </div>
        </div>
    );
}
