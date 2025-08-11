const { EmbedBuilder } = require('discord.js');
const banManager = require('../banManager');
const alertManager = require('../alertManager');

module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    if (message.author.bot) return;

    const prefix = client.config.prefix || '!';

    // --- Gestion DM utilisateur vers ticket staff ---
    if (!message.guild) {
      // Vérification ban
      if (banManager.isBanned(message.author.id)) {
        try {
          await message.author.send("Vous êtes banni des tickets.");
        } catch {}
        return;
      }

      const guild = client.guilds.cache.get(client.config.guildId);
      if (!guild) {
        console.log("Guilde non trouvée. Vérifie l'ID dans config.json");
        return;
      }

      const category = guild.channels.cache.get(client.config.categoryId);
      if (!category) {
        console.log("Catégorie non trouvée. Vérifie l'ID dans config.json");
        return;
      }

      // Recherche salon ticket existant
      let ticketChannel = guild.channels.cache.find(c => c.topic === message.author.id);
      if (!ticketChannel) {
        // Créer salon ticket
        ticketChannel = await guild.channels.create({
          name: `ticket-${message.author.username}`,
          type: 0, // Salon texte
          parent: category.id,
          topic: message.author.id,
          permissionOverwrites: [
            {
              id: guild.roles.everyone.id,
              deny: ['ViewChannel'],
            },
            {
              id: client.config.staffRoleId, // Ajout du rôle staff
              allow: ['ViewChannel', 'SendMessages', 'ReadMessageHistory'],
            },
          ],
        });

        console.log(`Ticket créé pour ${message.author.tag}`);

        // Récupérer le membre dans la guilde pour les infos
        const guildMember = guild.members.cache.get(message.author.id) || null;

        // Embed infos compte pour le staff
        const staffEmbed = new EmbedBuilder()
          .setTitle("🎫 Nouveau ticket créé")
          .setColor("Green")
          .addFields(
            { name: "Pseudo", value: message.author.tag, inline: true },
            { name: "ID", value: message.author.id, inline: true },
            { name: "Compte créé le", value: `<t:${Math.floor(message.author.createdTimestamp / 1000)}:F>`, inline: false },
            { name: "Est un bot ?", value: message.author.bot ? "Oui" : "Non", inline: true },
            { name: "Membre du serveur depuis", value: guildMember ? `<t:${Math.floor(guildMember.joinedTimestamp / 1000)}:F>` : "Inconnu", inline: false },
          )
          .setFooter({ text: "Un membre du staff peut maintenant répondre à l'utilisateur." })
          .setTimestamp();

        await ticketChannel.send({ embeds: [staffEmbed] });

        // Embed confirmation pour l'utilisateur
        const userEmbed = new EmbedBuilder()
          .setTitle("✅ Ticket créé")
          .setDescription("Votre ticket a bien été créé. Un membre du staff vous répondra dès que possible.")
          .setColor("Green")
          .setTimestamp();

        try {
          await message.author.send({ embeds: [userEmbed] });
        } catch {
          console.log(`Impossible d'envoyer le message à ${message.author.tag} (DM fermé ?)`); 
        }
      }

      // Transfert du message utilisateur vers salon staff
      await ticketChannel.send(`**${message.author.tag}** : ${message.content}`);

      // Check alert et ping staff
      const staffId = alertManager.getAlert(ticketChannel.id);
      if (staffId) {
        const staffMember = ticketChannel.guild.members.cache.get(staffId);
        if (staffMember) {
          await ticketChannel.send(`<@${staffId}> **Nouvelle réponse de l'utilisateur dans ce ticket.**`);
        }
        alertManager.removeAlert(ticketChannel.id);
      }

      return;
    }

    // --- Gestion commandes côté serveur ---
    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName);
    if (!command) return;

    try {
      await command.execute(message, args, client);
    } catch (error) {
      console.error(`Erreur commande ${commandName} :`, error);
      message.reply('Une erreur est survenue lors de l\'exécution de la commande.');
    }
  },
};
