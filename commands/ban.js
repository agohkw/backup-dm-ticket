const banManager = require('../banManager');

module.exports = {
  name: 'ban',
  description: 'Ban un utilisateur d\'ouvrir ou d\'envoyer des tickets',
  async execute(message, args) {
    if (!message.member.permissions.has("BanMembers")) {
      return message.reply("Tu n'as pas la permission de bannir des utilisateurs.");
    }
    if (!args.length) return message.reply("Merci de fournir l'ID de l'utilisateur à ban.");

    const userId = args[0];
    if (banManager.ban(userId)) {
      message.reply(`L'utilisateur \`${userId}\` est désormais banni des tickets.`);
      console.log(`Utilisateur ${userId} banni par ${message.author.tag}`);
    } else {
      message.reply("Cet utilisateur est déjà banni.");
    }
  },
};
