const axios = require('axios');
const { getSyncPayToken } = require('./syncpayAuth');
require('dotenv').config();

// Planos e seus respectivos valores em centavos ou float, conforme a API da SyncPay,
// aqui mapeamos como os valores exatos citados
const PLANOS = {
    mensal: 19.90,
    trimestral: 39.99,
    semestral: 69.99
};

/**
 * Cria uma cobrança Pix na API da SyncPay baseada no plano escolhido.
 * 
 * @param {string} plan - O plano escolhido ("mensal", "trimestral" ou "semestral")
 * @param {boolean} isRetry - Indica se é uma tentativa de retry após token expirado
 * @returns {Promise<Object>} Retorna um objeto contendo pix_code, identifier, amount e plan
 */
async function createPixPayment(plan, isRetry = false) {
    try {
        // 1. Validar o plano recebido
        if (!plan || !PLANOS[plan]) {
            throw new Error(`Plano inválido: "${plan}". Escolha entre: "mensal", "trimestral", "semestral".`);
        }

        const amount = PLANOS[plan];
        const description = `Assinatura ${plan.charAt(0).toUpperCase() + plan.slice(1)}`;
        const baseUrl = process.env.SYNCPAY_API_URL || 'https://api.syncpayments.com.br';

        // 2. Obter o Bearer Token a partir do autenticador
        // Se isRetry for true, forçamos um refresh do token
        const token = await getSyncPayToken(isRetry);

        if (!token) {
            throw new Error('Não foi possível obter o token de autenticação.');
        }

        // 3. Montar o Body da requisição
        const payload = {
            amount: amount,
            description: description,
            client: {
                name: "Cliente",
                cpf: "11144477735",
                email: "teste@email.com",
                phone: "11999999999"
            }
        };

        // 4. Fazer a requisição para gerar o PIX
        const requestUrl = `${baseUrl}/api/partner/v1/cash-in`;

        console.log("TOKEN:", token);
        console.log("REQUEST BODY:", payload);
        console.log("REQUEST URL:", requestUrl);

        const response = await axios.post(requestUrl, payload, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            transformResponse: [function (data) {
                // Se a resposta estiver vazia não tentar JSON.parse.
                if (!data || (typeof data === 'string' && data.trim() === '')) {
                    return {};
                }
                try {
                    return JSON.parse(data);
                } catch (e) {
                    return data;
                }
            }]
        });

        console.log("PIX RESPONSE:", response.data);

        const data = response.data;

        // 5. Retornar os dados formatados (ajuste as propriedades exatas caso a response da SyncPay mude)
        return {
            pix_code: data.pix_code || data.pixCopiaECola || data.qrCodeCopiarCola,
            identifier: data.identifier || data.txid || data.id,
            amount: amount,
            plan: plan
        };

    } catch (error) {
        // Retry se o token expirar (401) e ainda não tivermos feito o retry
        if (error.response && error.response.status === 401 && !isRetry) {
            console.log("Token expirado (401), forçando refresh e tentando novamente...");
            return createPixPayment(plan, true);
        }

        console.log("FULL ERROR:", error);
        console.log("ERROR RESPONSE:", error.response);
        console.log("ERROR DATA:", error.response?.data);
        console.log("ERROR STATUS:", error.response?.status);

        console.error("SYNC PAY ERROR:", error.response?.data || error.message);

        throw new Error(
            error.response?.data?.message ||
            error.message ||
            "Erro SyncPay"
        );
    }
}

module.exports = { createPixPayment, PLANOS };
