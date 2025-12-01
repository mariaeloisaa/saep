import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../../components/header/header";
import { FaPlus, FaSearch, FaTrash, FaEdit } from "react-icons/fa";
import ModalProduto from "../../components/modals/productModal";
import "./produtos.css";

export default function Produtos() {
    const [produtos, setProdutos] = useState([]);
    const [busca, setBusca] = useState("");
    const [seta, setSeta] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [produtoSelecionado, setProdutoSelecionado] = useState(null);

    const token = localStorage.getItem("access");

    useEffect(() => {
        if (!token) return;

        const fetchProdutos = async () => {
            try {
                const response = await axios.get("http://127.0.0.1:8000/api/produtos", {
                    headers: { Authorization: `Bearer ${token}` }
                });

                setProdutos(response.data);
            } catch (error) {
                console.log("Erro ao buscar produtos", error);
            }
        };

        fetchProdutos();
    }, [seta]);

    // ========= EXCLUIR =========
    const apagar = async (id) => {
        if (!window.confirm("Tem certeza que deseja excluir este produto?")) return;

        try {
            await axios.delete(`http://127.0.0.1:8000/api/produto/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setSeta(!seta);
        } catch (error) {
            console.log("Erro ao excluir produto", error);
        }
    };

    // ========= EDITAR =========
    const atualizar = (produto) => {
        setProdutoSelecionado(produto);
        setModalOpen(true);
    };

    // ========= BUSCA =========
    const produtosFiltrados = produtos.filter((p) =>
        p.nome.toLowerCase().includes(busca.toLowerCase()) ||
        (p.descricao && p.descricao.toLowerCase().includes(busca.toLowerCase()))
    );

    return (
        <div>
            <Header />

            <div className="container_home">

                <div className="lista">
                    <div className="title">
                        <h3>PRODUTOS</h3>
                    </div>

                    <table className="tabela-gestores">
                        <thead>
                            <tr>
                                <th></th>
                                <th>ID</th>
                                <th>NOME</th>
                                <th>DESCRIÇÃO</th>
                                <th>ESTOQUE ATUAL</th>
                                <th>ESTOQUE MÍNIMO</th>
                            </tr>
                        </thead>

                        <tbody>
                            {produtosFiltrados.map((produto) => (
                                <tr key={produto.id}>
                                    <td>
                                        <FaEdit className="edit" onClick={() => atualizar(produto)} />
                                        <FaTrash className="delete" onClick={() => apagar(produto.id)} />
                                    </td>

                                    <td>{produto.id}</td>
                                    <td>{produto.nome}</td>
                                    <td>{produto.descricao || "—"}</td>
                                    <td>{produto.estoque_atual}</td>
                                    <td>{produto.estoque_minimo}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* FOOTER COM BUSCA E BOTÃO */}
                <div className="footer_table">
                    <div className="btn1">
                        <FaPlus
                            className="adicionar"
                            onClick={() => {
                                setProdutoSelecionado(null);
                                setModalOpen(true);
                            }}
                        />
                    </div>

                    <div className="descricao">
                        <input
                            placeholder="buscar produto..."
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                        />
                    </div>

                    <div className="btn2">
                        <FaSearch className="procurar" />
                    </div>
                </div>

                {/* MODAL */}
                <ModalProduto
                    isOpen={modalOpen}
                    onClose={() => setModalOpen(false)}
                    produtoSelecionado={produtoSelecionado}
                    seta={seta}
                    setSeta={setSeta}
                />
            </div>
        </div>
    );
}
