module.exports = {
  name: 'r',
  description: 'Répond à un utilisateur depuis le salon ticket',
  async execute(message, args, client) {
    if (!message.channel.topic) {
      return message.reply("Cette commande doit être utilisée dans un salon de ticket.");
    }

    const userId = message.channel.topic;
    console.log('userId récupéré depuis topic:', userId);

    if (!args.length) {
      return message.reply("Merci d'écrire un message après la commande !");
    }

    let user;
    try {
      user = await client.users.fetch(userId);
      console.log('Utilisateur récupéré:', user.tag);
    } catch (error) {
      console.error('Erreur lors du fetch de l’utilisateur:', error);
      return message.reply("Impossible de récupérer l'utilisateur.");
    }

    const highestRole = message.member.roles.highest;
    const staffName = `(${highestRole.name}) ${message.member.user.username}`;

    const replyMessage = args.join(' ');

    try {
      await user.send(`${staffName} : ${replyMessage}`);
      await message.channel.send(`Message envoyé à ${user.tag} !`);
    } catch (err) {
      console.error("Erreur en envoyant le message à l'utilisateur :", err);
      message.reply("Je n'ai pas pu envoyer le message à l'utilisateur (DM fermé ?).");
    }
  },
};
