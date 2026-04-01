const axios = require('axios');

const PIXEL_ID = '1220763666900666';

/**
 * Envia um evento de conversão para a API de Conversões do Meta (CAPI).
 * 
 * @param {string} eventName Nome do evento (ex: 'InitiateCheckout', 'ViewContent')
 * @param {object} req Objeto de requisição do Express (para extrair IP e User-Agent)
 */
async function sendMetaEvent(eventName, req) {
    try {
        const accessToken = process.env.META_ACCESS_TOKEN;
        
        if (!accessToken) {
            console.warn('META_ACCESS_TOKEN não está definido. Ignorando envio CAPI.');
            return;
        }

        // Obtém IP e User-Agent do client
        const clientIpAddress = req.ip || req.socket.remoteAddress || '0.0.0.0';
        const clientUserAgent = req.headers['user-agent'] || '';
        const eventTime = Math.floor(Date.now() / 1000);

        const payload = {
            data: [
                {
                    event_name: eventName,
                    event_time: eventTime,
                    action_source: "website",
                    user_data: {
                        client_ip_address: clientIpAddress,
                        client_user_agent: clientUserAgent
                    }
                }
            ]
        };

        const url = `https://graph.facebook.com/v18.0/${PIXEL_ID}/events`;

        await axios.post(url, payload, {
            params: {
                access_token: accessToken
            }
        });

        console.log("CAPI enviado:", eventName);
    } catch (error) {
        // Captura o erro internamente para não quebrar a requisição do usuário
        console.error("Erro CAPI:", error.response && error.response.data ? JSON.stringify(error.response.data) : error.message);
    }
}

module.exports = {
    sendMetaEvent
};
