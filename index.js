const { Client } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client();

client.on('qr', (qr) => {
    console.log('🔗 Scan QR berikut di WhatsApp Web:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ Bot WhatsApp siap digunakan!');
});

client.on('message', msg => {
    console.log(`📩 Pesan dari ${msg.from}: ${msg.body}`);

    if (msg.body.toLowerCase() === 'halo') {
        msg.reply('Halo juga! 👋');
    } else if (msg.body.toLowerCase() === 'menu') {
        msg.reply('📋 *Menu Bot:*\n1. Halo\n2. Info\n3. Bantuan');
    }
});

client.initialize();
