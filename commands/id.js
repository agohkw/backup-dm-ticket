module.exports = {
  name: 'id',
  description: 'Affiche l\'ID de l\'utilisateur du ticket actuel',
  async execute(message) {
    if (!message.guild) return message.reply("Cette commande ne peut être utilisée que dans un serveur.");

    // Le topic du salon doit contenir l'ID utilisateur
    const userId = message.channel.topic;
    if (!userId) return message.reply("Impossible de trouver l'ID utilisateur pour ce salon.");

    message.reply(`L'ID de l'utilisateur de ce ticket est : \`${userId}\``);
  },
};
