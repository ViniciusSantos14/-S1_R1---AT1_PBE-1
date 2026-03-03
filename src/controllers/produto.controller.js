// Importa os modelos de produtos e categorias
import { produtoModel } from "../models/produtos.models.js";
import { categoriaModel } from "../models/categoria.models.js";

const produtoController = {
    // Lista todos os produtos
    listarProdutos: async (req, res) => {
        try {
            const produtos = await produtoModel.buscarTodos();
            res.status(200).json(produtos);
        } catch (error) {
            res.status(500).json({ message: "Erro ao buscar produtos." });
        }
    },

    // Busca um produto pelo ID
    selecionarProduto: async (req, res) => {
        try {
            const { id } = req.params;
            const produto = await produtoModel.buscarPorId(id);
            if (!produto) return res.status(404).json({ message: "Não encontrado." });
            res.status(200).json(produto);
        } catch (error) {
            res.status(500).json({ message: "Erro ao buscar produto." });
        }
    },

    // Cria um novo produto
    criarProduto: async (req, res) => {
        try {
            const { nomeProduto, preco, categoriaId } = req.body;
            // Valida campos obrigatórios
            if (!nomeProduto || preco == null || !categoriaId) {
                return res.status(400).json({ message: "Dados incompletos." });
            }
            // Verifica se a categoria existe
            const categoria = await categoriaModel.buscarPorId(categoriaId);
            if (!categoria) return res.status(400).json({ message: "Categoria inexistente." });

            const id = await produtoModel.inserirProduto(nomeProduto, preco, categoriaId);
            res.status(201).json({ id, nomeProduto, preco, categoriaId });
        } catch (error) {
            res.status(500).json({ message: "Erro ao criar." });
        }
    },

    // Edita um produto existente
    editarProduto: async (req, res) => {
        try {
            const { id } = req.params;
            const { nomeProduto, preco, categoriaId } = req.body;
            // Valida campos obrigatórios
            if (!nomeProduto || preco == null || !categoriaId) {
                return res.status(400).json({ message: "Dados incompletos." });
            }
            // Verifica se a categoria existe
            const categoria = await categoriaModel.buscarPorId(categoriaId);
            if (!categoria) return res.status(400).json({ message: "Categoria inexistente." });

            await produtoModel.atualizarProduto(id, nomeProduto, preco, categoriaId);
            res.status(200).json({ id, nomeProduto, preco, categoriaId });
        } catch (error) {
            res.status(500).json({ message: "Erro ao atualizar." });
        }
    },

    // Remove um produto do banco
    excluirProduto: async (req, res) => {
        try {
            const { id } = req.params;
            await produtoModel.excluirProduto(id);
            res.status(200).json({ message: "Excluído com sucesso." });
        } catch (error) {
            res.status(500).json({ message: "Erro ao excluir." });
        }
    }
};

export { produtoController };