const alertManager = require('../alertManager');

module.exports = {
  name: 'alert',
  description: 'Active une alerte pour être pingé au prochain message utilisateur dans ce ticket',
  async execute(message) {
    if (!message.guild) return message.reply("Cette commande doit être utilisée dans un salon de ticket.");

    // Vérifie que c'est bien un salon ticket (topic = userId)
    if (!message.channel.topic) return message.reply("Ce salon ne semble pas être un ticket.");

    alertManager.setAlert(message.channel.id, message.author.id);

    message.reply("Alerte activée : vous serez pingé au prochain message de l'utilisateur dans ce ticket.");
  },
};
