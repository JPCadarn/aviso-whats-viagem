const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const cron = require('node-cron');

const client = new Client({
	authStrategy: new LocalAuth(),
	puppeteer: {
		headless: true,
		args: ['--no-sandbox']
	}
});

client.on('qr', (qr) => {
	qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
	console.log('Sistema de aviso mensal ativo.');

	cron.schedule('0 9 5 * *', async () => {
		try {
			const grupoDestino = '120363386774174777@g.us';
			const mensagem = '💰 Lembrete Mensal: Hora de guardar o dinheiro para a viagem!';

			await client.sendMessage(grupoDestino, mensagem);
			console.log('Lembrete de viagem enviado no grupo.');
		} catch (error) {
			console.error('Erro ao enviar no grupo:', error);
		}
	});
});

client.initialize();