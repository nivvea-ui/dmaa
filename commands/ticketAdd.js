const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ticket-add')
    .setDescription('Dodaje osobę do kanału ticketa')
    .addUserOption((o) => o.setName('osoba').setDescription('Kogo dodać do ticketa').setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    const user = interaction.options.getUser('osoba');
    const channel = interaction.channel;

    if (!channel.name.startsWith('ticket-')) {
      return interaction.reply({ content: '❌ Tę komendę użyj na kanale ticketa.', ephemeral: true });
    }

    try {
      await channel.permissionOverwrites.create(user.id, {
        ViewChannel: true,
        SendMessages: true,
        ReadMessageHistory: true,
      });
      await interaction.reply({ content: `✅ Dodano <@${user.id}> do ticketa.` });
    } catch {
      await interaction.reply({ content: '❌ Nie udało się dodać użytkownika.', ephemeral: true });
    }
  },
};
