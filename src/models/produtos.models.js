// Importa a conexão com o banco de dados
const db = require("../config/db");

const produtoModel = {
    // Lista produtos trazendo também o nome da categoria (JOIN)
    buscarTodos: async () => {
        const [rows] = await db.query(
            "SELECT p.*, c.nomeCategoria FROM produtos p JOIN categorias c ON p.categoriaId = c.id"
        );
        return rows;
    },

    // Busca um produto específico e sua categoria pelo ID
    buscarPorId: async (id) => {
        const [rows] = await db.query(
            "SELECT p.*, c.nomeCategoria FROM produtos p JOIN categorias c ON p.categoriaId = c.id WHERE p.id = ?",
            [id]
        );
        return rows[0];
    },

    // Insere um novo produto no banco
    inserirProduto: async (nomeProduto, preco, categoriaId) => {
        const [result] = await db.query(
            "INSERT INTO produtos (nomeProduto, preco, categoriaId) VALUES (?, ?, ?)",
            [nomeProduto, preco, categoriaId]
        );
        return result.insertId;
    },

    // Atualiza todos os dados de um produto pelo ID
    atualizarProduto: async (id, nomeProduto, preco, categoriaId) => {
        await db.query(
            "UPDATE produtos SET nomeProduto = ?, preco = ?, categoriaId = ? WHERE id = ?",
            [nomeProduto, preco, categoriaId, id]
        );
    },

    // Remove um produto do banco de dados
    excluirProduto: async (id) => {
        await db.query("DELETE FROM produtos WHERE id = ?", [id]);
    }
};

// Exporta o modelo para uso no controller
module.exports = { produtoModel };