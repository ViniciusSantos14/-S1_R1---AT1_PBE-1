// Importa o modelo de dados
const { categoriaModel } = require("../models/categoriaModel");

const categoriaController = {
    // Lista tudo
    listarCategorias: async (req, res) => {
        try {
            const categorias = await categoriaModel.buscarTodas();
            res.status(200).json(categorias);
        } catch (error) {
            res.status(500).json({ message: "Erro ao buscar categorias." });
        }
    },

    // Busca por ID
    selecionarCategoria: async (req, res) => {
        try {
            const { id } = req.params;
            const categoria = await categoriaModel.buscarPorId(id);
            // Erro se não achar
            if (!categoria) return res.status(404).json({ message: "Não encontrada." });
            res.status(200).json(categoria);
        } catch (error) {
            res.status(500).json({ message: "Erro ao buscar categoria." });
        }
    },

    // Cria nova categoria
    criarCategoria: async (req, res) => {
        try {
            const { nomeCategoria } = req.body;
            // Valida campo vazio
            if (!nomeCategoria) return res.status(400).json({ message: "Nome obrigatório." });
            const id = await categoriaModel.inserirCategoria(nomeCategoria);
            res.status(201).json({ id, nomeCategoria });
        } catch (error) {
            res.status(500).json({ message: "Erro ao criar." });
        }
    },

    // Atualiza dados
    editarCategoria: async (req, res) => {
        try {
            const { id } = req.params;
            const { nomeCategoria } = req.body;
            if (!nomeCategoria) return res.status(400).json({ message: "Nome obrigatório." });
            await categoriaModel.atualizarCategoria(id, nomeCategoria);
            res.status(200).json({ id, nomeCategoria });
        } catch (error) {
            res.status(500).json({ message: "Erro ao atualizar." });
        }
    },

    // Remove do banco
    excluirCategoria: async (req, res) => {
        try {
            const { id } = req.params;
            await categoriaModel.excluirCategoria(id);
            res.status(200).send();
        } catch (error) {
            res.status(500).json({ message: "Erro ao excluir." });
        }
    }
};

// Exporta o objeto
module.exports = { categoriaController };