const imagemController = {
    // Processa o upload
    upload: async (req, res) => {
        try {
            // Verifica se o arquivo existe
            if(!req.file){
                return res.status(400).json({message:'Arquivo não foi enviado'});
            }
            // Retorna sucesso
            return res.status(200).json({ message: 'Upload realizado com sucesso' });

        } catch (error) {
            console.error(error);
            // Erro no servidor
            res.status(500).json({ 
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    }
}

export default imagemController;