// Importa a configuração de conexão com o banco de dados
const db = require("../config/db");

const categoriaModel = {
    // Busca todos os registros da tabela categorias
    buscarTodas: async () => {
        const [rows] = await db.query("SELECT * FROM categorias");
        return rows;
    },

    // Busca uma categoria específica pelo ID
    buscarPorId: async (id) => {
        const [rows] = await db.query("SELECT * FROM categorias WHERE id = ?", [id]);
        return rows[0]; // Retorna apenas o primeiro resultado
    },

    // Insere um novo nome de categoria no banco
    inserirCategoria: async (nomeCategoria) => {
        const [result] = await db.query("INSERT INTO categorias (nomeCategoria) VALUES (?)", [nomeCategoria]);
        return result.insertId; // Retorna o ID gerado automaticamente
    },

    // Altera o nome de uma categoria existente
    atualizarCategoria: async (id, nomeCategoria) => {
        await db.query("UPDATE categorias SET nomeCategoria = ? WHERE id = ?", [nomeCategoria, id]);
    },

    // Remove uma categoria pelo ID
    excluirCategoria: async (id) => {
        await db.query("DELETE FROM categorias WHERE id = ?", [id]);
    }
};

// Exporta o modelo para ser usado no controller
module.exports = { categoriaModel };