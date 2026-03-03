import express from "express";
import produtoRoutes from "./routes/produtos.routes.js";
import categoriaRoutes from "./routes/categoria.routes.js";
import imagemRoutes from "./routes/imagens.routes.js";
import 'dotenv/config';

const app = express();

app.use(express.json());

app.use('/produtos', produtoRoutes);
app.use('/categorias', categoriaRoutes);
app.use('/imagens', imagemRoutes);

const port = process.env.SERVER_PORT || 3000;
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});