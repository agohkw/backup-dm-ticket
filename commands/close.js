const { EmbedBuilder } = require('discord.js');

module.exports = {
  name: 'close',
  description: 'Ferme un ticket en supprimant le salon',
  async execute(message, args, client) {
    if (!message.channel.topic) {
      return message.reply("Cette commande doit être utilisée dans un salon de ticket.");
    }

    const userId = message.channel.topic;

    // Envoi embed de fermeture à l'utilisateur avant suppression du salon
    const embed = new EmbedBuilder()
      .setTitle("Ticket fermé")
      .setDescription("Votre ticket a été fermé. N'hésitez pas à nous recontacter si besoin !")
      .setColor("Red")
      .setTimestamp();

    try {
      const user = await client.users.fetch(userId);
      await user.send({ embeds: [embed] });
    } catch {
      console.log(`Impossible d'envoyer la fermeture à ${userId} (DM fermé ?)`);
    }

    await message.channel.send("Fermeture du ticket dans 5 secondes...");

    setTimeout(async () => {
      try {
        await message.channel.delete();
        console.log(`Ticket fermé par ${message.author.tag}`);
      } catch (error) {
        console.error("Erreur lors de la suppression du salon :", error);
      }
    }, 5000);
  },
};
