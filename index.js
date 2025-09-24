const express = require('express');
const app = express();
const port = process.env.PORT || 3004;

// Middleware para fazer o parse do corpo da requisição como JSON
app.use(express.json());

// Rota que vai receber os dados do webhook
app.post('/webhook-data', (req, res) => {
    console.log('Dados recebidos do IoT Central:');
    console.log(JSON.stringify(req.body, null, 2)); // Imprime o corpo da requisição no console

    // Aqui você pode processar os dados como quiser:
    // - Salvar em um banco de dados
    // - Atualizar uma interface de usuário em tempo real (com WebSockets)
    // - Chamar outras APIs

    // Responda ao IoT Central com um status 200 (OK) para confirmar o recebimento
    res.status(200).send('Dados recebidos com sucesso!');
});

// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor ouvindo na porta ${port}`);
});