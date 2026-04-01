const axios = require('axios');
require('dotenv').config();

// Variáveis para guardar o token em memória (cache)
let cachedToken = null;
let tokenExpirationTime = null;

/**
 * Autentica na API da SyncPay e retorna o Bearer Token.
 * Utiliza as credenciais mantidas nas variáveis de ambiente.
 * 
 * @param {boolean} forceRefresh - Se true, ignora o cache e busca um novo token
 * @returns {Promise<string>} O Bearer Token de autenticação
 */
async function getSyncPayToken(forceRefresh = false) {
    const clientId = process.env.SYNCPAY_CLIENT_ID;
    const clientSecret = process.env.SYNCPAY_CLIENT_SECRET;
    const baseUrl = process.env.SYNCPAY_API_URL || 'https://api.syncpayments.com.br'; 

    console.log("BASE URL:", baseUrl);

    if (!clientId || !clientSecret) {
        throw new Error('Credenciais da SyncPay (CLIENT_ID ou CLIENT_SECRET) ausentes no arquivo .env');
    }

    // Se temos um token em cache, não foi pedido forceRefresh e ainda é válido (margem de 1 minuto)
    if (!forceRefresh && cachedToken && tokenExpirationTime && Date.now() < (tokenExpirationTime - 60000)) {
        console.log("Usando token da SyncPay em cache.");
        return cachedToken;
    }

    try {
        const response = await axios.post(
            `${baseUrl}/api/partner/v1/auth-token`,
            {
                client_id: clientId,
                client_secret: clientSecret
            },
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log("TOKEN RESPONSE:", response.data);
        const token = response.data.access_token;
        
        if (!token) {
            throw new Error('Token (access_token) não encontrado na resposta gerada pela API.');
        }

        // Estima expiração do token (geralmente 1h ou 24h, vou colocar 1 hora por padrão se não vier expires_in)
        const expiresInMs = (response.data.expires_in || 3600) * 1000;
        
        cachedToken = token;
        tokenExpirationTime = Date.now() + expiresInMs;

        return token;
    } catch (error) {
        console.error("SyncPay auth error:", error.response?.data || error);
        throw error;
    }
}

module.exports = { getSyncPayToken };
