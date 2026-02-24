const { categoriaModel } = require("../models/categoriaModel");

const categoriaController = {
    listarCategorias: async (req, res) => {
        try {
            const categorias = await categoriaModel.buscarTodas();
            res.status(200).json(categorias);
        } catch (error) {
            res.status(500).json({ message: "Erro ao buscar categorias." });
        }
    },

    selecionarCategoria: async (req, res) => {
        try {
            const { id } = req.params;
            const categoria = await categoriaModel.buscarPorId(id);
            if (!categoria) return res.status(404).json({ message: "Não encontrada." });
            res.status(200).json(categoria);
        } catch (error) {
            res.status(500).json({ message: "Erro ao buscar categoria." });
        }
    },

    criarCategoria: async (req, res) => {
        try {
            const { nomeCategoria } = req.body;
            if (!nomeCategoria) return res.status(400).json({ message: "Nome obrigatório." });
            const id = await categoriaModel.inserirCategoria(nomeCategoria);
            res.status(201).json({ id, nomeCategoria });
        } catch (error) {
            res.status(500).json({ message: "Erro ao criar." });
        }
    },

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

module.exports = { categoriaController };