require('dotenv').config();

const http = require('http');
const express = require('express');
const cors = require('cors');

const routes = require('./src/routes');
const websocket = require('./src/websocket');

const app = express();
const server = http.createServer(app);

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas

app.use('/api', routes);

// WebSocket
websocket(server);

// Inicialização
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Servidor iniciado na porta ${PORT}`);
});