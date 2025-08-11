module.exports = {
  name: 'open',
  description: 'Ouvre un ticket manuellement pour un utilisateur via son ID',
  async execute(message, args, client) {
    if (!message.member.permissions.has("ManageChannels")) {
      return message.reply("Tu n'as pas la permission de gérer les salons.");
    }

    if (!args.length) {
      return message.reply("Merci de fournir l'ID de l'utilisateur.");
    }

    const userId = args[0];
    let user;

    try {
      user = await client.users.fetch(userId);
    } catch {
      return message.reply("Utilisateur invalide ou introuvable.");
    }

    const guild = client.guilds.cache.get(client.config.guildId);
    if (!guild) return message.reply("Serveur introuvable.");

    const category = guild.channels.cache.get(client.config.categoryId);
    if (!category) return message.reply("Catégorie de tickets introuvable.");

    // Vérifier si ticket existe déjà
    const existing = guild.channels.cache.find(c => c.topic === userId);
    if (existing) return message.reply("Un ticket existe déjà pour cet utilisateur.");

    // Créer salon ticket
    try {
      const channel = await guild.channels.create({
        name: `ticket-${user.username}`,
        type: 0, // text channel
        parent: category.id,
        topic: userId,
        permissionOverwrites: [
          {
            id: guild.roles.everyone.id,
            deny: ['ViewChannel'],
          },
        ],
      });

      channel.send(`Ticket ouvert manuellement pour ${user.tag}`);
      message.reply(`Ticket créé pour ${user.tag} !`);
      console.log(`Ticket manuel ouvert par ${message.author.tag} pour ${user.tag}`);
    } catch (error) {
      console.error("Erreur lors de la création du ticket :", error);
      message.reply("Impossible de créer le ticket.");
    }
  },
};
