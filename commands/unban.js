const banManager = require('../banManager');

module.exports = {
  name: 'unban',
  description: 'Déban un utilisateur',
  async execute(message, args) {
    if (!message.member.permissions.has("BanMembers")) {
      return message.reply("Tu n'as pas la permission de débannir des utilisateurs.");
    }
    if (!args.length) return message.reply("Merci de fournir l'ID de l'utilisateur à unban.");

    const userId = args[0];
    if (banManager.unban(userId)) {
      message.reply(`L'utilisateur \`${userId}\` est maintenant débanni.`);
      console.log(`Utilisateur ${userId} débanni par ${message.author.tag}`);
    } else {
      message.reply("Cet utilisateur n'est pas banni.");
    }
  },
};
