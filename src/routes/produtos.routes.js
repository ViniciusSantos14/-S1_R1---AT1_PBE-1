import { Router } from "express";
import { categoriaController } from "../controllers/categoriaController.js";

const categoriaRoutes = Router();

categoriaRoutes.get('/categorias', categoriaController.listarCategorias);
categoriaRoutes.get('/categorias/:id', categoriaController.selecionarCategoria);
categoriaRoutes.post('/categorias', categoriaController.criarCategoria);
categoriaRoutes.put('/categorias/:id', categoriaController.editarCategoria);
categoriaRoutes.delete('/categorias/:id', categoriaController.excluirCategoria);

export default categoriaRoutes;