const db = require("../config/db");

const categoriaModel = {
    buscarTodas: async () => {
        const [rows] = await db.query("SELECT * FROM categorias");
        return rows;
    },

    buscarPorId: async (id) => {
        const [rows] = await db.query("SELECT * FROM categorias WHERE id = ?", [id]);
        return rows[0];
    },

    inserirCategoria: async (nomeCategoria) => {
        const [result] = await db.query("INSERT INTO categorias (nomeCategoria) VALUES (?)", [nomeCategoria]);
        return result.insertId;
    },

    atualizarCategoria: async (id, nomeCategoria) => {
        await db.query("UPDATE categorias SET nomeCategoria = ? WHERE id = ?", [nomeCategoria, id]);
    },

    excluirCategoria: async (id) => {
        await db.query("DELETE FROM categorias WHERE id = ?", [id]);
    }
};

module.exports = { categoriaModel };