const banManager = require('../banManager');

module.exports = {
  name: 'banlist',
  description: 'Montre la liste des utilisateurs bannis des tickets',
  async execute(message) {
    if (!message.member.permissions.has("BanMembers")) {
      return message.reply("Tu n'as pas la permission d'afficher la liste des bannis.");
    }
    const bans = banManager.getAllBans();
    if (!bans.length) return message.reply("Aucun utilisateur n'est banni.");

    const list = bans.join('\n');
    message.reply(`Liste des utilisateurs bannis :\n${list}`);
  },
};
