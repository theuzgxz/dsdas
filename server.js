const express = require('express');
const cors = require('cors');
const qrcode = require('qrcode');
const { createPixPayment } = require('./syncpayPayment');
const { sendMetaEvent } = require('./metaCapi');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: "*"
}));
app.use(express.json());

// Serve os arquivos do front-end presentes na mesma pasta
app.use(express.static(__dirname));

const router = express.Router();

// Rota de criação do PIX
router.post('/create-pix', async (req, res) => {
    try {
        const { plan } = req.body;

        if (!plan) {
            return res.status(400).json({ error: 'O plano é obrigatório.' });
        }

        // 1. Gera o pagamento Pix usando a integração construída
        const result = await createPixPayment(plan);

        // Dispara o CAPI em background para não bloquear a requisição (fire and forget)
        sendMetaEvent('InitiateCheckout', req);

        // 2. Transforma o código do pix_code numa imagem base64 na própria máquina do backend
        let qrCodeBase64 = null;
        if (result.pix_code) {
            qrCodeBase64 = await qrcode.toDataURL(result.pix_code, {
                width: 250,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#ffffff'
                }
            });
        }

        // 3. Retorna a resposta completa para o Frontend exibir
        return res.json({
            ...result,
            qr_code_base64: qrCodeBase64
        });

    } catch (error) {
        console.error('Erro na requisição /api/create-pix:', error.message);
        return res.status(500).json({ error: error.message || 'Falha ao processar o Pix.' });
    }
});

// Webhook da SyncPay para receber notificações automáticas de pagamento
router.post('/webhook/syncpay', (req, res) => {
    try {
        console.log("Webhook recebido:", req.body);

        // Identifica o PIX pago (campos podem variar ligeiramente pela documentação da SyncPay)
        const identifier = req.body.identifier || req.body.id || req.body.txid;
        const status = req.body.status || req.body.state;

        // Verifica se o status do pagamento consta como aprovado/pago
        if (status === 'approved' || status === 'paid' || status === 'PAID') {
            console.log(`Pagamento aprovado! Identificador: ${identifier}`);
            
            // TODO: Aqui é onda a mágica do backend conectaria ao banco de dados:
            // BancoDeDados.atualizarAssinatura(identifier, 'ativa');
        }

        // Sempre retorne status 200 (OK) rápido para parar as re-tentativas da API de pagamentos
        return res.status(200).send('OK');
    } catch (error) {
        console.error('Erro ao processar webhook da SyncPay:', error.message);
        return res.status(500).send('Erro interno do servidor');
    }
});

app.use('/api', router);

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT} para ver o projeto.`);
});
