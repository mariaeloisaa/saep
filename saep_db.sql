
DROP DATABASE IF EXISTS saep_db;
CREATE DATABASE saep_db;
USE saep_db;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL
);


INSERT INTO usuarios (nome, email, senha) VALUES
('Carlos Almeida', 'carlos@empresa.com', 'senha123'),
('Maria Souza', 'maria@empresa.com', 'senha123'),
('João Pereira', 'joao@empresa.com', 'senha123');


CREATE TABLE produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    estoque_atual INT DEFAULT 0,
    estoque_minimo INT NOT NULL
);


INSERT INTO produtos (nome, descricao, estoque_atual, estoque_minimo) VALUES
('Martelo de Aço', 'Martelo com cabeça de aço e cabo de madeira.', 20, 10),
('Chave de Fenda Isolada', 'Chave com revestimento isolante para uso elétrico.', 8, 5),
('Alicate Universal', 'Alicate de uso geral com cabo emborrachado.', 15, 7);


CREATE TABLE movimentacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produto_id INT NOT NULL,
    usuario_id INT NOT NULL,
    tipo ENUM('entrada', 'saida') NOT NULL,
    quantidade INT NOT NULL,
    data_movimentacao DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (produto_id) REFERENCES produtos(id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

INSERT INTO movimentacoes (produto_id, usuario_id, tipo, quantidade) VALUES
(1, 1, 'entrada', 10),
(2, 2, 'saida', 3),
(3, 3, 'entrada', 5);


UPDATE produtos SET estoque_atual = estoque_atual + 10 WHERE id = 1;
UPDATE produtos SET estoque_atual = estoque_atual - 3 WHERE id = 2;
UPDATE produtos SET estoque_atual = estoque_atual + 5 WHERE id = 3;
