const { EmbedBuilder } = require('discord.js');

function ticketCreatedWithUserInfo(user, member) {
  return new EmbedBuilder()
    .setTitle("🎫 Ticket créé avec succès")
    .setColor("Green")
    .addFields(
      { name: "Pseudo", value: user.tag, inline: true },
      { name: "ID", value: user.id, inline: true },
      { name: "Compte créé le", value: `<t:${Math.floor(user.createdTimestamp / 1000)}:F>`, inline: false },
      { name: "Est un bot ?", value: user.bot ? "Oui" : "Non", inline: true },
      { name: "Membre du serveur depuis", value: member ? `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>` : "Inconnu", inline: false },
    )
    .setTimestamp();
}

module.exports = { ticketCreatedWithUserInfo };
