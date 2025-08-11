const { Client, GatewayIntentBits } = require('discord.js');
const config = require('./config.json');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildPresences],
});

client.once('ready', () => {
  console.log(`Connecté en tant que ${client.user.tag}`);

  client.user.setActivity('Ticket > DM', { type: 'PLAYING' });
  console.log('Statut défini : Ticket > DM');
});

client.login(config.token);
