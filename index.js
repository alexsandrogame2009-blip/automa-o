const venom = require('venom-bot');
const express = require('express');
const app = express();

app.use(express.json());

// Cria o cliente Venom Bot
venom
  .create({
    session: 'session', // nome da sessão
    multidevice: false, // false = versão normal do WhatsApp
    folderNameToken: 'sessions', // pasta para armazenar a sessão
  })
  .then((client) => start(client))
  .catch((err) => console.log('Erro ao iniciar Venom Bot:', err));

function start(client) {
  console.log('Venom Bot iniciado com sucesso!');

  // Receber mensagens
  client.onMessage((message) => {
    console.log('Mensagem recebida:', message.body);

    if (message.body.toLowerCase() === 'oi') {
      client.sendText(message.from, 'Oi! Tudo bem? 🤖');
    }
  });

  // Endpoint HTTP para enviar mensagens via Make
  app.post('/send', async (req, res) => {
    const { to, text } = req.body;
    try {
      await client.sendText(to, text);
      res.json({ success: true });
    } catch (err) {
      res.json({ success: false, error: err.message });
    }
  });
}

// Inicia servidor Express
app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
